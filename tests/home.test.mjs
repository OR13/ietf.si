import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat, readdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';

test('built home and guide resolve local assets and links without repository files', async () => {
  for (const page of ['dist/index.html', 'dist/brand/guide.html']) {
    const html = await readFile(page, 'utf8');
    for (const match of html.matchAll(/(?:src|href)="([^"#]+)(?:#[^"]*)?"/g)) {
      const url = match[1];
      if (/^(https?:|data:)/.test(url)) continue;
      const target = resolve(dirname(page), url);
      assert(target === resolve('dist') || target.startsWith(resolve('dist') + '/'), `${page}: link escapes build: ${url}`);
      assert(await stat(target), `${page}: missing ${url}`);
    }
  }
});

test('public browser modules resolve and raw research stays outside deployment', async () => {
  async function walk(dir) {
    for (const item of await readdir(dir, { withFileTypes: true })) {
      const path = `${dir}/${item.name}`;
      if (item.isDirectory()) { await walk(path); continue; }
      assert(!/\.(md|json|geojson|yaml)$/.test(path), `Repository data leaked: ${path}`);
      assert(!/prepare-|globe-sources\.html/.test(path), `Internal file leaked: ${path}`);
      if (!path.endsWith('.mjs')) continue;
      const code = await readFile(path, 'utf8');
      for (const match of code.matchAll(/from ['"](\.[^'"]+)['"]/g)) {
        assert(await stat(resolve(dirname(path), match[1])), `Unresolved module in ${path}`);
      }
    }
  }
  await walk('dist');
});
