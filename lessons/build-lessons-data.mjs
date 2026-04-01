import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const lessonsDir = __dirname;
const appDir = path.join(lessonsDir, 'app');

const lessonFiles = fs
  .readdirSync(lessonsDir)
  .filter((name) => /^\d{3}-.*\.md$/.test(name))
  .sort();

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderInline(text) {
  let out = escapeHtml(text.trim());
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return out;
}

function renderMarkdownish(text) {
  if (!text || !text.trim()) return '';
  const lines = text.replace(/\r/g, '').trim().split('\n');
  const chunks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trimEnd();
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const code = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        code.push(lines[i]);
        i += 1;
      }
      i += 1;
      chunks.push(`<pre><code>${escapeHtml(code.join('\n').trim())}</code></pre>`);
      continue;
    }

    if (/^-\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^-\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^-\s+/, '').replace(/\s*✅\s*$/, ''));
        i += 1;
      }
      chunks.push(`<ul>${items.map((item) => `<li>${renderInline(item)}</li>`).join('')}</ul>`);
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      chunks.push(`<ol>${items.map((item) => `<li>${renderInline(item)}</li>`).join('')}</ol>`);
      continue;
    }

    const paragraph = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('```') &&
      !/^-\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paragraph.push(lines[i].trim());
      i += 1;
    }
    chunks.push(`<p>${renderInline(paragraph.join(' '))}</p>`);
  }

  return chunks.join('\n');
}

function splitSections(markdown) {
  const lines = markdown.replace(/\r/g, '').split('\n');
  const sections = {};
  let current = null;
  let buffer = [];

  const flush = () => {
    if (!current) return;
    sections[current] = buffer.join('\n').trim();
  };

  for (const line of lines) {
    const match = line.match(/^##\s+(.*)$/);
    if (match) {
      flush();
      current = match[1].trim();
      buffer = [];
    } else if (current) {
      buffer.push(line);
    }
  }
  flush();
  return sections;
}

function parseQuiz(text) {
  if (!text) return [];
  const lines = text.replace(/\r/g, '').split('\n');
  const questions = [];
  let current = null;

  const pushCurrent = () => {
    if (current) questions.push(current);
  };

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const qMatch = line.match(/^(\d+)\.\s+(.*)$/);
    if (qMatch) {
      pushCurrent();
      current = { prompt: qMatch[2].trim(), options: [] };
      continue;
    }
    const oMatch = line.match(/^\s*-\s*([A-D])\.\s+(.*)$/);
    if (oMatch && current) {
      const optionText = oMatch[2].replace(/\s*✅\s*$/, '').trim();
      current.options.push({
        id: oMatch[1],
        text: optionText,
        correct: /✅/.test(oMatch[2]),
      });
    }
  }
  pushCurrent();
  return questions;
}

function extractCodeBlock(text) {
  if (!text) return '';
  const match = text.match(/```(?:text)?\n([\s\S]*?)```/);
  return match ? match[1].trim() : text.trim();
}

function extractTinyLabPath(text) {
  if (!text) return null;
  const match = text.match(/`(lessons\/tinylabs\/[^`]+)`/);
  return match ? match[1] : null;
}

const lessons = lessonFiles.map((fileName) => {
  const fullPath = path.join(lessonsDir, fileName);
  const markdown = fs.readFileSync(fullPath, 'utf8');
  const sections = splitSections(markdown);
  const number = Number(fileName.slice(0, 3));
  const slug = fileName.replace(/^\d{3}-/, '').replace(/\.md$/, '');
  const title = (sections['Title'] || slug.replace(/-/g, ' ')).trim();
  const tinyLabPath = extractTinyLabPath(sections['TinyLab']);
  const tinyLabBody = (sections['TinyLab'] || '')
    .replace(/^Use:\s*$/m, '')
    .replace(/`lessons\/tinylabs\/[^`]+`/g, '')
    .trim();

  return {
    number,
    slug,
    fileName,
    title,
    previousQuiz: parseQuiz(sections['Previous lesson quiz']),
    coreIdeaHtml: renderMarkdownish(sections['Core idea']),
    whyItMattersHtml: renderMarkdownish(sections['Why it matters']),
    inPracticeHtml: renderMarkdownish(sections['In practice']),
    tinyLabPath,
    tinyLabHtml: renderMarkdownish(tinyLabBody),
    promptYourAgent: extractCodeBlock(sections['Prompt your agent']),
    addToInstructions: extractCodeBlock(sections['Add to your instructions']),
    quickCheck: parseQuiz(sections['Quick check']),
    nextConnectionHtml: renderMarkdownish(sections['Next connection']),
  };
});

fs.mkdirSync(appDir, { recursive: true });
const outPath = path.join(appDir, 'lessons-data.js');
const payload = `window.LESSONS_DATA = ${JSON.stringify(lessons, null, 2)};\n`;
fs.writeFileSync(outPath, payload, 'utf8');
console.log(`Wrote ${outPath}`);
