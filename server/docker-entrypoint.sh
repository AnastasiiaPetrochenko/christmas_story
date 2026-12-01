#!/bin/sh
set -e
echo "Applying database migrations…"
npx prisma migrate deploy
if [ "$SEED_ON_START" = "true" ]; then
  echo "Seeding database (idempotent)…"
  npx prisma db seed
fi
exec "$@"
