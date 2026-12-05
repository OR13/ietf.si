export const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const e = escapeHTML;
const dateLabel = value => new Date(`${value}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export function validateBriefings(briefings, registry) {
  const ids = new Set();
  for (const b of briefings) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(b.slug) || ids.has(b.slug)) throw new Error('Invalid or repeated briefing slug');
    ids.add(b.slug);
    for (const key of ['title','summary','body','prompt']) if (typeof b[key] !== 'string' || !b[key].trim()) throw new Error(`Missing ${key}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(b.asOf) || Number.isNaN(Date.parse(b.asOf))) throw new Error('Invalid briefing date');
    if (b.body.trim().split(/\s+/).length > 150) throw new Error('Brief exceeds word limit');
    if (!b.sources.length || b.sources.length > 5) throw new Error('Invalid source count');
    for (const source of b.sources) if (!source.title || new URL(source.url).protocol !== 'https:') throw new Error('Invalid source');
    if (!b.tags.length || new Set(b.tags).size !== b.tags.length || b.tags.some(id => !registry.has(id))) throw new Error('Invalid entity tags');
  }
}
export function renderCards(briefings, registry) {
  return briefings.map(b => `<article class="briefing-entry" id="${e(b.slug)}"><a class="briefing-entry-link" href="briefings/${e(b.slug)}/"><div class="feed-meta"><span>${b.tags.map(id => e(registry.get(id).label)).join(' · ')}</span><time datetime="${e(b.asOf)}">${dateLabel(b.asOf)}</time></div><h2>${e(b.title)}</h2><p>${e(b.summary)}</p><span class="feed-read">Read briefing <span aria-hidden="true">→</span></span></a></article>`).join('\n');
}
export function renderArticle(b, registry) {
  const name = b.slug;
  const tags = b.tags.map(id => {const t=registry.get(id);return `<li><a data-tag="${e(id)}" href="${e(t.url)}">${e(t.label)}</a></li>`;}).join('');
  const sources = b.sources.map(s => `<li><a href="${e(s.url)}">${e(s.title)}</a></li>`).join('');
  return `<article class="agent-brief article-detail" aria-labelledby="article-title"><div class="brief-viewport"><div class="brief-track"><div class="brief-panel brief-reading"><div class="brief-copy"><h1 id="article-title">${e(b.title)}</h1><p>${e(b.body)}</p></div><div class="brief-attribution"><div class="brief-citations"><div class="citation-group"><span class="citation-label">Tags:</span><ul class="citation-links" aria-label="Article tags">${tags}</ul></div><div class="citation-group"><span class="citation-label">Sources:</span><ul class="citation-links" aria-label="Article sources">${sources}</ul></div></div><div class="brief-date">As of <time datetime="${e(b.asOf)}">${dateLabel(b.asOf)}</time></div></div><div class="brief-actions"><button class="brief-explore" type="button" aria-controls="skills-${name}" aria-expanded="false" hidden>Explore with agent skills <span aria-hidden="true">→</span></button></div></div><div class="brief-panel brief-instructions" id="skills-${name}" aria-labelledby="skills-title"><button class="brief-back" type="button" hidden>Back to brief</button><h2 id="skills-title">Explore with agent skills</h2><div class="skill-content"><button class="skill-prompt" type="button" aria-label="Copy research prompt" aria-describedby="copy-status"><span class="prompt-action" aria-hidden="true">Copy prompt</span><span class="prompt-text">${e(b.prompt)}</span></button><p class="copy-status small" id="copy-status" role="status" aria-live="polite"></p></div></div></div></div></article>`;
}
