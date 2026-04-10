import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const lessonsDir = path.dirname(__filename);
const workspaceRoot = path.resolve(lessonsDir, '..');
const dataDir = path.join(lessonsDir, '.data');
const usersFile = path.join(dataDir, 'users.json');
const port = Number(process.env.PORT || 3044);

fs.mkdirSync(dataDir, { recursive: true });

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

function normalizeName(value) {
  return String(value || '').trim().replace(/\s+/g, ' ').slice(0, 120);
}

function normalizeEmail(value) {
  return String(value || '').trim().toLowerCase().slice(0, 200);
}

function readUsersFile() {
  if (!fs.existsSync(usersFile)) return { users: [] };
  return JSON.parse(fs.readFileSync(usersFile, 'utf8'));
}

function writeUsersFile(data) {
  fs.writeFileSync(usersFile, JSON.stringify(data, null, 2));
}

function defaultProgress() {
  return {
    quizResults: {},
    quickCheckResults: {},
    locks: {},
    updatedAt: new Date().toISOString(),
  };
}

function sanitizeProgress(progress) {
  return {
    quizResults: progress?.quizResults || {},
    quickCheckResults: progress?.quickCheckResults || {},
    locks: progress?.locks || {},
    updatedAt: new Date().toISOString(),
  };
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

function findUserByToken(token) {
  if (!token) return null;
  const store = readUsersFile();
  return store.users.find((user) => user.token === token) || null;
}

function authTokenFromRequest(req, requestUrl) {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) return header.slice(7).trim();
  return requestUrl.searchParams.get('token') || '';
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

    if (requestUrl.pathname === '/api/auth/session' && req.method === 'POST') {
      const body = await readBody(req);
      const parsed = JSON.parse(body || '{}');
      const name = normalizeName(parsed.name);
      const email = normalizeEmail(parsed.email);

      if (!name || !email) {
        return sendJson(res, 400, { error: 'name and email are required' });
      }

      const store = readUsersFile();
      let user = store.users.find((entry) => entry.email === email && entry.name.toLowerCase() === name.toLowerCase());
      let created = false;

      if (!user) {
        user = {
          id: crypto.randomUUID(),
          token: crypto.randomBytes(24).toString('hex'),
          name,
          email,
          progress: defaultProgress(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        store.users.push(user);
        created = true;
      } else {
        user.updatedAt = new Date().toISOString();
        user.name = name;
      }

      writeUsersFile(store);
      return sendJson(res, 200, {
        ok: true,
        created,
        token: user.token,
        user: publicUser(user),
        progress: user.progress || defaultProgress(),
      });
    }

    if (requestUrl.pathname === '/api/auth/me' && req.method === 'GET') {
      const token = authTokenFromRequest(req, requestUrl);
      const user = findUserByToken(token);
      if (!user) return sendJson(res, 401, { error: 'invalid token' });
      return sendJson(res, 200, {
        ok: true,
        user: publicUser(user),
        progress: user.progress || defaultProgress(),
      });
    }

    if (requestUrl.pathname === '/api/progress' && req.method === 'GET') {
      const token = authTokenFromRequest(req, requestUrl);
      const user = findUserByToken(token);
      if (!user) return sendJson(res, 401, { error: 'invalid token' });
      return sendJson(res, 200, { ok: true, progress: user.progress || defaultProgress() });
    }

    if (requestUrl.pathname === '/api/progress' && req.method === 'POST') {
      const token = authTokenFromRequest(req, requestUrl);
      const body = await readBody(req);
      const parsed = JSON.parse(body || '{}');
      const store = readUsersFile();
      const user = store.users.find((entry) => entry.token === token);
      if (!user) return sendJson(res, 401, { error: 'invalid token' });
      user.progress = sanitizeProgress(parsed.progress || {});
      user.updatedAt = new Date().toISOString();
      writeUsersFile(store);
      return sendJson(res, 200, { ok: true, progress: user.progress });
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
