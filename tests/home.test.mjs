import { deriveBriefingTags } from '../scripts/lib/briefing-tags.mjs';
import { test } from 'node:test';
import { articleProse, briefingResearchPrompt, escapeHTML, renderArticle, validateBriefings } from '../scripts/lib/briefings.mjs';
import assert from 'node:assert/strict';
import { readFile, stat, readdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';

test('built home and guide resolve local assets and links without repository files', async () => {
  const briefings = JSON.parse(await readFile('site/briefings.json', 'utf8'));
  const models = JSON.parse(await readFile('site/models.json', 'utf8'));
  for (const page of [...models.map(m => `dist/models/${m.id}/index.html`), 'dist/index.html', 'dist/brand/index.html', ...briefings.map(b => `dist/${b.urlMonth}/${b.slug}/index.html`)]) {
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

test('source and brand links live in the footer across public pages', async () => {
  const briefings = JSON.parse(await readFile('site/briefings.json', 'utf8'));
  const models = JSON.parse(await readFile('site/models.json', 'utf8'));
  const pages = [
    ['dist/index.html', 'brand/'],
    ['dist/brand/index.html', 'https://github.com/OR13/ietf.si/blob/main/knowledge/project/brand-guide.md'],
    ...briefings.map(b => [`dist/${b.urlMonth}/${b.slug}/index.html`, '../../brand/']),
    ...models.map(m => [`dist/models/${m.id}/index.html`, '../../brand/']),
  ];
  for (const [page, brandHref] of pages) {
    const html = await readFile(page, 'utf8');
    const header = html.match(/<header class="site-header">([\s\S]*?)<\/header>/)[1];
    const footer = html.match(/<footer>([\s\S]*?)<\/footer>/)[1];
    assert(!header.includes(`href="${brandHref}"`), `${page}: brand link remains in the header`);
    assert(footer.includes(`href="${brandHref}"`), `${page}: brand link missing from the footer`);
    assert(footer.includes('href="https://github.com/OR13/ietf.si">GitHub source</a>'), `${page}: source link missing`);
    assert(footer.includes('href="https://or13.io/">Orie Steele</a>'), `${page}: or13.io link missing`);
  }
});

test('public browser modules resolve and raw research stays outside deployment', async () => {
  async function walk(dir) {
    for (const item of await readdir(dir, { withFileTypes: true })) {
      const path = `${dir}/${item.name}`;
      if (item.isDirectory()) { await walk(path); continue; }
      if (path === 'dist/release.json') {
        assert.match(process.env.SITE_SOURCE_COMMIT || '', /^[a-f0-9]{40}$/);
        const { version } = JSON.parse(await readFile('package.json', 'utf8'));
        assert.deepEqual(JSON.parse(await readFile(path, 'utf8')), {
          version, sourceCommit: process.env.SITE_SOURCE_COMMIT
        });
        continue;
      }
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
  const publications = JSON.parse(await readFile('site/briefing-publications.json', 'utf8'));
  const productionURL = JSON.parse(await readFile('site/config.json', 'utf8')).url;
  const tagOverrides = JSON.parse(await readFile('site/briefing-tags.json', 'utf8'));
  const registry = JSON.parse(await readFile('automation/tags.json', 'utf8')).tags;
  const expectedStandardsTags = {
    'security-txt-federal-disclosure': ['ietf-rfc:9116', 'ietf-area:sec'],
    'ai-model-provenance-and-transparency-receipts': ['ietf-rfc:9942', 'ietf-area:sec'],
    'federal-ai-acquisition-and-remote-attestation': ['ietf-rfc:9334', 'ietf-area:sec'],
    'federal-post-quantum-tls-migration': ['ietf-rfc:10024', 'ietf-area:sec'],
    'ai-content-preferences-and-bot-authentication': ['ietf-area:wit'],
    'agent-identity-and-delegated-authority': ['ietf-area:art']
  };
  const tagContext = { registry: new Map(registry.map(t => [t.id, t])), ietfSources: JSON.parse(await readFile('automation/ietf-sources.json')) };

  const home = await readFile('dist/index.html', 'utf8');
  const brand = await readFile('dist/brand/index.html', 'utf8');
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  assert(home.indexOf('class="hero"') < home.indexOf('id="editorial"'));
  assert(home.includes('<p>Briefings are automatically generated and are not reviewed by humans.</p>'));
  const canonicals = new Set();
  for (const b of briefs) {
    assert(home.includes(`href="${b.urlMonth}/${b.slug}/"`));
    const govt = tagOverrides[b.slug] ?? b.tags;
    const tagIds = expectedStandardsTags[b.slug] ? [...expectedStandardsTags[b.slug], ...govt]
      : deriveBriefingTags(b.sources, govt, tagContext, b.slug);
    const tags = tagIds.map(id => tagContext.registry.get(id));
    assert(tags.some(tag => tag.kind === 'ietf-area'));
    const marker = `id="${b.slug}"`;
    const cardStart = home.indexOf(marker);
    const card = home.slice(cardStart, home.indexOf('</article>', cardStart));
    assert(card.includes(`<div class="feed-meta"><span>${tags.map(tag => escapeHTML(tag.label)).join(' · ')}</span>`));
    const article = await readFile(`dist/${b.urlMonth}/${b.slug}/index.html`, 'utf8');
    const canonical = article.match(/rel="canonical" href="([^"]+)"/)[1];
    assert(canonical.endsWith(`/${b.urlMonth}/${b.slug}/`));
    assert(!canonicals.has(canonical));
    canonicals.add(canonical);
    assert(sitemap.includes(canonical));
    assert(article.includes('property="og:type" content="article"'));
    const graph = JSON.parse(article.match(/type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(graph['@type'], 'Article');
    assert.equal(graph.url, canonical);
    assert.equal(graph.headline, b.title);
    assert.equal(graph.articleBody, articleProse(b).join('\n\n'));
    assert.deepEqual(graph.citation, b.sources.map(s => s.url));
    assert.deepEqual(graph.keywords, tags.map(tag => tag.label));
    const tagList = article.match(/aria-label="Article tags">([\s\S]*?)<\/ul>/)[1];
    for (const tag of tags) assert(tagList.includes(`data-tag="${tag.id}" href="${escapeHTML(tag.url)}"`));
    assert.deepEqual([...tagList.matchAll(/data-tag="([^"]+)"/g)].map(([, id]) => id), tags.map(tag => tag.id));
    assert(article.includes('class="skill-prompt"'));
    const field = article.match(/<pre\b[^>]*class="prompt-text"[^>]*>([\s\S]*?)<\/pre>/);
    assert(field, 'Missing copyable prompt');
    const prompt = briefingResearchPrompt(b, canonical);
    assert.equal(field[1], escapeHTML(prompt), 'Copy block differs from the generated handoff');
    const brandFields = [...brand.matchAll(/<pre\b[^>]*data-briefing-prompt="([^"]+)"[^>]*>([\s\S]*?)<\/pre>/g)];
    const specimen = brandFields.find(([, slug]) => slug === b.slug);
    if (specimen) assert.equal(specimen[2], escapeHTML(prompt), 'Brand specimen uses a different prompt');
    // Reviewed prompts can use equivalent wording; their exact bytes are still checked below.
    assert(/dated primary (source|evidence)/.test(prompt));
    if (b.readerHandoff !== undefined) {
      const approvedURL = new URL(`${b.urlMonth}/${b.slug}/`, productionURL).href;
      const exact = await readFile(`editorial/runs/${b.generationRunId}/reader-handoff.txt`, 'utf8');
      assert.equal(prompt + '\n', exact);
      assert(prompt.split('\n').includes('Briefing URL: ' + approvedURL));
      assert(prompt.includes('no verified change'));
    } else {
      assert.deepEqual(prompt.match(/https?:\/\/\S+/g), [canonical]);
    }
    assert(!/<h2>(Finding|How it works|Key judgment|Assessment)<\/h2>|<dt>When to recheck<\/dt>/.test(article));
    assert(!prompt.startsWith(b.analysis.judgment), 'Prompt starts by restating the article lead');
    assert(home.includes(escapeHTML(b.title)));
    const heading = article.match(/<header class="article-heading">([\s\S]*?)<\/header>/)[1];
    const headline = heading.indexOf('<h1 ');
    for (const marker of ['Generated with', 'data-publication-time', 'This briefing was automatically generated and has not been reviewed by humans.']) {
      const position = heading.indexOf(marker);
      assert(position >= 0 && position < headline, `Expected ${marker} above the headline`);
    }
    assert(article.indexOf('class="article-heading"') < article.indexOf('class="brief-viewport"'));
    const description = article.indexOf('class="article-description"');
    const lead = article.indexOf('class="article-lead"');
    const references = article.indexOf('class="article-references"');
    assert(description >= 0 && description < lead && lead < references);
    assert(article.includes(`Evidence as of <time datetime="${b.asOf}">`));
    for (const field of ['assumption', 'limits', 'watch']) {
      if (b.analysis[field]) assert(article.includes(escapeHTML(b.analysis[field])));
    }
    assert(article.includes('Up next:'));
    assert(article.includes('class="reference-details"'));
    assert(article.includes(`Generated with <a href="../../models/${b.generationModelId}/">`));
    const publishedAt = publications[b.slug]?.publishedAt ?? b.publishedAt;
    assert(article.includes(`datetime="${publishedAt ?? b.generatedAt}"`));
    assert.equal(graph.datePublished, publishedAt || undefined);
    for (const match of article.matchAll(/href="#reference-(\d+)"/g)) {
      assert(article.includes(`id="reference-${match[1]}"`));
    }
    assert.equal([...article.matchAll(/role="doc-noteref"/g)].length, b.analysis.citations.reduce((sum, c) => sum + c.sources.length, 0));
    assert(!article.includes('globe.mjs'));
  }
});

test('lead and body citations stay with their claims across paragraph breaks', async () => {
  const [original] = JSON.parse(await readFile('site/briefings.json', 'utf8'));
  const brief = {
    ...original, format: 'briefing', tags: ['ietf:tls'],
    body: 'Two parties exchange keys.\n\nThe record applies to A & B.',
    analysis: {
      judgment: 'A & B qualify.',
      citations: [
        { field: 'judgment', after: 'A & B qualify.', sources: [1] },
        { after: 'A & B.', sources: [2] }
      ]
    }
  };
  const registry = new Map([['ietf:tls', { label: 'TLS', url: 'https://datatracker.ietf.org/wg/tls/' }]]);
  validateBriefings([brief], registry);
  const html = renderArticle(brief, registry, 'https://ietf.si/example/');
  assert.match(html, /class="article-lead">A &amp; B qualify\.<sup[^>]*><a href="#reference-1"/);
  assert.match(html, /<p>Two parties exchange keys\.<\/p>\s*<p>The record applies to A &amp; B\.<sup[^>]*><a href="#reference-2"/);
  brief.analysis.citations[1].after = 'keys.\n\nThe record';
  assert.throws(() => validateBriefings([brief], registry), /Invalid claim citation/);
});
