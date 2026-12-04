import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { zipSync } from 'fflate';
import { sha256 } from './fetch-source.mjs';

export async function collectFiles(directory, prefix = '', allowedHidden = []) {
  const files = {};
  for (const e of (await readdir(directory, { withFileTypes: true })).sort((a,b) => a.name.localeCompare(b.name))) {
    if (e.name.startsWith('.') && !allowedHidden.includes(e.name)) throw new Error(`Unexpected hidden release entry: ${e.name}`);
    const file = join(directory, e.name);
    const name = prefix ? `${prefix}/${e.name}` : e.name;
    if (e.isSymbolicLink()) throw new Error(`Release input must not be a symlink: ${file}`);
    if (e.isDirectory()) Object.assign(files, await collectFiles(file, name, allowedHidden));
    else if (e.isFile()) files[name] = await readFile(file);
    else throw new Error(`Unsupported release input: ${file}`);
  }
  return files;
}
export function zipFiles(files) {
  const entries = {};
  for (const name of Object.keys(files).sort()) {
    if (name.startsWith('/') || name.split('/').some(p => p === '..' || !p)) throw new Error(`Invalid archive path: ${name}`);
    entries[name] = [files[name], { mtime: new Date('2000-01-01T00:00:00Z') }];
  }
  return zipSync(entries, { level: 9 });
}
export function artifact(path, bytes) { return { path, sha256: sha256(bytes), bytes: bytes.length }; }
