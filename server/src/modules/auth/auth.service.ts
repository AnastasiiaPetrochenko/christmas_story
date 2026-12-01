import bcrypt from 'bcryptjs';
import { prisma } from '../../lib/prisma.js';
import { signToken } from '../../lib/jwt.js';
import { HttpError } from '../../utils/http-error.js';
import type { LoginInput, RegisterInput } from './auth.schemas.js';
import { getPrivateProfile } from '../users/users.service.js';

const BCRYPT_ROUNDS = 12;
/** Real hash used when the email is unknown, so response timing does not reveal account existence. */
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', BCRYPT_ROUNDS);

export async function register(input: RegisterInput) {
  const existing = await prisma.user.findFirst({
    where: { OR: [{ email: input.email }, { username: input.username }] },
    select: { email: true, username: true },
  });
  if (existing?.email === input.email) throw HttpError.conflict('An account with this email already exists');
  if (existing?.username === input.username) throw HttpError.conflict('This username is already taken');

  let countryId: string | null = null;
  if (input.countrySlug) {
    const country = await prisma.country.findUnique({ where: { slug: input.countrySlug }, select: { id: true } });
    if (!country) throw HttpError.badRequest('Unknown country');
    countryId = country.id;
  }

  const user = await prisma.user.create({
    data: {
      email: input.email,
      username: input.username,
      displayName: input.displayName,
      passwordHash: await bcrypt.hash(input.password, BCRYPT_ROUNDS),
      countryId,
    },
    select: { id: true, username: true, role: true },
  });

  return { token: signToken(user), user: await getPrivateProfile(user.id) };
}

export async function login(input: LoginInput) {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
    select: { id: true, username: true, role: true, passwordHash: true },
  });
  const hash = user?.passwordHash ?? DUMMY_HASH;
  const valid = await bcrypt.compare(input.password, hash);
  if (!user || !valid) throw new HttpError(401, 'Incorrect email or password', 'INVALID_CREDENTIALS');

  return { token: signToken(user), user: await getPrivateProfile(user.id) };
}
