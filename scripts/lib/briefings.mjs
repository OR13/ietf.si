export const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const e = escapeHTML;
const dateLabel = value => new Date(`${value}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export function validateBriefings(briefings, registry) {
  const ids = new Set();
  for (const b of briefings) {
    if (b.format != null && !['briefing', 'assessment', 'explainer'].includes(b.format)) throw new Error('Unsupported briefing format');
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(b.urlMonth)) throw new Error('Invalid URL month');
    if (b.generationReasoningEffort != null && !['low', 'medium', 'high', 'xhigh', 'max', 'ultra'].includes(b.generationReasoningEffort)) throw new Error('Invalid generation reasoning effort');
    if (b.generationModelPrecision === 'variant' && (!b.generationModelId || !b.generationRunId)) throw new Error('Variant attribution requires model ID and run record');
    if (b.generationModel != null && (typeof b.generationModel !== 'string' || !b.generationModel.trim())) throw new Error('Invalid generation model');
    if (b.generatedAt != null && (typeof b.generatedAt !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(b.generatedAt) || !Number.isFinite(Date.parse(b.generatedAt)))) throw new Error('Invalid generation timestamp');
    if (b.publishedAt != null && (typeof b.publishedAt !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/.test(b.publishedAt) || !Number.isFinite(Date.parse(b.publishedAt)))) throw new Error('Invalid publication timestamp');
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(b.slug) || ids.has(b.slug)) throw new Error('Invalid or repeated briefing slug');
    ids.add(b.slug);
    for (const key of ['title','summary','body']) if (typeof b[key] !== 'string' || !b[key].trim()) throw new Error(`Missing ${key}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(b.asOf) || Number.isNaN(Date.parse(b.asOf))) throw new Error('Invalid briefing date');
    if (b.body.trim().split(/\s+/).length > 150) throw new Error('Brief exceeds word limit');
    if (!b.sources.length || b.sources.length > 5) throw new Error('Invalid source count');
    if (b.readerHandoff !== undefined && (typeof b.readerHandoff !== 'string' || !b.generationRunId ||
        !b.readerHandoff.trim() || b.readerHandoff.trim() !== b.readerHandoff ||
        /[\r\u0000]/.test(b.readerHandoff) || b.readerHandoff.length > 5000)) {
      throw new Error('Invalid reviewed reader handoff');
    }
    if (b.promptSources !== undefined) {
      const refs = b.promptSources;
      if (!Array.isArray(refs) || !refs.length || new Set(refs).size !== refs.length ||
          refs.some(n => !Number.isInteger(n) || n < 1 || n > b.sources.length)) throw new Error('Invalid prompt source selection');
    }
    for (const key of ['judgment', 'assumption', 'limits', 'watch']) {
      if (key !== 'judgment' && b.analysis?.[key] == null) continue;
      if (typeof b.analysis?.[key] !== 'string' || !b.analysis[key].trim()) throw new Error(`Missing analysis ${key}`);
    }
    if (!Array.isArray(b.analysis.citations)) throw new Error('Missing claim citations');
    for (const c of b.analysis.citations) {
      const field = c.field ?? 'body';
      if (!['body', 'judgment'].includes(field)) throw new Error('Invalid citation field');
      const prose = field === 'judgment' ? b.analysis.judgment : b.body;
      if (!c.after || /\n\s*\n/.test(c.after) || prose.split(c.after).length !== 2 || !Array.isArray(c.sources) || !c.sources.length || c.sources.some(n => !Number.isInteger(n) || n < 1 || n > b.sources.length)) throw new Error('Invalid claim citation');
    }
    for (const source of b.sources) if (!source.title || new URL(source.url).protocol !== 'https:') throw new Error('Invalid source');
    if (!b.tags.length || new Set(b.tags).size !== b.tags.length || b.tags.some(id => !registry.has(id))) throw new Error('Invalid entity tags');
  }
}
export function renderCards(briefings, registry) {
  return briefings.map(b => `<article class="briefing-entry" id="${e(b.slug)}"><a class="briefing-entry-link" href="${e(b.urlMonth)}/${e(b.slug)}/"><div class="feed-meta"><span>${b.tags.map(id => e(registry.get(id).label)).join(' · ')}</span><time datetime="${e(b.asOf)}">${dateLabel(b.asOf)}</time></div><h3>${e(b.title)}</h3><p>${e(b.summary)}</p><span class="feed-read">Read briefing <span aria-hidden="true">→</span></span></a></article>`).join('\n');
}
const bodyParagraphs = brief => brief.body.trim().split(/\r?\n\s*\r?\n/);
const contextParagraphs = analysis => [analysis.assumption, analysis.limits, analysis.watch].filter(Boolean);

export function articleProse(brief) {
  return [brief.analysis.judgment, ...bodyParagraphs(brief), ...contextParagraphs(brief.analysis)];
}

function citeParagraph(paragraph, citations) {
  // Place links at offsets in the original text, before escaping or inserting HTML.
  const marks = [];
  for (const citation of citations) {
    const start = paragraph.indexOf(citation.after);
    if (start !== -1) marks.push({ end: start + citation.after.length, sources: citation.sources });
  }
  marks.sort((a, b) => a.end - b.end);
  let html = '';
  let offset = 0;
  for (const { end, sources } of marks) {
    const links = sources.map(n => `<a href="#reference-${n}" role="doc-noteref" aria-label="Reference ${n}">[${n}]</a>`).join(' ');
    html += e(paragraph.slice(offset, end)) + `<sup class="article-citation">${links}</sup>`;
    offset = end;
  }
  return html + e(paragraph.slice(offset));
}

export function researchPrompt(articleURL) {
  return `Read this briefing and find what has changed since its evidence date:
${articleURL}

Summarize the latest developments. Name the people, products, and organizations involved and explain their roles. Attribute each update to a dated primary source and link to it.`;
}

// An explicitly reviewed handoff is frozen, including its production URL.
export function briefingResearchPrompt(brief, articleURL) {
  return brief.readerHandoff ?? researchPrompt(articleURL);
}

// Reproduce the handoff text retained in earlier editorial receipts.
export function archivedResearchPrompt(b, articleURL) {
  const sources = b.promptSources ? b.promptSources.map(n => b.sources[n - 1]) : b.sources;
  const readingList = sources.map(s => `${s.title}\n${s.url}`).join('\n\n');
  return [
    b.prompt,
    'Use ietf-si-reader-map. Cite the sections you rely on and flag any evidence you could not verify.',
    `Briefing · evidence as of ${b.asOf}\n${b.title}\n${articleURL}`,
    `Primary sources\n${readingList}`
  ].join('\n\n');
}
export function renderArticle(b, registry, articleURL, models = new Map()) {
  const name = b.slug;
  const model = models.get(b.generationModelId);
  const attribution = model ? `Generated with <a href="../../models/${e(model.id)}/">${e(model.provider)} ${e(model.name)}</a>` : (b.generationModel ? `Generated with ${e(b.generationModel)}` : 'Generation model not recorded');
  const tags = b.tags.map(id => {const t=registry.get(id);return `<li><a data-tag="${e(id)}" href="${e(t.url)}">${e(t.label)}</a></li>`;}).join('');
  const a = b.analysis;
  const publication = b.publishedAt
    ? `<time data-publication-time datetime="${e(b.publishedAt)}">Published ${e(new Date(b.publishedAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }))} UTC</time>`
    : b.generatedAt
      ? `<time data-publication-time data-time-kind="generated" datetime="${e(b.generatedAt)}">Generated ${e(new Date(b.generatedAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }))} UTC</time>`
      : '<span>Unpublished</span>';
  const lead = citeParagraph(a.judgment, a.citations.filter(c => c.field === 'judgment'));
  const bodyCitations = a.citations.filter(c => !c.field || c.field === 'body');
  const body = bodyParagraphs(b).map(p => `<p>${citeParagraph(p, bodyCitations)}</p>`).join('\n');
  const notes = contextParagraphs(a);
  const context = notes.length ? `<details class="article-context"><summary>Scope and open questions</summary>${notes.map(p => `<p>${e(p)}</p>`).join('')}</details>` : '';
  const references = `<section class="article-references" aria-labelledby="references-heading" role="doc-bibliography">
    <div><h2 id="references-heading">References</h2><p class="article-evidence-date">Evidence as of <time datetime="${e(b.asOf)}">${dateLabel(b.asOf)}</time></p></div>
    <div>${a.sourceNote ? `<p class="article-source-note">${e(a.sourceNote)}</p>` : ''}<ol>${b.sources.map((s, i) => `<li id="reference-${i + 1}"><cite><a href="${e(s.url)}">${e(s.referenceTitle || s.title)}</a></cite>${s.referenceDetails ? ` <span class="reference-details">${e(s.referenceDetails)}</span>` : ''}</li>`).join('')}</ol></div>
  </section>`;
  return `<article class="agent-brief article-detail" aria-labelledby="article-title">
    <header class="article-heading">
      <div class="article-dateline">
        <span title="Article generation model${b.generationModelPrecision === 'family' ? '; model family recorded, exact variant unavailable' : ''}">${attribution}${b.generationReasoningEffort ? ` · ${e(b.generationReasoningEffort)} reasoning` : ''}</span>
        ${publication}
        <span class="article-disclosure">This briefing was automatically generated and has not been reviewed by humans.</span>
      </div>
      <h1 id="article-title">${e(b.title)}</h1>
      <p class="article-description">${e(b.summary)}</p>
      <ul class="citation-links article-tags" aria-label="Article tags">${tags}</ul>
    </header>
    <div class="article-spread">
      <div class="brief-viewport"><div class="brief-track">
      <div class="brief-panel brief-reading">
        <div class="article-prose">
          <p class="article-lead">${lead}</p>
          ${body}
          ${context}
        </div>
        <div class="brief-actions"><button class="brief-explore" type="button" aria-controls="skills-${name}" aria-expanded="false" hidden>Explore with agent skills <span aria-hidden="true">→</span></button></div>
      </div>
      <div class="brief-panel brief-instructions" id="skills-${name}" aria-labelledby="skills-title"><button class="brief-back" type="button" hidden>Back to brief</button><h2 id="skills-title">Research prompt</h2>
        <div class="skill-content">
          <div class="prompt-block">
            <pre class="prompt-text">${e(briefingResearchPrompt(b, articleURL))}</pre>
            <button type="button" class="skill-prompt" aria-label="Copy prompt" hidden>Copy</button>
          </div>
          <p class="copy-status small" role="status"></p>
        </div>
      </div>
    </div></div></div>${references}</article>`;
}
