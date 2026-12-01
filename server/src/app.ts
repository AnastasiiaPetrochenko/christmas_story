import path from 'node:path';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { pinoHttp } from 'pino-http';
import swaggerUi from 'swagger-ui-express';
import { env } from './config/env.js';
import { logger } from './lib/logger.js';
import { prisma } from './lib/prisma.js';
import { uploadRoot } from './lib/storage.js';
import { authenticate } from './middleware/auth.js';
import { resolveLocale } from './lib/localize.js';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';
import { openApiDocument } from './docs/openapi.js';
import { authRouter } from './modules/auth/auth.routes.js';
import { usersRouter } from './modules/users/users.routes.js';
import { countriesRouter } from './modules/countries/countries.routes.js';
import { dishesRouter, recipesRouter } from './modules/recipes/recipes.routes.js';
import { commentsRouter, postsRouter } from './modules/posts/posts.routes.js';
import { categoriesRouter } from './modules/categories/categories.routes.js';
import { searchRouter } from './modules/search/search.routes.js';
import { activityRouter, statsRouter } from './modules/activity/activity.routes.js';
import { adventRouter } from './modules/advent/advent.routes.js';
import { santaRouter } from './modules/santa/santa.routes.js';
import { gameRouter } from './modules/game/game.routes.js';
import { quizRouter } from './modules/quiz/quiz.routes.js';
import { dailyRouter } from './modules/daily/daily.routes.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' }, // allow the SPA origin to load uploaded images
    }),
  );
  app.use(cors({ origin: env.clientOrigins, credentials: true, exposedHeaders: ['Content-Language'] }));
  app.use(express.json({ limit: '1mb' }));
  app.use(
    pinoHttp({
      logger,
      autoLogging: { ignore: (req) => ['/uploads/', '/seed-images/'].some((p) => req.url?.startsWith(p)) },
      customLogLevel: (_req, res, err) => (err || res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'info'),
    }),
  );

  // User uploads: served as static, non-executable content.
  app.use(
    '/uploads',
    express.static(uploadRoot, {
      maxAge: '7d',
      index: false,
      dotfiles: 'deny',
      setHeaders: (res) => {
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.setHeader('Content-Security-Policy', "default-src 'none'");
      },
    }),
  );

  // Self-hosted seed photography (downloaded by `npm run images:cache`).
  app.use(
    '/seed-images',
    express.static(path.resolve('seed-images'), {
      maxAge: '30d',
      immutable: true,
      index: false,
      setHeaders: (res) => res.setHeader('X-Content-Type-Options', 'nosniff'),
    }),
  );

  const api = express.Router();
  api.use(authenticate);
  api.use((req, res, next) => {
    req.locale = resolveLocale(req.query.lang, req.headers['accept-language']);
    res.setHeader('Content-Language', req.locale);
    res.vary('Accept-Language');
    next();
  });
  api.get('/health', async (_req, res) => {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: 'ok', time: new Date().toISOString() });
  });
  api.get('/openapi.json', (_req, res) => res.json(openApiDocument));
  api.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiDocument, { customSiteTitle: 'Christmas Around the World API' }));
  api.use('/auth', authRouter);
  api.use('/users', usersRouter);
  api.use('/countries', countriesRouter);
  api.use('/recipes', recipesRouter);
  api.use('/dishes', dishesRouter);
  api.use('/posts', postsRouter);
  api.use('/comments', commentsRouter);
  api.use('/categories', categoriesRouter);
  api.use('/search', searchRouter);
  api.use('/activity', activityRouter);
  api.use('/stats', statsRouter);
  api.use('/advent', adventRouter);
  api.use('/santa', santaRouter);
  api.use('/game', gameRouter);
  api.use('/quiz', quizRouter);
  api.use('/daily', dailyRouter);

  app.use('/api', api);
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
