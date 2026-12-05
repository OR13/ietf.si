import assert from 'node:assert/strict';
import { verifyEditorialRun } from './lib/editorial.mjs';
import { readFile, readdir, realpath } from 'node:fs/promises';
import { resolve, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDocument } from 'yaml';
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const read = p => readFile(p, 'utf8');
const config = JSON.parse(await read('site/config.json'));
const base = new URL(process.env.SITE_URL || config.url);
base.pathname = base.pathname.replace(/\/?$/, '/');
const html = await read('dist/index.html');
assert(!html.includes('{{'), 'Unexpanded template');
assert(html.includes('Make sense of') && html.includes('id="editorial"'), 'Missing home content');
assert.match(html, /href="#editorial">Read the briefings/, 'Missing homepage briefing link');
assert.match(html, /id="install"/, 'Missing reader installation section');
assert.match(html, /not affiliated with, endorsed by, or sponsored by/, 'Missing independence notice');
assert(!html.includes('coming soon...'), 'Placeholder remains on home page');
assert(html.includes('https://github.com/OR13/ietf.si/blob/main/docs/globe-sources.md'));
assert(html.includes('href="brand/"'));
const canonical = html.match(/rel="canonical" href="([^"]+)"/)[1];
assert.equal(canonical, base.href);
const meta = new Map([...html.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)">/g)].map(m => [m[1], m[2]]));
for (const key of ['description', 'og:title', 'og:type', 'og:url', 'og:image', 'og:image:alt', 'twitter:card', 'twitter:image']) assert(meta.get(key), `Missing ${key}`);
assert.equal(meta.get('og:url'), canonical);
assert.equal(meta.get('og:image'), new URL('assets/social-card.png', base).href);
assert.equal(meta.get('twitter:image'), meta.get('og:image'));
const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
assert.equal(graph['@context'], 'https://schema.org');
for (const item of graph['@graph']) assert.equal(item.url, canonical);
assert.equal(graph['@graph'][1].isPartOf['@id'], graph['@graph'][0]['@id']);
const png = await readFile('dist/assets/social-card.png');
assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
assert.equal(png.readUInt32BE(16), 1200);
assert.equal(png.readUInt32BE(20), 630);
assert((await read('dist/sitemap.xml')).includes(`<loc>${canonical}</loc>`));
assert((await read('dist/robots.txt')).includes(`Sitemap: ${canonical}sitemap.xml`));
assert((await read('dist/404.html')).includes('content="noindex"'));
const briefingRecords = JSON.parse(await read('site/briefings.json'));
for (const brief of briefingRecords) await verifyEditorialRun(brief, config.url);
const months = [...new Set(briefingRecords.map(b => b.urlMonth))];
assert.deepEqual((await readdir('dist')).sort(), ['.nojekyll', '404.html', 'assets', 'brand', 'models', ...months, 'index.html', 'install-reader-skills.sh', 'robots.txt', 'sitemap.xml'].sort());
function frontmatter(text, file) {
  const match = text.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  assert(match, `Missing frontmatter: ${file}`);
  const doc = parseDocument(match[1], { uniqueKeys: true, schema: 'core' });
  assert.equal(doc.errors.length, 0, `${file}: ${doc.errors.join(', ')}`);
  const data = doc.toJS();
  assert(data && typeof data === 'object' && !Array.isArray(data), `${file}: expected mapping`);
  return data;
}
const bundle = resolve('knowledge');
async function checkKnowledge(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) { await checkKnowledge(path); continue; }
    if (!entry.name.endsWith('.md')) continue;
    const text = await read(path);
    if (path === resolve(bundle, 'index.md')) assert.equal(frontmatter(text, path).okf_version, '0.3');
    else if (['index.md', 'log.md'].includes(entry.name)) assert(!text.startsWith('---\n'), `${path}: reserved file frontmatter`);
    else {
      const data = frontmatter(text, path);
      assert(typeof data.type === 'string' && data.type.trim(), `${path}: concept type required`);
      const ids = new Set();
      for (const source of data.sources || []) {
        assert(typeof source.resource === 'string' && source.resource.trim(), `${path}: source resource required`);
        if (source.id) { assert(!ids.has(source.id), `${path}: duplicate source id`); ids.add(source.id); }
      }
      for (const footnote of text.matchAll(/\[\^([^\]]+)\]/g)) assert(ids.has(footnote[1]), `${path}: footnote missing source`);
    }
    for (const link of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
      if (/^[a-z][a-z\d+.-]*:/i.test(link[1]) || link[1].startsWith('#')) continue;
      const target = decodeURIComponent(link[1].split('#')[0]);
      const resolved = resolve(target.startsWith('/') ? bundle : dirname(path), target.replace(/^\//, ''));
      assert(!relative(bundle, resolved).startsWith('..'), `${path}: link leaves bundle`);
      await realpath(resolved);
    }
  }
}
await checkKnowledge(bundle);
const names = [];
for (const family of ['ops', 'reader']) {
  for (const skill of await readdir(`skills/${family}`)) {
    const path = `skills/${family}/${skill}`;
    const data = frontmatter(await read(`${path}/SKILL.md`), skill);
    assert.equal(data.name, skill);
    assert(data.description && new RegExp(`^ietf-si-${family}-[a-z0-9-]+$`).test(skill));
    assert(skill.length <= 64);
    names.push(skill);
    for (const agent of ['.agents', '.claude']) assert.equal(await realpath(`${agent}/skills/${skill}`), await realpath(path));
  }
}
assert.equal(new Set(names).size, names.length, 'Duplicate skill names');
for (const agent of ['.agents', '.claude']) assert.deepEqual((await readdir(`${agent}/skills`)).sort(), [...names].sort(), 'Stale skill discovery links');
console.log('Checked home content, metadata, PNG, sitemap, deployment boundary, OKF structure, and skill discovery links.');

// Public article tags are controlled entity references, not free-form topics.
const tagRegistry = JSON.parse(await read('automation/tags.json'));
const tagKinds = new Set(['ietf-wg', 'irtf-rg', 'us-government-entity']);
const tags = new Map();
for (const tag of tagRegistry.tags) {
  assert(tagKinds.has(tag.kind), `Invalid tag kind: ${tag.kind}`);
  const prefix = tag.kind === 'ietf-wg' ? 'ietf' : tag.kind === 'irtf-rg' ? 'irtf' : 'us';
  assert(new RegExp(`^${prefix}:[a-z0-9]+(?:-[a-z0-9]+)*$`).test(tag.id), `Invalid tag ID: ${tag.id}`);
  assert(!tags.has(tag.id), `Duplicate tag: ${tag.id}`);
  assert(tag.label && tag.name && /^\d{4}-\d{2}-\d{2}$/.test(tag.checkedAt), `Incomplete tag: ${tag.id}`);
  const url = new URL(tag.url);
  assert(url.protocol === 'https:' && !url.username && !url.password, `Invalid tag URL: ${tag.id}`);
  if (prefix === 'us') assert(/\.(gov|mil)$/.test(url.hostname), `Non-government tag URL: ${tag.id}`);
  else assert(url.hostname === 'datatracker.ietf.org' && /^\/group\/[a-z0-9-]+\/about\/$/.test(url.pathname), `Invalid group URL: ${tag.id}`);
  tags.set(tag.id, tag);
}
const specimen = await read('brand/guide.html');
for (const article of specimen.matchAll(/<article class="agent-brief"[^>]*>([\s\S]*?)<\/article>/g)) {
  const used = new Set();
  for (const match of article[1].matchAll(/<a data-tag="([^"]+)" href="([^"]+)">([^<]+)<\/a>/g)) {
    const tag = tags.get(match[1]);
    assert(tag, `Unregistered article tag: ${match[1]}`);
    assert(!used.has(tag.id), `Repeated article tag: ${tag.id}`);
    assert.equal(match[2], tag.url);
    assert.equal(match[3], tag.label);
    used.add(tag.id);
  }
  assert(used.size > 0, 'Article must have registered entity tags');
}
