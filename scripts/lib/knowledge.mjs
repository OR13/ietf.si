import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { parseDocument } from 'yaml';
export function parseKnowledge(text, file) {
  const match = text.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (!match) throw new Error(`Missing frontmatter: ${file}`);
  const doc = parseDocument(match[1], { uniqueKeys: true, schema: 'core' });
  if (doc.errors.length) throw new Error(`${file}: ${doc.errors.join(', ')}`);
  const data = doc.toJS();
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error(`${file}: mapping required`);
  return { data, body: text.slice(match[0].length), text };
}
export async function concepts(root = 'knowledge') {
  const records = [];
  async function walk(dir) {
    for (const e of (await readdir(dir, { withFileTypes: true })).sort((a,b) => a.name.localeCompare(b.name))) {
      if (e.name.startsWith('.')) continue;
      const file = join(dir, e.name);
      if (e.isSymbolicLink()) throw new Error(`Knowledge symlink is not allowed: ${file}`);
      if (e.isDirectory()) await walk(file);
      else if (e.name.endsWith('.md') && !['index.md','log.md'].includes(e.name)) {
        const value = parseKnowledge(await readFile(file, 'utf8'), file);
        records.push({ id: relative(root, file).replace(/\.md$/, ''), file, ...value });
      }
    }
  }
  await walk(root);
  return records;
}
