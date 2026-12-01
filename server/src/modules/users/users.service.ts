import type { Prisma } from '@prisma/client';
import { prisma } from '../../lib/prisma.js';
import { deleteUploadedFile, saveImage } from '../../lib/storage.js';
import { HttpError } from '../../utils/http-error.js';
import { countryRefSelect } from './user.select.js';
import { localize, type Locale } from '../../lib/localize.js';

const profileSelect = {
  id: true,
  username: true,
  displayName: true,
  avatarUrl: true,
  bio: true,
  city: true,
  createdAt: true,
  country: { select: countryRefSelect },
  _count: { select: { posts: true, likes: true, favorites: true, comments: true } },
} satisfies Prisma.UserSelect;

function shapeProfile<T extends { _count: { posts: number; likes: number; favorites: number; comments: number } }>(
  u: T,
) {
  const { _count, ...rest } = u;
  return {
    ...rest,
    stats: { posts: _count.posts, likesGiven: _count.likes, favorites: _count.favorites, comments: _count.comments },
  };
}

export async function getPrivateProfile(id: string) {
  const user = await prisma.user.findUnique({
    where: { id },
    select: { ...profileSelect, email: true, role: true },
  });
  if (!user) throw HttpError.unauthorized('Account no longer exists');
  return shapeProfile(user);
}

export async function getPublicProfile(username: string) {
  const user = await prisma.user.findUnique({ where: { username: username.toLowerCase() }, select: profileSelect });
  if (!user) throw HttpError.notFound('User');
  const likesReceived = await prisma.like.count({ where: { post: { authorId: user.id } } });
  const profile = shapeProfile(user);
  return { ...profile, stats: { ...profile.stats, likesReceived } };
}

export interface UpdateProfileInput {
  displayName?: string;
  bio?: string | null;
  city?: string | null;
  countrySlug?: string | null;
  removeAvatar?: boolean;
}

export async function updateProfile(userId: string, input: UpdateProfileInput, avatar?: Express.Multer.File) {
  const current = await prisma.user.findUnique({ where: { id: userId }, select: { avatarUrl: true } });
  if (!current) throw HttpError.unauthorized('Account no longer exists');

  const data: Prisma.UserUpdateInput = {};
  if (input.displayName !== undefined) data.displayName = input.displayName;
  if (input.bio !== undefined) data.bio = input.bio || null;
  if (input.city !== undefined) data.city = input.city || null;

  if (input.countrySlug !== undefined) {
    if (!input.countrySlug) data.country = { disconnect: true };
    else {
      const country = await prisma.country.findUnique({ where: { slug: input.countrySlug }, select: { id: true } });
      if (!country) throw HttpError.badRequest('Unknown country');
      data.country = { connect: { id: country.id } };
    }
  }

  let oldAvatarToDelete: string | null = null;
  if (avatar) {
    data.avatarUrl = await saveImage(avatar, 'avatars');
    oldAvatarToDelete = current.avatarUrl;
  } else if (input.removeAvatar) {
    data.avatarUrl = null;
    oldAvatarToDelete = current.avatarUrl;
  }

  await prisma.user.update({ where: { id: userId }, data });
  await deleteUploadedFile(oldAvatarToDelete);
  return getPrivateProfile(userId);
}

export async function listFavorites(userId: string, locale: Locale) {
  const favorites = await prisma.userFavorite.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    select: {
      createdAt: true,
      country: {
        select: { ...countryRefSelect, tagline: true, coverImageUrl: true, coverImageAlt: true, hasProfile: true, translations: true },
      },
    },
  });
  return favorites.map((f) => ({ ...localize(f.country, locale), savedAt: f.createdAt }));
}

async function countryIdBySlug(slug: string) {
  const country = await prisma.country.findUnique({ where: { slug }, select: { id: true } });
  if (!country) throw HttpError.notFound('Country');
  return country.id;
}

export async function addFavorite(userId: string, countrySlug: string) {
  const countryId = await countryIdBySlug(countrySlug);
  await prisma.userFavorite.upsert({
    where: { userId_countryId: { userId, countryId } },
    create: { userId, countryId },
    update: {},
  });
  return { saved: true };
}

export async function removeFavorite(userId: string, countrySlug: string) {
  const countryId = await countryIdBySlug(countrySlug);
  await prisma.userFavorite.deleteMany({ where: { userId, countryId } });
  return { saved: false };
}
