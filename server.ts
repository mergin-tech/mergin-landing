import 'dotenv/config';
import express from 'express';
import rateLimit from 'express-rate-limit';
import fs from 'node:fs';
import path from 'node:path';
import {
  checkDbHealth,
  createWaitlistDb,
  hashClientIp,
  saveWaitlistSignup,
  waitlistPayloadSchema,
} from './server/waitlistStore.ts';

const PORT = Number(process.env.PORT ?? 3000);
const IS_PROD = process.env.NODE_ENV === 'production';
const DB_PATH = process.env.WAITLIST_DB_PATH ?? path.resolve(process.cwd(), 'data', 'mergin-waitlist.sqlite');

async function createServer() {
  const app = express();
  const db = createWaitlistDb(DB_PATH);

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use('/api', (_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  app.use(express.json({ limit: '16kb' }));

  const waitlistLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 12,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      ok: false,
      error: 'Too many waitlist requests from this address. Please try again in a few minutes.',
    },
  });

  app.get('/api/health', (_req, res) => {
    const dbReady = checkDbHealth(db);
    res.status(dbReady ? 200 : 503).json({
      ok: dbReady,
      service: 'mergin-waitlist',
    });
  });

  app.post('/api/waitlist', waitlistLimiter, (req, res) => {
    const parsed = waitlistPayloadSchema.safeParse(req.body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      res.status(400).json({
        ok: false,
        error: firstIssue?.message ?? 'Please enter a valid email address.',
      });
      return;
    }

    try {
      const result = saveWaitlistSignup(db, parsed.data, hashClientIp(req.ip));
      const statusCode = result.status === 'created' ? 201 : 200;
      res.status(statusCode).json({
        ok: true,
        status: result.status,
        message: result.message,
      });
    } catch {
      res.status(500).json({
        ok: false,
        error: 'Unable to save your request right now. Please try again shortly.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { index: false }));
    app.use((_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MERGIN server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
