# 🎄 Christmas Around the World

An interactive, full-stack atlas of Christmas traditions. Explore a world map, open editorial country profiles (traditions, dishes, recipes, decorations, greetings, facts), browse a recipe explorer, follow a "virtual journey" of Christmas Eve midnight around the globe, and share your own family's celebration with the community, in real time.

![stack](https://img.shields.io/badge/React_19-TypeScript-blue) ![stack](https://img.shields.io/badge/Express_5-Prisma-green) ![stack](https://img.shields.io/badge/PostgreSQL_17-Socket.IO-darkblue)

---

## Quick start (Docker, recommended)

```bash
docker compose up --build
```

| Service | URL |
| --- | --- |
| Web app | http://localhost:8080 |
| API docs (Swagger) | http://localhost:8080/api/docs |
| PostgreSQL | `localhost:5433` (user/password/db: `christmas`/`christmas`/`christmas_world`) |

On startup the server container applies migrations and runs the idempotent seed (`SEED_ON_START=true`), so the app is populated from the first launch.

**Demo account:** `demo@christmas-world.local` / `Christmas2026` (the login page has a "fill in the demo account" shortcut). All seeded community personas use the same password.

Override settings with a root `.env` file (see [.env.example](.env.example)). At minimum set a strong `JWT_SECRET` for anything beyond local use.

## Local development

Requirements: Node 22+, Docker (only for PostgreSQL).

```bash
# 1. Database
docker compose up -d db

# 2. API (http://localhost:4000)
cd server
cp .env.example .env          # then set JWT_SECRET (>= 32 chars)
npm install
npx prisma migrate deploy
npm run db:seed
npm run dev

# 3. Web app (http://localhost:5173, proxies /api, /uploads and /socket.io to :4000)
cd ../client
npm install
npm run dev
```

Useful scripts:

| Where | Script | What it does |
| --- | --- | --- |
| server | `npm run dev` | API with hot reload (tsx watch) |
| server | `npm run db:migrate` | Create/apply a new migration after editing `schema.prisma` |
| server | `npm run images:cache` | Download all seed photos into `server/seed-images/` (self-hosted, no hotlinking) |
| server | `npm run db:seed` | Re-run the (idempotent) seed |
| server | `npm run db:reset` | Drop, migrate and re-seed the database |
| server / client | `npm run typecheck` | Strict TypeScript check |
| client | `npm run build` | Production build |

---

## Architecture

```
├── docker-compose.yml        db (Postgres 17) · server (Node) · client (nginx)
├── server/                   Express 5 + TypeScript (ESM) REST API + Socket.IO
│   ├── prisma/
│   │   ├── schema.prisma     normalized schema (see below)
│   │   ├── migrations/       SQL migrations, incl. CHECK constraints & trigram indexes
│   │   ├── seed.ts           idempotent seed
│   │   └── seed-data/        world country list + one editorial file per country
│   └── src/
│       ├── config/           validated environment (zod)
│       ├── lib/              prisma, logger (pino), jwt, image storage
│       ├── middleware/       auth, validation, uploads, centralized error handler
│       ├── modules/<domain>/ routes → controller → service (+ zod schemas)
│       │                     auth · users · countries · recipes · posts · comments
│       │                     categories · search · activity
│       ├── realtime/         Socket.IO: presence, activity feed, per-post rooms
│       └── docs/openapi.ts   OpenAPI 3.1 document served by Swagger UI
└── client/                   React 19 + Vite + Tailwind v4
    └── src/
        ├── api/              typed REST client functions
        ├── hooks/            TanStack Query hooks, realtime hooks
        ├── stores/           Zustand (auth session, toasts)
        ├── components/       layout · ui · map · country · posts · recipes · activity
        └── pages/            route-level screens (lazy-loaded)
```

### Key decisions

- **Curated content and user content are separate domains.** `Country`, `Tradition`, `Dish`, `Recipe`, `Greeting` and `CountryFact` are editorial and seeded. `Post`, `PostImage`, `Comment`, `Like` and `UserFavorite` are user-generated and never modify curated rows. The UI reinforces this: traditions carry a *National / Regional / Modern* prevalence label, and community posts carry a note that they describe individual family practice.
- **All countries exist; only some have profiles.** Every country from Natural Earth is seeded (`hasProfile = false`), so users can post about any country and the map can show community activity everywhere. Editorial profiles turn on `hasProfile`.
- **One `Recipe` table for two owners.** A recipe belongs to either a curated `Dish` or a community `Post`, enforced by a SQL `CHECK` constraint. The recipe explorer queries one normalized table (with `RecipeIngredient` and `RecipeStep` rows) and can show traditional and family recipes side by side.
- **Self-rendered map.** Leaflet draws country polygons from a bundled, simplified Natural Earth GeoJSON on a styled ocean, with no third-party tile service or API key. Polygons are restyled in place when filters or selection change, so they're never re-mounted.
- **Stateless JWT auth.** Bearer tokens (7 days) are stored by the client in `localStorage` via Zustand `persist`. This keeps the API stateless and simple. The trade-off is XSS exposure; for higher security you'd move to httpOnly refresh cookies. Passwords use bcrypt (cost 12), login timing is uniform for unknown emails, and auth routes are rate-limited.
- **Secure uploads.** Multer buffers files in memory with size and count limits. Each file's *magic bytes* are verified (JPEG/PNG/WebP/GIF) before it's written under a random name. Uploads are served with `nosniff` and `Content-Security-Policy: default-src 'none'`, and partial uploads are rolled back on failure. Replaced and deleted images are removed from disk.
- **Validation everywhere.** Zod validates env, params, queries and bodies on the server. Errors come back as `{ error: { code, message, details[] } }`, and the client maps `details` onto form fields. The client validates the same rules with React Hook Form + Zod.
- **Self-hosted photos.** `npm run images:cache` downloads every seed photo once into `server/seed-images/` (with a manifest). The seed then points the database at `/seed-images/...`, served by the API with long-lived caching. The app doesn't depend on third-party hotlinking or rate limits, and it works offline. Photos that haven't been cached fall back to the remote URL, and placeholders render the UI's image fallback.
- **Two languages (EN / УК).** The UI uses i18next (`client/src/i18n`), with Ukrainian plural forms, localized dates, and country names via `Intl.DisplayNames`. The choice is stored in `localStorage` and defaults to the browser language. Curated content is translated too. Overlays in `server/prisma/seed-data/translations/uk/<slug>.ts` are stored in JSONB `translations` columns (`Country`, `Tradition`, `Dish`, `Recipe`, `RecipeIngredient`, `RecipeStep`, `Greeting`, `CountryFact`). The API picks the language from `Accept-Language` or `?lang=`, overlays the translated fields, and falls back to English for anything missing; search also matches translated text. User-generated posts and comments stay in the language their authors wrote them in.
- **Advent calendar (`/advent`).** 24 doors, each linked to a curated tradition (`AdventDay`; schedule in `seed-data/advent.ts`, timed to real events such as St Nicholas, Lucia and Las Posadas). The server unlocks doors by the visitor's local date (`?tz=` offset), and locked doors carry no content. Opening a door shows the tradition, a "taste of the day" dish and a local greeting. Progress is stored per season in `AdventOpen` for members and in `localStorage` for guests, and guest progress syncs after login. Set `ADVENT_DATE=YYYY-MM-DD` to simulate any date.
- **Secret Santa (`/santa`).** Gift-exchange groups (`SantaGroup`, `SantaMember`, `SantaWish`, `SantaExclusion`, `SantaMessage`). Members join with an invite link and write wishlists. The organiser can exclude pairs (e.g. partners) and draws names. The draw is a single random cycle from a cryptographic shuffle: nobody draws themselves, there are no closed sub-loops, and exclusions are respected. A member only ever receives their *own* assignment from the API. Giver and recipient can chat anonymously (sender identity never leaves the server), and draws, wishlist changes and messages arrive live via per-user Socket.IO rooms.
- **Games (`/play`).** *Guess where this Christmas is*: 10 photo rounds drawn from curated traditions and dishes, with one country per round and nearby countries as distractors. The answer key lives only in `GameSession` on the server. Answers are processed in order under a row lock. Scoring: +100, a speed bonus of up to +50, a streak bonus, and −40 for a hint, which is requested and recorded server-side. That keeps the weekly/all-time leaderboard trustworthy, and guests can claim their game after logging in. *Which Christmas are you?*: a 7-question personality quiz scored server-side. Each profiled country is a reachable result (checked by brute force across all 16,384 answer combinations), and results are shareable at `/play/quiz/:slug`.
- **Daily challenge (`/play/daily`), Wordle-style.** Five photos per day, the same for everyone. They are picked by an RNG seeded with the date, then frozen in `DailyChallenge`, so content edits never change past puzzles. Each player (account, or guest via a random browser id) gets one `GameSession` per challenge, enforced by unique indexes; a reload resumes the attempt but never restarts it. The result is shared as an emoji grid (🟩 correct, 🟨 correct with hint, 🟥 missed) without spoilers. Personal stats cover played games, win % (≥3/5), current and best streaks (by consecutive challenge numbers; a streak survives until the end of the next day) and a distribution chart. Also shown: everyone's results today, a top 5, and a countdown to the next puzzle at local midnight. Guest history moves to the account on login. `ADVENT_DATE` also simulates the daily clock.
- **Real time.** Socket.IO broadcasts presence (online count) and an activity stream (new posts, likes, comments, sign-ups). Clients viewing a post join a room and get live like and comment updates. The activity widget is first populated from `GET /api/activity/recent`.
- **Pagination** is page-based (`page`, `limit`, `total`, `hasMore`) and consumed with `useInfiniteQuery` ("Load more").

### Database schema (summary)

| Table | Notes |
| --- | --- |
| `User` | unique `email`, `username`; optional `country`; `role` USER/ADMIN |
| `Country` | `slug`, `iso2`, `iso3` unique; `continent` enum; editorial fields; `hasProfile` |
| `Tradition` | → Country; `kind` (custom/decoration/celebration/folklore/music), `prevalence` |
| `Dish` | → Country; `course` enum; `featured` |
| `Recipe` | → Dish **xor** Post (CHECK); `RecipeIngredient`, `RecipeStep` ordered children |
| `Greeting`, `CountryFact` | → Country, ordered |
| `Category` | Food, Tradition, Decoration, Family Celebration, Story |
| `Post` | → User, Country, Category; indexed by `createdAt` per country/category/author |
| `PostImage` | → Post, ordered |
| `Comment` | → Post, User |
| `Like` | composite PK (user, post) |
| `UserFavorite` | composite PK (user, country): saved countries |

Cascades remove a user's content when the user is deleted. Countries and categories referenced by posts are `RESTRICT`ed. Trigram GIN indexes back case-insensitive search.

### API overview

Full interactive docs are at `/api/docs`. Highlights:

```
POST   /api/auth/register | /api/auth/login        GET /api/auth/me
GET    /api/countries?continent=&q=&profile=       GET /api/countries/:slug
GET    /api/countries/featured | random | journey
GET    /api/recipes?q=&country=&course=&difficulty=&source=&maxMinutes=&page=
GET    /api/recipes/:id                            GET /api/dishes/trending
GET    /api/posts?country=&continent=&category=&sort=&q=&page=
POST   /api/posts (multipart)   PATCH/DELETE /api/posts/:id   PUT/DELETE /api/posts/:id/like
GET/POST /api/posts/:id/comments                   DELETE /api/comments/:id
GET    /api/users/:username[/posts|/likes]         PATCH /api/users/me (multipart avatar)
GET/PUT/DELETE /api/users/me/favorites[/:slug]
GET /api/daily   POST /api/daily/start   GET /api/daily/stats   POST /api/game/sessions
GET/POST /api/santa/groups   POST /api/santa/groups/:id/draw   GET/POST /api/santa/groups/:id/chat/:with
GET    /api/advent?tz=   GET /api/advent/:day   PUT /api/advent/:day/open
GET    /api/search?q=   GET /api/categories   GET /api/activity/recent   GET /api/stats
```

Socket.IO events: `presence`, `activity`, `post:updated`, `comment:added`, `comment:deleted` (client emits `post:watch` / `post:unwatch`).

---

## Content & credits

- Cultural profiles were written to be informative and respectful. Each tradition is labelled by how widely it is observed. Community posts in the seed are by **fictional demo personas**, to illustrate individual family practice.
- Photographs are freely licensed images from **Wikimedia Commons**, hotlinked with author and licence credited on each image.
- Country shapes: **Natural Earth** (public domain). Flags: flagcdn.com.

## Adding a country profile

1. Create `server/prisma/seed-data/countries/<slug>.ts` exporting a `SeedCountryProfile` (see `seed-data/types.ts`).
2. Use the country's ISO alpha-2 code in `iso2`.
3. Optionally add a Ukrainian overlay in `server/prisma/seed-data/translations/uk/<slug>.ts` (see `translation-types.ts`).
4. Run `npm run images:cache` and `npm run db:seed`. The country lights up on the map automatically.
