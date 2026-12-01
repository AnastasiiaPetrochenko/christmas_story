/**
 * OpenAPI 3.1 description of the REST API, served at /api/docs (Swagger UI)
 * and /api/openapi.json.
 */
const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` });
const json = (schema: object) => ({ 'application/json': { schema } });
const ok = (description: string, schema?: object) => ({
  description,
  ...(schema ? { content: json(schema) } : {}),
});
const errors = {
  400: { $ref: '#/components/responses/BadRequest' },
  401: { $ref: '#/components/responses/Unauthorized' },
  404: { $ref: '#/components/responses/NotFound' },
};
const secured = [{ bearerAuth: [] }];
const q = (name: string, schema: object, description?: string) => ({ name, in: 'query', schema, description });
const p = (name: string) => ({ name, in: 'path', required: true, schema: { type: 'string' } });
const pageParams = [q('page', { type: 'integer', minimum: 1, default: 1 }), q('limit', { type: 'integer', minimum: 1, maximum: 50, default: 12 })];
const continent = { type: 'string', enum: ['AFRICA', 'ASIA', 'EUROPE', 'NORTH_AMERICA', 'SOUTH_AMERICA', 'OCEANIA'] };
const paginated = (item: string) => ({
  type: 'object',
  properties: {
    items: { type: 'array', items: ref(item) },
    page: { type: 'integer' },
    limit: { type: 'integer' },
    total: { type: 'integer' },
    totalPages: { type: 'integer' },
    hasMore: { type: 'boolean' },
  },
});

const postMultipart = (required: boolean) => ({
  required: true,
  content: {
    'multipart/form-data': {
      schema: {
        type: 'object',
        required: required ? ['title', 'body', 'country', 'category'] : [],
        properties: {
          title: { type: 'string', minLength: 3, maxLength: 140 },
          body: { type: 'string', minLength: 10, maxLength: 10000 },
          city: { type: 'string', maxLength: 80 },
          country: { type: 'string', description: 'Country slug, e.g. "ukraine"' },
          category: { type: 'string', enum: ['food', 'tradition', 'decoration', 'family-celebration', 'story'] },
          recipe: { type: 'string', description: 'JSON-encoded RecipeInput, or "null" to remove (update only)' },
          images: { type: 'array', items: { type: 'string', format: 'binary' }, maxItems: 6, description: 'JPEG/PNG/WebP/GIF, max 5 MB each' },
          ...(required ? {} : { removeImageIds: { type: 'string', description: 'JSON array of PostImage ids to delete' } }),
        },
      },
    },
  },
});

export const openApiDocument = {
  openapi: '3.1.0',
  info: {
    title: 'Christmas Around the World API',
    version: '1.0.0',
    description:
      'REST API for exploring Christmas traditions, dishes and recipes around the world, and for sharing community stories. ' +
      'Authenticate with `POST /api/auth/login` and send the returned token as `Authorization: Bearer <token>`. ' +
      'Real-time events (activity, presence, post updates) are delivered over Socket.IO at `/socket.io`.',
  },
  servers: [{ url: '/api' }],
  tags: [
    { name: 'Auth' },
    { name: 'Users' },
    { name: 'Countries' },
    { name: 'Recipes & Dishes' },
    { name: 'Posts' },
    { name: 'Comments' },
    { name: 'Discovery' },
    { name: 'Secret Santa' },
    { name: 'Games' },
  ],
  components: {
    securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } },
    responses: {
      BadRequest: { description: 'Validation failed', content: json(ref('Error')) },
      Unauthorized: { description: 'Missing or invalid token', content: json(ref('Error')) },
      NotFound: { description: 'Resource not found', content: json(ref('Error')) },
    },
    schemas: {
      Error: {
        type: 'object',
        properties: {
          error: {
            type: 'object',
            properties: {
              code: { type: 'string', example: 'BAD_REQUEST' },
              message: { type: 'string' },
              details: { type: 'array', items: { type: 'object', properties: { path: { type: 'string' }, message: { type: 'string' } } } },
            },
          },
        },
      },
      PublicUser: {
        type: 'object',
        properties: { id: { type: 'string' }, username: { type: 'string' }, displayName: { type: 'string' }, avatarUrl: { type: ['string', 'null'] } },
      },
      CountryRef: {
        type: 'object',
        properties: { id: { type: 'string' }, slug: { type: 'string' }, name: { type: 'string' }, iso2: { type: 'string' }, continent },
      },
      CountryCard: {
        allOf: [
          ref('CountryRef'),
          {
            type: 'object',
            properties: {
              flag: { type: 'string' },
              hasProfile: { type: 'boolean' },
              tagline: { type: ['string', 'null'] },
              coverImageUrl: { type: ['string', 'null'] },
              latitude: { type: 'number' },
              longitude: { type: 'number' },
              counts: { type: 'object', properties: { traditions: { type: 'integer' }, dishes: { type: 'integer' }, posts: { type: 'integer' } } },
            },
          },
        ],
      },
      RecipeInput: {
        type: 'object',
        required: ['servings', 'prepMinutes', 'cookMinutes', 'difficulty', 'ingredients', 'steps'],
        properties: {
          servings: { type: 'integer' },
          prepMinutes: { type: 'integer' },
          cookMinutes: { type: 'integer' },
          difficulty: { type: 'string', enum: ['EASY', 'MEDIUM', 'HARD'] },
          tips: { type: 'string' },
          ingredients: { type: 'array', items: { type: 'object', properties: { quantity: { type: 'string' }, item: { type: 'string' } } } },
          steps: { type: 'array', items: { type: 'string' } },
        },
      },
      RecipeCard: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          source: { type: 'string', enum: ['curated', 'community'] },
          title: { type: 'string' },
          description: { type: 'string' },
          imageUrl: { type: ['string', 'null'] },
          difficulty: { type: 'string' },
          totalMinutes: { type: 'integer' },
          country: ref('CountryRef'),
        },
      },
      Post: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          body: { type: 'string' },
          city: { type: ['string', 'null'] },
          createdAt: { type: 'string', format: 'date-time' },
          author: ref('PublicUser'),
          country: ref('CountryRef'),
          category: { type: 'object', properties: { slug: { type: 'string' }, name: { type: 'string' } } },
          images: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, url: { type: 'string' }, alt: { type: 'string' } } } },
          recipe: { oneOf: [ref('RecipeInput'), { type: 'null' }] },
          likeCount: { type: 'integer' },
          commentCount: { type: 'integer' },
          likedByMe: { type: 'boolean' },
        },
      },
      Comment: {
        type: 'object',
        properties: { id: { type: 'string' }, body: { type: 'string' }, createdAt: { type: 'string', format: 'date-time' }, author: ref('PublicUser') },
      },
      AuthResponse: { type: 'object', properties: { token: { type: 'string' }, user: { type: 'object' } } },
    },
  },
  paths: {
    '/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Create an account',
        requestBody: {
          required: true,
          content: json({
            type: 'object',
            required: ['email', 'username', 'displayName', 'password'],
            properties: {
              email: { type: 'string', format: 'email' },
              username: { type: 'string', pattern: '^[a-z0-9_]{3,30}$' },
              displayName: { type: 'string' },
              password: { type: 'string', minLength: 8 },
              countrySlug: { type: 'string' },
            },
          }),
        },
        responses: { 201: ok('Registered', ref('AuthResponse')), 400: errors[400], 409: ok('Email or username taken', ref('Error')) },
      },
    },
    '/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Log in and receive a JWT',
        requestBody: {
          required: true,
          content: json({ type: 'object', required: ['email', 'password'], properties: { email: { type: 'string' }, password: { type: 'string' } } }),
        },
        responses: { 200: ok('Logged in', ref('AuthResponse')), 401: errors[401] },
      },
    },
    '/auth/me': { get: { tags: ['Auth'], summary: 'Current user', security: secured, responses: { 200: ok('Profile'), 401: errors[401] } } },

    '/users/me': {
      patch: {
        tags: ['Users'],
        summary: 'Update own profile (multipart, optional avatar)',
        security: secured,
        requestBody: {
          content: {
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  displayName: { type: 'string' },
                  bio: { type: 'string', maxLength: 280 },
                  city: { type: 'string' },
                  countrySlug: { type: 'string' },
                  removeAvatar: { type: 'boolean' },
                  avatar: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: { 200: ok('Updated profile'), 400: errors[400], 401: errors[401] },
      },
    },
    '/users/me/favorites': { get: { tags: ['Users'], summary: 'Saved countries', security: secured, responses: { 200: ok('List') } } },
    '/users/me/favorites/{slug}': {
      put: { tags: ['Users'], summary: 'Save a country', security: secured, parameters: [p('slug')], responses: { 200: ok('Saved') } },
      delete: { tags: ['Users'], summary: 'Unsave a country', security: secured, parameters: [p('slug')], responses: { 200: ok('Removed') } },
    },
    '/users/{username}': { get: { tags: ['Users'], summary: 'Public profile', parameters: [p('username')], responses: { 200: ok('Profile'), 404: errors[404] } } },
    '/users/{username}/posts': {
      get: { tags: ['Users'], summary: "User's posts", parameters: [p('username'), ...pageParams], responses: { 200: ok('Page', paginated('Post')) } },
    },
    '/users/{username}/likes': {
      get: { tags: ['Users'], summary: 'Posts liked by user', parameters: [p('username'), ...pageParams], responses: { 200: ok('Page', paginated('Post')) } },
    },

    '/countries': {
      get: {
        tags: ['Countries'],
        summary: 'List countries (with content counts, for the map and directory)',
        parameters: [q('q', { type: 'string' }), q('continent', continent), q('profile', { type: 'boolean' }, 'Only curated profiles'), q('sort', { type: 'string', enum: ['name', 'popular'] })],
        responses: { 200: ok('Countries', { type: 'object', properties: { items: { type: 'array', items: ref('CountryCard') } } }) },
      },
    },
    '/countries/featured': { get: { tags: ['Countries'], summary: 'Featured profiles', responses: { 200: ok('Countries') } } },
    '/countries/random': { get: { tags: ['Countries'], summary: 'Random country (profiled unless any=true)', parameters: [q('any', { type: 'boolean' })], responses: { 200: ok('Country', ref('CountryCard')) } } },
    '/countries/journey': { get: { tags: ['Countries'], summary: 'Virtual journey stops, east → west following Christmas Eve midnight', responses: { 200: ok('Stops') } } },
    '/countries/{slug}': { get: { tags: ['Countries'], summary: 'Full country profile', parameters: [p('slug')], responses: { 200: ok('Country'), 404: errors[404] } } },

    '/recipes': {
      get: {
        tags: ['Recipes & Dishes'],
        summary: 'Recipe explorer (curated + community)',
        parameters: [
          q('q', { type: 'string' }),
          q('continent', continent),
          q('country', { type: 'string' }),
          q('course', { type: 'string', enum: ['MAIN', 'SIDE', 'SOUP', 'DESSERT', 'BAKED', 'DRINK'] }),
          q('difficulty', { type: 'string', enum: ['EASY', 'MEDIUM', 'HARD'] }),
          q('source', { type: 'string', enum: ['all', 'curated', 'community'] }),
          q('maxMinutes', { type: 'integer' }),
          ...pageParams,
        ],
        responses: { 200: ok('Page', paginated('RecipeCard')) },
      },
    },
    '/recipes/{id}': { get: { tags: ['Recipes & Dishes'], summary: 'Recipe with ingredients and steps', parameters: [p('id')], responses: { 200: ok('Recipe'), 404: errors[404] } } },
    '/dishes/trending': { get: { tags: ['Recipes & Dishes'], summary: 'Featured dishes', responses: { 200: ok('Dishes') } } },
    '/dishes/{slug}': { get: { tags: ['Recipes & Dishes'], summary: 'Dish detail', parameters: [p('slug')], responses: { 200: ok('Dish'), 404: errors[404] } } },

    '/posts': {
      get: {
        tags: ['Posts'],
        summary: 'Community feed',
        parameters: [
          q('q', { type: 'string' }),
          q('country', { type: 'string' }),
          q('continent', continent),
          q('category', { type: 'string' }),
          q('hasRecipe', { type: 'boolean' }),
          q('sort', { type: 'string', enum: ['newest', 'popular'] }),
          ...pageParams,
        ],
        responses: { 200: ok('Page', paginated('Post')) },
      },
      post: { tags: ['Posts'], summary: 'Create a post', security: secured, requestBody: postMultipart(true), responses: { 201: ok('Created', ref('Post')), 400: errors[400], 401: errors[401] } },
    },
    '/posts/{id}': {
      get: { tags: ['Posts'], summary: 'Get a post', parameters: [p('id')], responses: { 200: ok('Post', ref('Post')), 404: errors[404] } },
      patch: { tags: ['Posts'], summary: 'Update own post', security: secured, parameters: [p('id')], requestBody: postMultipart(false), responses: { 200: ok('Updated', ref('Post')), 403: ok('Not owner', ref('Error')) } },
      delete: { tags: ['Posts'], summary: 'Delete own post', security: secured, parameters: [p('id')], responses: { 204: ok('Deleted'), 403: ok('Not owner', ref('Error')) } },
    },
    '/posts/{id}/like': {
      put: { tags: ['Posts'], summary: 'Like a post', security: secured, parameters: [p('id')], responses: { 200: ok('Like state') } },
      delete: { tags: ['Posts'], summary: 'Unlike a post', security: secured, parameters: [p('id')], responses: { 200: ok('Like state') } },
    },
    '/posts/{id}/comments': {
      get: { tags: ['Comments'], summary: 'List comments', parameters: [p('id'), ...pageParams], responses: { 200: ok('Page', paginated('Comment')) } },
      post: {
        tags: ['Comments'],
        summary: 'Add a comment',
        security: secured,
        parameters: [p('id')],
        requestBody: { required: true, content: json({ type: 'object', required: ['body'], properties: { body: { type: 'string', maxLength: 1000 } } }) },
        responses: { 201: ok('Created', ref('Comment')) },
      },
    },
    '/comments/{id}': { delete: { tags: ['Comments'], summary: 'Delete a comment (author, post owner or admin)', security: secured, parameters: [p('id')], responses: { 204: ok('Deleted') } } },

    '/categories': { get: { tags: ['Discovery'], summary: 'Post categories', responses: { 200: ok('Categories') } } },
    '/search': { get: { tags: ['Discovery'], summary: 'Search countries, dishes, traditions and posts', parameters: [q('q', { type: 'string', minLength: 2 }), q('limit', { type: 'integer' })], responses: { 200: ok('Grouped results') } } },
    '/activity/recent': { get: { tags: ['Discovery'], summary: 'Recent community activity', responses: { 200: ok('Events') } } },
    '/stats': { get: { tags: ['Discovery'], summary: 'Platform totals', responses: { 200: ok('Stats') } } },
    '/advent': {
      get: { tags: ['Discovery'], summary: 'Advent calendar: 24 doors (locked doors carry no content)', parameters: [q('tz', { type: 'integer', minimum: -720, maximum: 840 }, 'Visitor time zone, minutes east of UTC')], responses: { 200: ok('Calendar') } },
    },
    '/advent/{day}': {
      get: { tags: ['Discovery'], summary: 'Content behind an unlocked door', parameters: [p('day'), q('tz', { type: 'integer' })], responses: { 200: ok('Door'), 403: ok('Door still closed', ref('Error')) } },
    },
    '/advent/{day}/open': {
      put: { tags: ['Discovery'], summary: 'Mark a door as opened (this season)', security: secured, parameters: [p('day'), q('tz', { type: 'integer' })], responses: { 200: ok('Opened'), 403: ok('Door still closed', ref('Error')) } },
    },
    '/santa/invite/{code}': { get: { tags: ['Secret Santa'], summary: 'Public invite preview', parameters: [p('code')], responses: { 200: ok('Invite'), 404: errors[404] } } },
    '/santa/invite/{code}/join': { post: { tags: ['Secret Santa'], summary: 'Join a group (until names are drawn)', security: secured, parameters: [p('code')], responses: { 200: ok('Joined'), 409: ok('Already drawn', ref('Error')) } } },
    '/santa/groups': {
      get: { tags: ['Secret Santa'], summary: 'My groups', security: secured, responses: { 200: ok('Groups') } },
      post: { tags: ['Secret Santa'], summary: 'Create a group', security: secured, requestBody: { required: true, content: json({ type: 'object', required: ['name'], properties: { name: { type: 'string' }, description: { type: 'string' }, budgetAmount: { type: 'integer' }, currency: { type: 'string' }, exchangeDate: { type: 'string', format: 'date' } } }) }, responses: { 201: ok('Group') } },
    },
    '/santa/groups/{id}': {
      get: { tags: ['Secret Santa'], summary: 'Group detail for a member (only your own assignment is included)', security: secured, parameters: [p('id')], responses: { 200: ok('Group'), 404: errors[404] } },
      patch: { tags: ['Secret Santa'], summary: 'Edit group (organiser)', security: secured, parameters: [p('id')], responses: { 200: ok('Group') } },
      delete: { tags: ['Secret Santa'], summary: 'Delete group (organiser)', security: secured, parameters: [p('id')], responses: { 204: ok('Deleted') } },
    },
    '/santa/groups/{id}/invite': { post: { tags: ['Secret Santa'], summary: 'Regenerate invite code (organiser)', security: secured, parameters: [p('id')], responses: { 200: ok('Code') } } },
    '/santa/groups/{id}/members/{memberId}': { delete: { tags: ['Secret Santa'], summary: 'Remove a member / leave (before the draw)', security: secured, parameters: [p('id'), p('memberId')], responses: { 204: ok('Removed') } } },
    '/santa/groups/{id}/wishlist': { put: { tags: ['Secret Santa'], summary: 'Replace my wishlist (max 15)', security: secured, parameters: [p('id')], responses: { 200: ok('Wishes') } } },
    '/santa/groups/{id}/gift': { patch: { tags: ['Secret Santa'], summary: 'Mark my gift as ready', security: secured, parameters: [p('id')], responses: { 200: ok('State') } } },
    '/santa/groups/{id}/exclusions': { post: { tags: ['Secret Santa'], summary: 'Add an exclusion pair (organiser)', security: secured, parameters: [p('id')], responses: { 201: ok('Exclusion') } } },
    '/santa/groups/{id}/exclusions/{exclusionId}': { delete: { tags: ['Secret Santa'], summary: 'Remove an exclusion (organiser)', security: secured, parameters: [p('id'), p('exclusionId')], responses: { 204: ok('Removed') } } },
    '/santa/groups/{id}/draw': {
      post: { tags: ['Secret Santa'], summary: 'Draw names (organiser, ≥3 members) — one random cycle respecting exclusions', security: secured, parameters: [p('id')], responses: { 200: ok('Group'), 422: ok('Impossible with exclusions', ref('Error')) } },
      delete: { tags: ['Secret Santa'], summary: 'Undo the draw (organiser)', security: secured, parameters: [p('id')], responses: { 200: ok('Group') } },
    },
    '/santa/groups/{id}/chat/{with}': {
      get: { tags: ['Secret Santa'], summary: 'Anonymous chat with my recipient or my Secret Santa', security: secured, parameters: [p('id'), { name: 'with', in: 'path', required: true, schema: { type: 'string', enum: ['recipient', 'santa'] } }], responses: { 200: ok('Messages') } },
      post: { tags: ['Secret Santa'], summary: 'Send an anonymous message', security: secured, parameters: [p('id'), { name: 'with', in: 'path', required: true, schema: { type: 'string', enum: ['recipient', 'santa'] } }], responses: { 201: ok('Message') } },
    },
    '/game/sessions': { post: { tags: ['Games'], summary: 'Start a 10-round "Guess where" game (answers stay server-side)', responses: { 201: ok('Questions') } } },
    '/game/sessions/{id}/hint': { post: { tags: ['Games'], summary: 'Reveal the clue for the current round (costs 40 points if answered correctly)', parameters: [p('id')], responses: { 200: ok('Clue') } } },
    '/game/sessions/{id}/answers': { post: { tags: ['Games'], summary: 'Answer the current round; returns points, bonuses and the story behind the photo', parameters: [p('id')], requestBody: { required: true, content: json({ type: 'object', required: ['index', 'choice'], properties: { index: { type: 'integer' }, choice: { type: 'string', description: 'Country slug' } } }) }, responses: { 200: ok('Result'), 400: errors[400], 409: ok('Finished', ref('Error')) } } },
    '/game/sessions/{id}/claim': { post: { tags: ['Games'], summary: 'Attach a finished guest game to my account', security: secured, parameters: [p('id')], responses: { 200: ok('Saved') } } },
    '/game/leaderboard': { get: { tags: ['Games'], summary: 'Best scores per player', parameters: [q('period', { type: 'string', enum: ['week', 'all'] })], responses: { 200: ok('Leaderboard') } } },
    '/daily': { get: { tags: ['Games'], summary: 'Today’s daily challenge (same 5 photos for everyone), my attempt and how everyone did', parameters: [q('tz', { type: 'integer' }), q('guestId', { type: 'string' })], responses: { 200: ok('Daily') } } },
    '/daily/start': { post: { tags: ['Games'], summary: 'Start or resume today’s attempt (one per player per day)', parameters: [q('tz', { type: 'integer' }), q('guestId', { type: 'string' })], responses: { 200: ok('Questions') } } },
    '/daily/stats': { get: { tags: ['Games'], summary: 'Personal stats: played, win rate, streaks, distribution', parameters: [q('tz', { type: 'integer' }), q('guestId', { type: 'string' })], responses: { 200: ok('Stats') } } },
    '/daily/claim': { post: { tags: ['Games'], summary: 'Move guest daily history to my account', security: secured, responses: { 200: ok('Moved') } } },
    '/quiz': { get: { tags: ['Games'], summary: '"Which Christmas are you?" questions (weights stay server-side)', responses: { 200: ok('Questions') } } },
    '/quiz/result': { post: { tags: ['Games'], summary: 'Score quiz answers (one per question)', requestBody: { required: true, content: json({ type: 'object', properties: { answers: { type: 'array', items: { type: 'string' } } } }) }, responses: { 200: ok('Result') } } },
    '/quiz/results/{slug}': { get: { tags: ['Games'], summary: 'Shareable quiz result', parameters: [p('slug')], responses: { 200: ok('Result') } } },
    '/health': { get: { tags: ['Discovery'], summary: 'Health check', responses: { 200: ok('OK') } } },
  },
};
