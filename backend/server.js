import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Always load backend/.env regardless of current working directory
dotenv.config({ path: path.resolve(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;
const DIST_DIR = path.resolve(__dirname, '../frontend/dist');
const DIST_INDEX = path.join(DIST_DIR, 'index.html');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

const COMPRESSIBLE_EXTS = new Set(['.html', '.js', '.mjs', '.css', '.svg', '.json', '.txt']);

// Security & utility middleware (disable CSP upgrade-insecure-requests so plain HTTP server URLs load cleanly)
app.use(
  helmet({
    crossOriginResourcePolicy: false,
    contentSecurityPolicy: false,
  })
);
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

const isTestRun =
  process.env.NODE_ENV === 'test' ||
  (process.argv[1] && /[\\/]tests[\\/].*\.test\.js$/i.test(process.argv[1]));

let morganMiddleware = null;
if (!isTestRun) {
  app.use((req, res, next) => (morganMiddleware ? morganMiddleware(req, res, next) : next()));
  import('morgan')
    .then(({ default: morgan }) => {
      morganMiddleware = morgan('dev');
    })
    .catch((error) => {
      console.error('[Logging Init Error]: Failed to load request logger.', error);
    });
}

// In-memory pre-compressed static bundle cache for instant page loads
let distCache = null;
let cachedIndexMtime = -1;
let lastStatCheck = 0;

const collectFiles = (dir, baseDir, out = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(fullPath, baseDir, out);
    } else if (entry.isFile()) {
      const rel = '/' + path.relative(baseDir, fullPath).replace(/\\/g, '/');
      out.push({ rel, fullPath });
    }
  }
  return out;
};

const getDistCache = () => {
  const now = Date.now();
  if (distCache && now - lastStatCheck < 2000) {
    return distCache;
  }
  lastStatCheck = now;

  if (!fs.existsSync(DIST_INDEX)) {
    distCache = null;
    cachedIndexMtime = -1;
    return null;
  }

  const mtimeMs = fs.statSync(DIST_INDEX).mtimeMs;
  if (distCache && cachedIndexMtime === mtimeMs) {
    return distCache;
  }

  const files = new Map();
  for (const { rel, fullPath } of collectFiles(DIST_DIR, DIST_DIR)) {
    const ext = path.extname(fullPath).toLowerCase();
    const raw = fs.readFileSync(fullPath);
    const gz = COMPRESSIBLE_EXTS.has(ext) ? zlib.gzipSync(raw, { level: 6 }) : null;
    const isAsset = rel.startsWith('/assets/');
    const isIndex = rel === '/index.html';

    files.set(rel, {
      raw,
      gz,
      contentType: MIME_TYPES[ext] || 'application/octet-stream',
      cacheControl: isIndex
        ? 'no-cache'
        : isAsset
        ? 'public, max-age=31536000, immutable'
        : 'public, max-age=3600',
    });
  }

  distCache = {
    files,
    index: files.get('/index.html') || null,
  };
  cachedIndexMtime = mtimeMs;
  return distCache;
};

const sendCachedEntry = (req, res, entry) => {
  res.setHeader('Content-Type', entry.contentType);
  res.setHeader('Cache-Control', entry.cacheControl);
  res.setHeader('Vary', 'Accept-Encoding');

  const acceptEncoding = req.headers['accept-encoding'] || '';
  if (entry.gz && /\bgzip\b/i.test(acceptEncoding)) {
    res.setHeader('Content-Encoding', 'gzip');
    res.setHeader('Content-Length', entry.gz.length);
    return res.status(200).end(req.method === 'HEAD' ? undefined : entry.gz);
  }

  res.setHeader('Content-Length', entry.raw.length);
  return res.status(200).end(req.method === 'HEAD' ? undefined : entry.raw);
};

// Track DB status and lazily initialize Mongoose/routes so HTTP port opens immediately
let getDbStatusFn = () => false;
let initPromise = null;
const apiRouter = express.Router();

const ensureBackendReady = () => {
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const [
      dbMod,
      projectRoutes,
      skillRoutes,
      contactRoutes,
      agentRoutes,
      profileRoutes,
      adminRoutes,
    ] = await Promise.all([
      import('./config/db.js'),
      import('./routes/projectRoutes.js'),
      import('./routes/skillRoutes.js'),
      import('./routes/contactRoutes.js'),
      import('./routes/agentRoutes.js'),
      import('./routes/profileRoutes.js'),
      import('./routes/adminRoutes.js'),
    ]);

    getDbStatusFn = dbMod.getDbStatus;

    apiRouter.use('/projects', projectRoutes.default);
    apiRouter.use('/skills', skillRoutes.default);
    apiRouter.use('/contact', contactRoutes.default);
    apiRouter.use('/agent', agentRoutes.default);
    apiRouter.use('/profile', profileRoutes.default);
    apiRouter.use('/admin', adminRoutes.default);

    // Connect to DB without blocking the HTTP server listener
    if (!isTestRun) {
      dbMod.connectDB();
    }
  })();

  return initPromise;
};

// Health check endpoint (responds immediately without waiting for DB/routes)
app.get('/api/health', (req, res) => {
  const connected = getDbStatusFn();
  res.status(200).json({
    status: 'online',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    nodeVersion: process.version,
    database: {
      connected,
      type: connected ? 'MongoDB (Connected)' : 'In-Memory Fallback Active',
    },
    service: 'Full Stack Portfolio Backend API & Agentic AI Assistant',
  });
});

// Ensure API routes are loaded before handling /api/* requests
app.use('/api', async (req, res, next) => {
  try {
    await ensureBackendReady();
    next();
  } catch (err) {
    next(err);
  }
});

app.use('/api', apiRouter);

// API 404 Handler
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Serve compiled frontend build directly so opening the server URL renders the app immediately
app.get('*', (req, res, next) => {
  const cache = !isTestRun ? getDistCache() : null;
  if (!cache) {
    if (req.path === '/') {
      return res.json({
        message: '🚀 Full Stack Portfolio Backend API is up and running!',
        endpoints: {
          health: '/api/health',
          projects: '/api/projects',
          skills: '/api/skills',
          contact: '/api/contact (POST/GET)',
          agent: '/api/agent/chat (POST)',
          profile: '/api/profile',
        },
      });
    }
    return next();
  }

  const reqPath = req.path === '/' ? '/index.html' : req.path;
  const exact = cache.files.get(reqPath);
  if (exact) {
    return sendCachedEntry(req, res, exact);
  }

  // SPA fallback for client routes (skip missing static file extensions)
  if (cache.index && !path.extname(req.path)) {
    return sendCachedEntry(req, res, cache.index);
  }

  return next();
});

// 404 Route Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('\x1b[31m[Server Error]:\x1b[0m', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// Start Server Immediately, then load routes & DB in background
const startServer = () => {
  // Pre-warm static dist cache if present
  getDistCache();

  const onListening = () => {
    console.log(`\n\x1b[36m===================================================\x1b[0m`);
    console.log(`\x1b[32m✔ Server running on: http://localhost:${PORT}\x1b[0m`);
    console.log(`\x1b[32m✔ Local IPv4 URL:    http://127.0.0.1:${PORT}\x1b[0m`);
    console.log(`\x1b[36m✔ Health check:      http://localhost:${PORT}/api/health\x1b[0m`);
    console.log(`\x1b[36m✔ Projects API:      http://localhost:${PORT}/api/projects\x1b[0m`);
    console.log(`\x1b[36m✔ Agent AI Chat:     http://localhost:${PORT}/api/agent/chat\x1b[0m`);
    console.log(`\x1b[36m===================================================\x1b[0m\n`);

    // Begin loading Mongoose routes & DB immediately after port is open
    ensureBackendReady().catch((err) => {
      console.error('\x1b[31m[Init Error]:\x1b[0m', err);
    });
  };

  if (process.env.HOST) {
    app.listen(PORT, process.env.HOST, onListening);
  } else {
    app.listen(PORT, onListening);
  }
};

if (!isTestRun) {
  startServer();
}

export default app;
