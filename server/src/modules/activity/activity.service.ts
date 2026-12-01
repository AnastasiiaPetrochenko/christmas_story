import { prisma } from '../../lib/prisma.js';
import type { ActivityEvent } from '../../realtime/socket.js';
import { countryRefSelect, publicUserSelect } from '../users/user.select.js';

/**
 * Rebuilds a recent activity timeline from persisted posts, comments and likes,
 * so the live feed is populated before any socket event arrives.
 */
export async function recentActivity(limit = 12): Promise<ActivityEvent[]> {
  const postRef = { select: { id: true, title: true, country: { select: countryRefSelect } } };
  const [posts, comments, likes] = await Promise.all([
    prisma.post.findMany({
      orderBy: { createdAt: 'desc' },
      take: limit,
      select: { id: true, title: true, createdAt: true, author: { select: publicUserSelect }, country: { select: countryRefSelect } },
    }),
    prisma.comment.findMany({
      orderBy: { createdAt: 'desc' },
      take: limit,
      select: { id: true, createdAt: true, author: { select: publicUserSelect }, post: postRef },
    }),
    prisma.like.findMany({
      orderBy: { createdAt: 'desc' },
      take: limit,
      select: { userId: true, createdAt: true, user: { select: publicUserSelect }, post: postRef },
    }),
  ]);

  const events: ActivityEvent[] = [
    ...posts.map((p) => ({
      id: `post-${p.id}`,
      type: 'post' as const,
      createdAt: p.createdAt.toISOString(),
      actor: p.author,
      country: p.country,
      post: { id: p.id, title: p.title },
      message: `shared “${p.title}”`,
    })),
    ...comments.map((c) => ({
      id: `comment-${c.id}`,
      type: 'comment' as const,
      createdAt: c.createdAt.toISOString(),
      actor: c.author,
      country: c.post.country,
      post: { id: c.post.id, title: c.post.title },
      message: `commented on “${c.post.title}”`,
    })),
    ...likes.map((l) => ({
      id: `like-${l.userId}-${l.post.id}`,
      type: 'like' as const,
      createdAt: l.createdAt.toISOString(),
      actor: l.user,
      country: l.post.country,
      post: { id: l.post.id, title: l.post.title },
      message: `loved “${l.post.title}”`,
    })),
  ];

  return events.sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit);
}

export async function platformStats() {
  const [countries, profiles, traditions, dishes, recipes, posts, members] = await Promise.all([
    prisma.country.count(),
    prisma.country.count({ where: { hasProfile: true } }),
    prisma.tradition.count(),
    prisma.dish.count(),
    prisma.recipe.count(),
    prisma.post.count(),
    prisma.user.count(),
  ]);
  return { countries, profiles, traditions, dishes, recipes, posts, members };
}
