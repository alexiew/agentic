import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const lessonsDir = path.dirname(__filename);
const workspaceRoot = path.resolve(lessonsDir, '..');
const progressDir = path.join(lessonsDir, '.data', 'progress');
const port = Number(process.env.PORT || 3044);

fs.mkdirSync(progressDir, { recursive: true });

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
};

function sendJson(res, status, data) {
  const body = JSON.stringify(data, null, 2);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function sanitizeProfile(raw) {
  const value = String(raw || '').trim();
  if (!value) return null;
  const sanitized = value.toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64);
  return sanitized || null;
}

function progressPath(profile) {
  return path.join(progressDir, `${profile}.json`);
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
}

function safeResolveStatic(urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0]);
  const clean = decoded === '/' ? '/lessons/app/index.html' : decoded;
  const resolved = path.resolve(workspaceRoot, `.${clean}`);
  if (!resolved.startsWith(workspaceRoot)) return null;
  return resolved;
}

const server = http.createServer(async (req, res) => {
  try {
    const requestUrl = new URL(req.url, `http://${req.headers.host}`);

    if (requestUrl.pathname === '/api/progress' && req.method === 'GET') {
      const profile = sanitizeProfile(requestUrl.searchParams.get('profile'));
      if (!profile) return sendJson(res, 400, { error: 'profile is required' });
      const file = progressPath(profile);
      if (!fs.existsSync(file)) return sendJson(res, 200, { profile, exists: false, progress: null });
      const progress = JSON.parse(fs.readFileSync(file, 'utf8'));
      return sendJson(res, 200, { profile, exists: true, progress });
    }

    if (requestUrl.pathname === '/api/progress' && req.method === 'POST') {
      const body = await readBody(req);
      const parsed = JSON.parse(body || '{}');
      const profile = sanitizeProfile(parsed.profile);
      if (!profile) return sendJson(res, 400, { error: 'profile is required' });
      const progress = {
        quizResults: parsed.progress?.quizResults || {},
        quickCheckResults: parsed.progress?.quickCheckResults || {},
        locks: parsed.progress?.locks || {},
        updatedAt: new Date().toISOString(),
      };
      fs.writeFileSync(progressPath(profile), JSON.stringify(progress, null, 2));
      return sendJson(res, 200, { ok: true, profile, progress });
    }

    if (!['GET', 'HEAD'].includes(req.method)) {
      return sendJson(res, 405, { error: 'method not allowed' });
    }

    let filePath = safeResolveStatic(requestUrl.pathname);
    if (!filePath) return sendJson(res, 403, { error: 'forbidden' });

    let stat;
    try {
      stat = fs.statSync(filePath);
    } catch {
      return sendJson(res, 404, { error: 'not found' });
    }

    if (stat.isDirectory()) {
      filePath = path.join(filePath, 'index.html');
      try {
        stat = fs.statSync(filePath);
      } catch {
        return sendJson(res, 404, { error: 'not found' });
      }
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = contentTypes[ext] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stat.size,
      'Cache-Control': ext === '.html' ? 'no-store' : 'public, max-age=60',
    });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(filePath).pipe(res);
  } catch (error) {
    sendJson(res, 500, { error: 'server error', detail: String(error.message || error) });
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Agentic Engineering app server listening on http://0.0.0.0:${port}`);
});
