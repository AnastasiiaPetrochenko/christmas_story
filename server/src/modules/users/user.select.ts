import type { Prisma } from '@prisma/client';

/** Public-facing user fields — never includes email or password hash. */
export const publicUserSelect = {
  id: true,
  username: true,
  displayName: true,
  avatarUrl: true,
} satisfies Prisma.UserSelect;

export const countryRefSelect = {
  id: true,
  slug: true,
  name: true,
  iso2: true,
  continent: true,
} satisfies Prisma.CountrySelect;
