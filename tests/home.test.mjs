import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat, readdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';

test('built home and guide resolve local assets and links without repository files', async () => {
  const briefings = JSON.parse(await readFile('site/briefings.json', 'utf8'));
  for (const page of ['dist/index.html', 'dist/brand/guide.html', ...briefings.map(b => `dist/briefings/${b.slug}/index.html`)]) {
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


test('briefing links lead to unique, shareable static articles', async () => {
  const briefs = JSON.parse(await readFile('site/briefings.json', 'utf8'));
  const home = await readFile('dist/index.html', 'utf8');
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  assert(home.indexOf('id="editorial"') < home.indexOf('class="hero"'));
  const canonicals = new Set();
  for (const b of briefs) {
    assert(home.includes(`href="briefings/${b.slug}/"`));
    const article = await readFile(`dist/briefings/${b.slug}/index.html`, 'utf8');
    const canonical = article.match(/rel="canonical" href="([^"]+)"/)[1];
    assert(canonical.endsWith(`/briefings/${b.slug}/`));
    assert(!canonicals.has(canonical));
    canonicals.add(canonical);
    assert(sitemap.includes(canonical));
    assert(article.includes('property="og:type" content="article"'));
    const graph = JSON.parse(article.match(/type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(graph['@type'], 'Article');
    assert.equal(graph.url, canonical);
    assert.equal(graph.headline, b.title);
    assert.equal(graph.articleBody, b.body);
    assert.deepEqual(graph.citation, b.sources.map(s => s.url));
    assert(article.includes('class="skill-prompt"'));
    assert(!article.includes('globe.mjs'));
  }
});
