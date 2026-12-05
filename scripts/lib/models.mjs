import { escapeHTML as e } from './briefings.mjs';

export function validateModels(models, briefings) {
  const ids = new Set();
  for (const model of models) {
    if (!/^[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(model.id) || ids.has(model.id)) throw new Error('Invalid or duplicate model ID');
    ids.add(model.id);
    for (const key of ['name', 'provider', 'description', 'scope']) if (typeof model[key] !== 'string' || !model[key].trim()) throw new Error(`Missing model ${key}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(model.checkedAt)) throw new Error('Invalid model check date');
    const sources = new Set();
    for (const source of model.sources) {
      if (sources.has(source.id) || !source.id || !source.title || new URL(source.url).protocol !== 'https:') throw new Error('Invalid model source');
      sources.add(source.id);
    }
    if (!model.facts.length) throw new Error('Missing model specifications');
    for (const fact of model.facts) {
      if (!fact.label || !fact.value || !Array.isArray(fact.sources) || fact.sources.some(id => !sources.has(id))) throw new Error('Invalid model fact');
    }
  }
  for (const brief of briefings) {
    if (brief.generationModelId && !ids.has(brief.generationModelId)) throw new Error(`Unknown generating model: ${brief.generationModelId}`);
  }
}

export function renderModel(model, briefings) {
  const sourceNumbers = new Map(model.sources.map((s, i) => [s.id, i + 1]));
  const facts = model.facts.map(fact => `<div class="model-fact"><dt>${e(fact.label)}</dt><dd>${e(fact.value)} ${fact.sources.map(id => `<a class="model-source-link" href="#model-source-${sourceNumbers.get(id)}" aria-label="Source ${sourceNumbers.get(id)}">[${sourceNumbers.get(id)}]</a>`).join(' ')}</dd></div>`).join('');
  const articles = briefings.filter(b => b.generationModelId === model.id);
  return `<article class="model-profile">
    <header class="article-heading"><div class="article-dateline"><span>${e(model.provider)} · Model profile</span><time data-checked-date datetime="${e(model.checkedAt)}">Checked ${e(model.checkedAt)}</time></div><h1>${e(model.name)}</h1><p class="model-identifier"><code>${e(model.id)}</code></p><p class="article-description">${e(model.description)}</p></header>
    <section class="model-specifications" aria-labelledby="model-specifications-heading"><h2 id="model-specifications-heading">Model details</h2><p class="model-scope">${e(model.scope)}</p><dl>${facts}</dl></section>
    <div class="model-links">
      ${articles.length ? `<section class="model-articles" aria-labelledby="model-articles-heading"><h2 id="model-articles-heading">Briefings generated with this model</h2><ul>${articles.map(b => `<li><a href="../../${e(b.urlMonth)}/${e(b.slug)}/">${e(b.title)}</a></li>`).join('')}</ul></section>` : ''}
      <section class="article-references" aria-labelledby="model-sources-heading"><h2 id="model-sources-heading">Sources</h2><ol>${model.sources.map((s,i) => `<li id="model-source-${i + 1}"><cite><a href="${e(s.url)}">${e(s.title)}</a></cite></li>`).join('')}</ol></section>
    </div>
  </article>`;
}
