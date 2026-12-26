// Builds public/Dhyey_Resume.pdf from scripts/resume.txt.
// Runs before "npm run build" so the PDF on the site always matches resume.txt.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const source = readFileSync(join(here, 'resume.txt'), 'utf8');

const PW = 595.2756;
const PH = 841.8898;
const LM = 48;
const RM = 48;
const CW = PW - LM - RM;

const BLACK = '0.066667 0.066667 0.066667';
const GRAY = '0.266667 0.266667 0.266667';
const RULE = '0.133333 0.133333 0.133333';

const HELV = [
  278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278,
  556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556,
  1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778,
  667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556,
  333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556,
  556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584,
];

function textWidth(str, size, bold = false) {
  let total = 0;
  for (const ch of str) {
    const code = ch.charCodeAt(0);
    if (code < 32 || code > 126) throw new Error('Unsupported character: ' + ch);
    total += HELV[code - 32];
  }
  const w = (total * size) / 1000;
  return bold ? w * 1.06 : w;
}

function wrap(str, size, maxWidth) {
  const words = str.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? cur + ' ' + w : w;
    if (textWidth(next, size) <= maxWidth || !cur) cur = next;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function esc(str) {
  let out = '';
  for (const ch of str) {
    if (ch === '(' || ch === ')' || ch === '\\') out += '\\' + ch;
    else if (ch === '\u2022') out += '\\225';
    else if (ch.charCodeAt(0) > 126 || ch.charCodeAt(0) < 32) {
      throw new Error('Unsupported character: ' + ch);
    } else out += ch;
  }
  return out;
}

const ops = [];
let y = 795.9;

const text = (font, size, color, x, str) =>
  ops.push(`BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${esc(str)}) Tj ET`);
const rule = () =>
  ops.push(`${RULE} RG 1 w ${LM} ${y.toFixed(2)} m ${(PW - RM).toFixed(2)} ${y.toFixed(2)} l S`);

function section(title) {
  y -= 16;
  text('F2', 10, BLACK, LM, title);
  y -= 6;
  rule();
  y -= 14;
}

function role(title) {
  if (textWidth(title, 9.8, true) > CW) throw new Error('Role title too long: ' + title);
  text('F2', 9.8, BLACK, LM, title);
  y -= 16;
}

function bullet(str) {
  const lines = wrap(str, 9.3, CW - 12);
  ops.push(`BT /F1 9.3 Tf ${BLACK} rg 1 0 0 1 ${(LM + 4).toFixed(2)} ${y.toFixed(2)} Tm (\\225) Tj ET`);
  for (const ln of lines) {
    text('F1', 9.3, BLACK, LM + 16, ln);
    y -= 12.6;
  }
  y -= 2;
}

for (const rawLine of source.split('\n')) {
  const line = rawLine.trim();
  if (!line || line.startsWith('#')) continue;
  const bar = line.indexOf('|');
  const kind = line.slice(0, bar);
  const body = line.slice(bar + 1);

  if (kind === 'NAME') {
    text('F2', 24, BLACK, LM, body);
    y -= 16;
  } else if (kind === 'CONTACT') {
    if (textWidth(body, 9) > CW) throw new Error('Contact line too long');
    text('F1', 9, GRAY, LM, body);
    y -= 9;
    rule();
  } else if (kind === 'SECTION') {
    section(body);
  } else if (kind === 'PARA') {
    for (const ln of wrap(body, 9.3, CW)) {
      text('F1', 9.3, BLACK, LM, ln);
      y -= 12.6;
    }
  } else if (kind === 'ROLE') {
    role(body);
  } else if (kind === 'BULLET') {
    bullet(body);
  } else if (kind === 'NOTE') {
    text('F1', 9.2, GRAY, LM, body);
    y -= 6;
  } else if (kind === 'SKILL') {
    const cut = body.indexOf('|');
    const label = body.slice(0, cut);
    const value = body.slice(cut + 1);
    text('F2', 9.3, BLACK, LM, label);
    text('F1', 9.3, BLACK, 166, value);
    y -= 13;
  } else if (kind === 'PLAIN') {
    text('F1', 9.3, BLACK, LM, body);
  } else {
    throw new Error('Unknown line type: ' + kind);
  }
}

const stream = ops.join('\n') + '\n';
const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>`,
  `<< /Length ${Buffer.byteLength(stream, 'latin1')} >>\nstream\n${stream}endstream`,
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
  '<< /Title (Dhyey Ghoniya - Resume) /Author (Dhyey Ghoniya) /Subject (Resume) /Producer (Portfolio resume generator) >>',
];

let pdf = '%PDF-1.4\n';
const offsets = [0];
objects.forEach((obj, i) => {
  offsets.push(Buffer.byteLength(pdf, 'latin1'));
  pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
});
const xrefPos = Buffer.byteLength(pdf, 'latin1');
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (let i = 1; i <= objects.length; i++) pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 7 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;

const outDir = join(root, 'public');
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'Dhyey_Resume.pdf');
writeFileSync(outFile, Buffer.from(pdf, 'latin1'));
console.log('Resume PDF built:', outFile);
