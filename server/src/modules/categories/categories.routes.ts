import { Router } from 'express';
import { prisma } from '../../lib/prisma.js';

export const categoriesRouter = Router();
categoriesRouter.get('/', async (_req, res) => {
  const items = await prisma.category.findMany({
    orderBy: { position: 'asc' },
    select: { id: true, slug: true, name: true, description: true, _count: { select: { posts: true } } },
  });
  res.json({ items: items.map(({ _count, ...c }) => ({ ...c, postCount: _count.posts })) });
});
