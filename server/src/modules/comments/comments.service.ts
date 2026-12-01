import { prisma } from '../../lib/prisma.js';
import { realtime } from '../../realtime/socket.js';
import { HttpError } from '../../utils/http-error.js';
import { paginate, toSkipTake, type Pagination } from '../../utils/pagination.js';
import { countryRefSelect, publicUserSelect } from '../users/user.select.js';

const commentSelect = {
  id: true,
  body: true,
  createdAt: true,
  postId: true,
  author: { select: publicUserSelect },
} as const;

export async function listComments(postId: string, pagination: Pagination) {
  const exists = await prisma.post.count({ where: { id: postId } });
  if (!exists) throw HttpError.notFound('Post');
  const where = { postId };
  const [items, total] = await prisma.$transaction([
    prisma.comment.findMany({ where, orderBy: { createdAt: 'asc' }, select: commentSelect, ...toSkipTake(pagination) }),
    prisma.comment.count({ where }),
  ]);
  return paginate(items, total, pagination);
}

export async function addComment(postId: string, authorId: string, body: string) {
  const post = await prisma.post.findUnique({
    where: { id: postId },
    select: { id: true, title: true, country: { select: countryRefSelect } },
  });
  if (!post) throw HttpError.notFound('Post');

  const comment = await prisma.comment.create({ data: { postId, authorId, body }, select: commentSelect });
  const commentCount = await prisma.comment.count({ where: { postId } });

  realtime.commentAdded(postId, comment);
  realtime.postUpdated(postId, { commentCount });
  realtime.activity({
    id: `comment-${comment.id}`,
    type: 'comment',
    createdAt: comment.createdAt.toISOString(),
    actor: comment.author,
    country: post.country,
    post: { id: post.id, title: post.title },
    message: `commented on “${post.title}”`,
  });
  return comment;
}

export async function deleteComment(commentId: string, user: { id: string; role: string }) {
  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
    select: { authorId: true, postId: true, post: { select: { authorId: true } } },
  });
  if (!comment) throw HttpError.notFound('Comment');
  // Comment authors, the post's author and admins may remove a comment.
  const allowed = comment.authorId === user.id || comment.post.authorId === user.id || user.role === 'ADMIN';
  if (!allowed) throw HttpError.forbidden('You cannot delete this comment');

  await prisma.comment.delete({ where: { id: commentId } });
  const commentCount = await prisma.comment.count({ where: { postId: comment.postId } });
  realtime.commentDeleted(comment.postId, commentId);
  realtime.postUpdated(comment.postId, { commentCount });
}
