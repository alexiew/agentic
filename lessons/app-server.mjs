import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const lessonsDir = path.dirname(__filename);
const workspaceRoot = path.resolve(lessonsDir, '..');
const dataDir = path.join(lessonsDir, '.data');
const progressFile = path.join(dataDir, 'progress.json');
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

function readProgressFile() {
  if (!fs.existsSync(progressFile)) return null;
  return JSON.parse(fs.readFileSync(progressFile, 'utf8'));
}

function writeProgressFile(progress) {
  fs.writeFileSync(progressFile, JSON.stringify(progress, null, 2));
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
      const progress = readProgressFile();
      return sendJson(res, 200, { exists: !!progress, progress });
    }

    if (requestUrl.pathname === '/api/progress' && req.method === 'POST') {
      const body = await readBody(req);
      const parsed = JSON.parse(body || '{}');
      const progress = {
        quizResults: parsed.progress?.quizResults || {},
        quickCheckResults: parsed.progress?.quickCheckResults || {},
        locks: parsed.progress?.locks || {},
        updatedAt: new Date().toISOString(),
      };
      writeProgressFile(progress);
      return sendJson(res, 200, { ok: true, progress });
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
