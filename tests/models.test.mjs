import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { validateModels } from '../scripts/lib/models.mjs';
const models = JSON.parse(await readFile('site/models.json', 'utf8'));
const briefs = JSON.parse(await readFile('site/briefings.json', 'utf8'));

test('model profiles have canonical metadata, citations, and article backlinks', async () => {
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  const labels = ['Model ID', 'Release', 'Lifecycle', 'Context window', 'Knowledge cutoff', 'Input and output'];
  for (const model of models) {
    const html = await readFile(`dist/models/${model.id}/index.html`, 'utf8');
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)[1];
    assert(canonical.endsWith(`/models/${model.id}/`));
    assert(sitemap.includes(canonical));
    assert(html.includes(`<time data-checked-date datetime="${model.checkedAt}">Checked ${model.checkedAt}</time>`));
    assert(!html.includes('{{'));
    const graph = JSON.parse(html.match(/type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(graph.url, canonical);
    assert.equal(graph.about.identifier, model.id);
    assert.deepEqual(graph.citation, model.sources.map(s => s.url));
    assert.deepEqual([...html.matchAll(/<dt>([^<]+)<\/dt>/g)].map(([, label]) => label), labels);
    assert(html.includes('id="model-articles-heading">Briefings</h2>'));
    if (!model.facts.identifier) assert.match(html, /<dt>Model ID<\/dt><dd><span class="model-unavailable">Unavailable<\/span>/);
    for (const brief of briefs.filter(b => b.generationModelId === model.id)) {
      assert(html.includes(`../../${brief.urlMonth}/${brief.slug}/`));
    }
    for (const match of html.matchAll(/href="#(model-source-\d+)"/g)) assert(html.includes(`id="${match[1]}"`));
  }
});

test('model registry rejects broken provenance links and unsafe identifiers', () => {
  assert.doesNotThrow(() => validateModels(models, briefs));
  assert.throws(() => validateModels(models, [{generationModelId:'unknown'}]), /Unknown generating model/);
  const badID = structuredClone(models); badID[0].id = '../escape';
  assert.throws(() => validateModels(badID, []), /model ID/);
  const badSource = structuredClone(models); badSource[1].facts.identifier.sources = ['missing'];
  assert.throws(() => validateModels(badSource, []), /model fact/);
  const customField = structuredClone(models); customField[1].facts.price = { value: 'Unverified', sources: [] };
  assert.throws(() => validateModels(customField, []), /model fact/);
});
