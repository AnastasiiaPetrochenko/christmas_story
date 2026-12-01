import type { Request, Response } from 'express';
import { parse } from '../../middleware/validate.js';
import { currentUser } from '../../middleware/auth.js';
import { loginSchema, registerSchema } from './auth.schemas.js';
import * as authService from './auth.service.js';
import { getPrivateProfile } from '../users/users.service.js';
import { realtime } from '../../realtime/socket.js';

export async function register(req: Request, res: Response) {
  const result = await authService.register(parse(registerSchema, req.body));
  const { user } = result;
  realtime.activity({
    id: `join-${user.id}`,
    type: 'join',
    createdAt: new Date().toISOString(),
    actor: { username: user.username, displayName: user.displayName, avatarUrl: user.avatarUrl },
    country: user.country ? { slug: user.country.slug, name: user.country.name, iso2: user.country.iso2 } : null,
    message: user.country ? `joined the celebration from ${user.country.name}` : 'joined the celebration',
  });
  res.status(201).json(result);
}

export async function login(req: Request, res: Response) {
  res.json(await authService.login(parse(loginSchema, req.body)));
}

export async function me(req: Request, res: Response) {
  res.json({ user: await getPrivateProfile(currentUser(req).id) });
}
