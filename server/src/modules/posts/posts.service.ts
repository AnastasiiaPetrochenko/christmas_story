import type { Continent, Prisma } from '@prisma/client';
import { prisma } from '../../lib/prisma.js';
import { deleteUploadedFile, saveImage } from '../../lib/storage.js';
import { realtime } from '../../realtime/socket.js';
import { HttpError } from '../../utils/http-error.js';
import { paginate, toSkipTake, type Pagination } from '../../utils/pagination.js';
import { countryRefSelect, publicUserSelect } from '../users/user.select.js';
import { recipeChildren, recipeDetailSelect, type RecipeInput } from '../recipes/recipe.schemas.js';
import { MAX_POST_IMAGES } from '../../middleware/upload.js';

export const postSelect = {
  id: true,
  title: true,
  body: true,
  city: true,
  createdAt: true,
  updatedAt: true,
  author: { select: publicUserSelect },
  country: { select: countryRefSelect },
  category: { select: { id: true, slug: true, name: true } },
  images: { orderBy: { position: 'asc' }, select: { id: true, url: true, alt: true, credit: true } },
  recipe: { select: recipeDetailSelect },
  _count: { select: { likes: true, comments: true } },
} satisfies Prisma.PostSelect;

type PostRow = Prisma.PostGetPayload<{ select: typeof postSelect }>;

async function likedSet(viewerId: string | undefined, postIds: string[]) {
  if (!viewerId || postIds.length === 0) return new Set<string>();
  const likes = await prisma.like.findMany({
    where: { userId: viewerId, postId: { in: postIds } },
    select: { postId: true },
  });
  return new Set(likes.map((l) => l.postId));
}

function toDto(post: PostRow, liked: Set<string>) {
  const { _count, ...rest } = post;
  return { ...rest, likeCount: _count.likes, commentCount: _count.comments, likedByMe: liked.has(post.id) };
}

export type PostDto = ReturnType<typeof toDto>;

export interface PostFilters {
  q?: string;
  country?: string;
  continent?: Continent;
  category?: string;
  authorUsername?: string;
  likedByUsername?: string;
  hasRecipe?: boolean;
  sort: 'newest' | 'popular';
}

export async function listPosts(filters: PostFilters, pagination: Pagination, viewerId?: string) {
  const where: Prisma.PostWhereInput = {};
  const and: Prisma.PostWhereInput[] = [];
  if (filters.country) and.push({ country: { slug: filters.country } });
  if (filters.continent) and.push({ country: { continent: filters.continent } });
  if (filters.category) and.push({ category: { slug: filters.category } });
  if (filters.authorUsername) and.push({ author: { username: filters.authorUsername.toLowerCase() } });
  if (filters.likedByUsername) and.push({ likes: { some: { user: { username: filters.likedByUsername.toLowerCase() } } } });
  if (filters.hasRecipe) and.push({ recipe: { isNot: null } });
  if (filters.q) {
    and.push({
      OR: [
        { title: { contains: filters.q, mode: 'insensitive' } },
        { body: { contains: filters.q, mode: 'insensitive' } },
        { city: { contains: filters.q, mode: 'insensitive' } },
      ],
    });
  }
  if (and.length) where.AND = and;

  const orderBy: Prisma.PostOrderByWithRelationInput[] =
    filters.sort === 'popular' ? [{ likes: { _count: 'desc' } }, { createdAt: 'desc' }] : [{ createdAt: 'desc' }];

  const [rows, total] = await prisma.$transaction([
    prisma.post.findMany({ where, orderBy, select: postSelect, ...toSkipTake(pagination) }),
    prisma.post.count({ where }),
  ]);
  const liked = await likedSet(viewerId, rows.map((r) => r.id));
  return paginate(rows.map((r) => toDto(r, liked)), total, pagination);
}

export async function getPost(id: string, viewerId?: string) {
  const post = await prisma.post.findUnique({ where: { id }, select: postSelect });
  if (!post) throw HttpError.notFound('Post');
  return toDto(post, await likedSet(viewerId, [post.id]));
}

export interface PostInput {
  title: string;
  body: string;
  city?: string | null;
  country: string;
  category: string;
  recipe?: RecipeInput | null;
  imageAlts?: string[];
}

async function resolveRefs(countrySlug: string, categorySlug: string) {
  const [country, category] = await Promise.all([
    prisma.country.findUnique({ where: { slug: countrySlug }, select: { id: true } }),
    prisma.category.findUnique({ where: { slug: categorySlug }, select: { id: true } }),
  ]);
  if (!country) throw HttpError.badRequest('Unknown country');
  if (!category) throw HttpError.badRequest('Unknown category');
  return { countryId: country.id, categoryId: category.id };
}

async function storeImages(files: Express.Multer.File[]) {
  const urls: string[] = [];
  try {
    for (const file of files) urls.push(await saveImage(file, 'posts'));
  } catch (err) {
    await Promise.all(urls.map(deleteUploadedFile)); // roll back partial uploads
    throw err;
  }
  return urls;
}

export async function createPost(authorId: string, input: PostInput, files: Express.Multer.File[]) {
  const refs = await resolveRefs(input.country, input.category);
  const urls = await storeImages(files);

  try {
    const post = await prisma.post.create({
      data: {
        title: input.title,
        body: input.body,
        city: input.city || null,
        authorId,
        ...refs,
        images: { create: urls.map((url, position) => ({ url, position, alt: input.imageAlts?.[position] || input.title })) },
        recipe: input.recipe ? { create: { ...scalarRecipe(input.recipe), ...recipeChildren(input.recipe) } } : undefined,
      },
      select: postSelect,
    });
    const dto = toDto(post, new Set());
    realtime.activity({
      id: `post-${post.id}`,
      type: 'post',
      createdAt: post.createdAt.toISOString(),
      actor: post.author,
      country: post.country,
      post: { id: post.id, title: post.title },
      message: `shared “${post.title}”`,
    });
    return dto;
  } catch (err) {
    await Promise.all(urls.map(deleteUploadedFile));
    throw err;
  }
}

function scalarRecipe(r: RecipeInput) {
  return {
    servings: r.servings,
    prepMinutes: r.prepMinutes,
    cookMinutes: r.cookMinutes,
    difficulty: r.difficulty,
    tips: r.tips || null,
  };
}

async function assertCanModify(postId: string, user: { id: string; role: string }) {
  const post = await prisma.post.findUnique({
    where: { id: postId },
    select: { authorId: true, images: { select: { id: true, url: true } } },
  });
  if (!post) throw HttpError.notFound('Post');
  if (post.authorId !== user.id && user.role !== 'ADMIN') throw HttpError.forbidden('You can only edit your own posts');
  return post;
}

export async function updatePost(
  postId: string,
  user: { id: string; role: string },
  input: Partial<PostInput> & { removeImageIds?: string[] },
  files: Express.Multer.File[],
) {
  const existing = await assertCanModify(postId, user);
  const removeIds = new Set((input.removeImageIds ?? []).filter((id) => existing.images.some((i) => i.id === id)));
  const remaining = existing.images.length - removeIds.size;
  if (remaining + files.length > MAX_POST_IMAGES) {
    throw HttpError.badRequest(`A post can have at most ${MAX_POST_IMAGES} images`);
  }

  const data: Prisma.PostUpdateInput = {};
  if (input.title !== undefined) data.title = input.title;
  if (input.body !== undefined) data.body = input.body;
  if (input.city !== undefined) data.city = input.city || null;
  if (input.country || input.category) {
    const current = await prisma.post.findUniqueOrThrow({
      where: { id: postId },
      select: { country: { select: { slug: true } }, category: { select: { slug: true } } },
    });
    const refs = await resolveRefs(input.country ?? current.country.slug, input.category ?? current.category.slug);
    data.country = { connect: { id: refs.countryId } };
    data.category = { connect: { id: refs.categoryId } };
  }

  const urls = await storeImages(files);
  const removedUrls = existing.images.filter((i) => removeIds.has(i.id)).map((i) => i.url);

  try {
    await prisma.$transaction(async (tx) => {
      if (removeIds.size) await tx.postImage.deleteMany({ where: { id: { in: [...removeIds] }, postId } });
      if (urls.length) {
        const last = await tx.postImage.aggregate({ where: { postId }, _max: { position: true } });
        const start = (last._max.position ?? -1) + 1;
        await tx.postImage.createMany({
          data: urls.map((url, i) => ({ postId, url, position: start + i, alt: input.title ?? null })),
        });
      }
      // `recipe: null` removes the recipe; an object replaces it entirely.
      if (input.recipe !== undefined) {
        await tx.recipe.deleteMany({ where: { postId } });
        if (input.recipe) {
          await tx.recipe.create({ data: { postId, ...scalarRecipe(input.recipe), ...recipeChildren(input.recipe) } });
        }
      }
      await tx.post.update({ where: { id: postId }, data });
    });
  } catch (err) {
    await Promise.all(urls.map(deleteUploadedFile));
    throw err;
  }

  await Promise.all(removedUrls.map(deleteUploadedFile));
  return getPost(postId, user.id);
}

export async function deletePost(postId: string, user: { id: string; role: string }) {
  const existing = await assertCanModify(postId, user);
  await prisma.post.delete({ where: { id: postId } });
  await Promise.all(existing.images.map((i) => deleteUploadedFile(i.url)));
}

export async function setLike(postId: string, userId: string, liked: boolean) {
  const post = await prisma.post.findUnique({
    where: { id: postId },
    select: { id: true, title: true, authorId: true, country: { select: countryRefSelect } },
  });
  if (!post) throw HttpError.notFound('Post');

  let created = false;
  if (liked) {
    const result = await prisma.like.createMany({ data: [{ userId, postId }], skipDuplicates: true });
    created = result.count > 0;
  } else {
    await prisma.like.deleteMany({ where: { userId, postId } });
  }

  const likeCount = await prisma.like.count({ where: { postId } });
  realtime.postUpdated(postId, { likeCount });

  if (created && post.authorId !== userId) {
    const actor = await prisma.user.findUniqueOrThrow({ where: { id: userId }, select: publicUserSelect });
    realtime.activity({
      id: `like-${userId}-${postId}`,
      type: 'like',
      createdAt: new Date().toISOString(),
      actor,
      country: post.country,
      post: { id: post.id, title: post.title },
      message: `loved “${post.title}”`,
    });
  }
  return { liked, likeCount };
}
