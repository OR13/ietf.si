import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';

const font = 'SI Noto Sans';
const typeface = fileURLToPath(new URL('../../brand/assets/fonts/noto-sans.ttf', import.meta.url));
if (!GlobalFonts.registerFromPath(typeface, font)) throw new Error('Could not load the share card font');
const css = await readFile(new URL('../../brand/tokens.css', import.meta.url), 'utf8');
const colors = Object.fromEntries([...css.matchAll(/--([a-z-]+): (#[\da-f]{6});/gi)].map(([, name, hex]) => [name, hex]));

function wrapTitle(context, title, width) {
  return title.split('\n').flatMap(paragraph => {
    const lines = [''];
    for (const word of paragraph.trim().split(/\s+/)) {
      const last = lines.length - 1;
      const next = lines[last] ? `${lines[last]} ${word}` : word;
      if (!lines[last] || context.measureText(next).width <= width) lines[last] = next;
      else lines.push(word);
    }
    return lines;
  });
}

function drawCard({ title, label, siteName, domain }, width, height) {
  const canvas = createCanvas(width, height);
  const context = canvas.getContext('2d');
  const margin = Math.round(width * 0.064);
  const availableWidth = width - 2 * margin;
  context.fillStyle = colors.ink;
  context.fillRect(0, 0, width, height);
  context.textBaseline = 'middle';
  context.fillStyle = colors.paper;
  context.font = `600 31px "${font}"`;
  context.fillText(siteName, margin, margin);
  context.font = `500 26px "${font}"`;
  context.fillStyle = colors.sky;
  context.textAlign = 'right';
  context.fillText(label, width - margin, margin);
  context.fillRect(margin, margin + 32, availableWidth, 2);
  context.fillText(domain, width - margin, height - margin);

  context.fillStyle = colors.paper;
  context.textAlign = 'left';
  let size = 88;
  let lines;
  while (size > 28) {
    context.font = `700 ${size}px "${font}"`;
    lines = wrapTitle(context, title, availableWidth);
    if (lines.length * size * 1.13 <= height - 2 * margin - 110) break;
    size -= 4;
  }
  context.font = `700 ${size}px "${font}"`;
  lines = wrapTitle(context, title, availableWidth);
  const lineHeight = size * 1.13;
  const firstLine = (height - (lines.length - 1) * lineHeight) / 2;
  for (const [index, line] of lines.entries()) {
    context.fillText(line, margin, firstLine + index * lineHeight, availableWidth);
  }
  return canvas.toBuffer('image/png');
}

export async function writeShareImages(directory, base, stem, options, { article = false } = {}) {
  const alt = `${options.title.replaceAll('\n', ' ')} — ${options.siteName}`;
  const variants = [
    ['', 1200, 630],
    ['-x', 1200, 600],
    ...(article ? [['-16x9', 1200, 675], ['-4x3', 1200, 900], ['-1x1', 1200, 1200]] : [])
  ];
  await mkdir(dirname(`${directory}/${stem}`), { recursive: true });
  const images = await Promise.all(variants.map(async ([suffix, width, height]) => {
    const path = `${stem}${suffix}.png`;
    const png = drawCard(options, width, height);
    await writeFile(`${directory}/${path}`, png);
    const url = new URL(path, base);
    url.searchParams.set('v', createHash('sha256').update(png).digest('hex').slice(0, 12));
    return { url: url.href, width, height, alt };
  }));
  const [openGraph, x, ...articleImages] = images;
  return { openGraph, x, articleImages };
}

function drawIcon(size) {
  const canvas = createCanvas(size, size);
  const context = canvas.getContext('2d');
  context.fillStyle = colors.ink;
  context.fillRect(0, 0, size, size);
  context.fillStyle = colors.paper;
  context.font = `800 ${Math.round(size * 0.71)}px "${font}"`;
  const ink = context.measureText('SI');
  const x = (size + ink.actualBoundingBoxLeft - ink.actualBoundingBoxRight) / 2;
  const y = (size + ink.actualBoundingBoxAscent - ink.actualBoundingBoxDescent) / 2;
  context.fillText('SI', x, y);
  return canvas.toBuffer('image/png');
}

export async function writeFavicons(directory) {
  const sizes = [16, 32, 48];
  const header = Buffer.alloc(6 + sizes.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  const images = sizes.map((size, index) => {
    const png = drawIcon(size);
    const entry = 6 + index * 16;
    header[entry] = size;
    header[entry + 1] = size;
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
    return png;
  });
  await Promise.all([
    writeFile(`${directory}/favicon.ico`, Buffer.concat([header, ...images])),
    writeFile(`${directory}/favicon.png`, drawIcon(96)),
    writeFile(`${directory}/apple-touch-icon.png`, drawIcon(180))
  ]);
}
