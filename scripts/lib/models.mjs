import { escapeHTML as e } from './briefings.mjs';

const modelFields = {
  identifier: 'Model ID',
  release: 'Release',
  lifecycle: 'Lifecycle',
  context: 'Context window',
  cutoff: 'Knowledge cutoff',
  modalities: 'Input and output'
};
const effortLabels = { low: 'Low', medium: 'Medium', high: 'High', xhigh: 'Extra high', max: 'Maximum', ultra: 'Ultra' };

export function validateModels(models, briefings) {
  const ids = new Set();
  for (const model of models) {
    if (!/^[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(model.id) || ids.has(model.id)) throw new Error('Invalid or duplicate model ID');
    ids.add(model.id);
    for (const key of ['name', 'provider', 'description']) if (typeof model[key] !== 'string' || !model[key].trim()) throw new Error(`Missing model ${key}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(model.checkedAt)) throw new Error('Invalid model check date');
    const sources = new Set();
    for (const source of model.sources) {
      if (sources.has(source.id) || !source.id || !source.title || new URL(source.url).protocol !== 'https:') throw new Error('Invalid model source');
      sources.add(source.id);
    }
    if (!model.facts || typeof model.facts !== 'object' || Array.isArray(model.facts)) throw new Error('Invalid model facts');
    for (const [field, fact] of Object.entries(model.facts)) {
      if (!Object.hasOwn(modelFields, field) || typeof fact?.value !== 'string' || !fact.value.trim()
          || !Array.isArray(fact.sources) || fact.sources.some(id => !sources.has(id))) throw new Error(`Invalid model fact: ${field}`);
    }
  }
  for (const brief of briefings) {
    if (brief.generationModelId && !ids.has(brief.generationModelId)) throw new Error(`Unknown generating model: ${brief.generationModelId}`);
  }
}

export function renderModel(model, briefings) {
  const sourceNumbers = new Map(model.sources.map((s, i) => [s.id, i + 1]));
  const facts = Object.entries(modelFields).map(([field, label]) => {
    const fact = model.facts[field];
    const value = fact ? e(fact.value) : '<span class="model-unavailable">Unavailable</span>';
    const sources = (fact?.sources ?? []).map(id => {
      const number = sourceNumbers.get(id);
      return ` <a class="model-source-link" href="#model-source-${number}" aria-label="Source ${number}">[${number}]</a>`;
    }).join('');
    return `<div class="model-fact"><dt>${label}</dt><dd>${field === 'identifier' && fact ? `<code>${value}</code>` : value}${sources}</dd></div>`;
  }).join('\n');
  const articles = briefings.filter(b => b.generationModelId === model.id);
  const articleList = articles.map(brief => {
    const effort = effortLabels[brief.generationReasoningEffort];
    return `<li><a href="../../${e(brief.urlMonth)}/${e(brief.slug)}/">${e(brief.title)}</a>${effort ? `<span class="model-effort">${effort} reasoning</span>` : ''}</li>`;
  }).join('');
  return `<article class="model-profile">
    <header class="article-heading"><div class="article-dateline"><span>${e(model.provider)}</span><time data-checked-date datetime="${e(model.checkedAt)}">Checked ${e(model.checkedAt)}</time></div><h1>${e(model.name)}</h1><p class="article-description">${e(model.description)}</p></header>
    <section class="model-specifications" aria-labelledby="model-specifications-heading"><h2 id="model-specifications-heading">Model details</h2><dl>${facts}</dl></section>
    <div class="model-links">
      <section class="model-articles" aria-labelledby="model-articles-heading"><h2 id="model-articles-heading">Briefings</h2>${articles.length ? `<ul>${articleList}</ul>` : '<p class="model-unavailable">No current briefings.</p>'}</section>
      <section class="article-references" aria-labelledby="model-sources-heading"><h2 id="model-sources-heading">Sources</h2><ol>${model.sources.map((s,i) => `<li id="model-source-${i + 1}"><cite><a href="${e(s.url)}">${e(s.title)}</a></cite></li>`).join('')}</ol></section>
    </div>
  </article>`;
}
