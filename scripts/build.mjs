import { tagRegistry, validateIetfSources, deriveBriefingTags } from './lib/briefing-tags.mjs';
import { readFile, mkdir, rm, cp, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { validateModels, renderModel } from './lib/models.mjs';
import { validateBriefings, renderCards, renderArticle, briefingResearchPrompt, articleProse } from './lib/briefings.mjs';

import { writeFavicons, writeShareImages } from './lib/share-images.mjs';
import { faviconLinks, imageObject, pageMetadata } from './lib/page-metadata.mjs';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const config = JSON.parse(await readFile('site/config.json', 'utf8'));
const sourceCommit = process.env.SITE_SOURCE_COMMIT;
if (sourceCommit !== undefined && !/^[0-9a-f]{40}$/.test(sourceCommit)) {
  throw new Error('SITE_SOURCE_COMMIT must be a full lowercase Git commit SHA.');
}
const url = new URL(process.env.SITE_URL || config.url);
if (url.protocol !== 'https:' || url.search || url.hash || url.username || url.password) {
  throw new Error('SITE_URL must be an absolute HTTPS URL without credentials, query, or fragment.');
}
url.pathname = url.pathname.replace(/\/?$/, '/');
const base = url.href;
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const values = { ...config, url: base };
const siteIdentity = { siteName: config.name, locale: config.locale };
const cardIdentity = { siteName: config.name, domain: url.hostname };
const website = { '@id': `${base}#website` };
const publisher = { '@type': 'Organization', '@id': `${base}#organization`, name: config.name, url: base,
  logo: { '@type': 'ImageObject', url: new URL('apple-touch-icon.png', base).href, width: 180, height: 180 } };
const template = await readFile('site/index.html', 'utf8');
const briefings = JSON.parse(await readFile('site/briefings.json', 'utf8'));
const registry = tagRegistry(JSON.parse(await readFile('automation/tags.json', 'utf8')));
const publications = JSON.parse(await readFile('site/briefing-publications.json', 'utf8'));
for (const [slug, publication] of Object.entries(publications)) {
  const brief = briefings.find(record => record.slug === slug);
  if (!brief || !publication.publishedAt || (brief.publishedAt && brief.publishedAt !== publication.publishedAt)) {
    throw new Error(`Invalid first publication record for briefing: ${slug}`);
  }
  brief.publishedAt = publication.publishedAt;
}
const tagOverrides = JSON.parse(await readFile('site/briefing-tags.json', 'utf8'));
for (const [slug, tags] of Object.entries(tagOverrides)) {
  const brief = briefings.find(record => record.slug === slug);
  if (!brief || !Array.isArray(tags)) throw new Error(`Invalid public tag override for briefing: ${slug}`);
  brief.tags = tags;
}
const ietfSources = JSON.parse(await readFile('automation/ietf-sources.json', 'utf8'));
validateIetfSources(ietfSources, registry);
for (const brief of briefings) brief.tags = deriveBriefingTags(brief.sources, brief.tags, { registry, ietfSources }, brief.slug);
validateBriefings(briefings, registry);
const models = JSON.parse(await readFile('site/models.json', 'utf8'));
validateModels(models, briefings);
const modelRegistry = new Map(models.map(m => [m.id, m]));
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('site/assets', 'dist/assets', { recursive: true });
await writeFavicons('dist');
const homeImages = await writeShareImages('dist', base, 'assets/social-card', {
  ...cardIdentity, title: config.heroHeadline.join('\n'), label: 'Internet Standards'
});
const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', ...website, url: base, name: config.name, inLanguage: config.language,
      publisher: { '@id': publisher['@id'] } },
    { '@type': 'WebPage', '@id': `${base}#webpage`, url: base, name: config.title,
      description: config.description, inLanguage: config.language,
      isPartOf: website, primaryImageOfPage: imageObject(homeImages.openGraph) },
    publisher
  ]
};
const html = template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
  if (key === 'briefingCards') return renderCards(briefings, registry);
  if (key === 'metadata') return pageMetadata({ ...siteIdentity, title: config.title, description: config.description,
    url: base, images: homeImages, graph });
  if (key === 'heroLead') return escape(config.heroHeadline[0]);
  if (key === 'heroAccent') return escape(config.heroHeadline[1]);
  if (!(key in values)) throw new Error(`Unknown template key: ${key}`);
  return escape(values[key]);
});
// Copy only browser runtime assets, never raw research or preparation scripts.
const runtimeFiles = [
  'tokens.css', 'guide.css', 'globe.mjs', 'globe-geometry.mjs', 'backbone.mjs',
  'connectivity.mjs', 'satellite-layer.mjs', 'briefs.mjs', 'navigation.mjs',
  'data/earth.mjs', 'data/orbits.mjs', 'data/gateways.mjs',
  'data/cables/routes.mjs', 'data/connectivity/network.mjs',
  'assets/globe-static.svg', 'assets/sharing/servers.jpg',
  'assets/fonts/noto-sans.ttf', 'assets/fonts/noto-sans-italic.ttf',
  'assets/fonts/roboto-mono.ttf', 'assets/fonts/roboto-mono-italic.ttf',
  'assets/fonts/noto-sans-OFL.txt', 'assets/fonts/roboto-mono-OFL.txt'
];
for (const file of runtimeFiles) {
  for (const target of ['dist/assets/experience', 'dist/brand']) {
    await mkdir(`${target}/${file.split('/').slice(0,-1).join('/')}`, { recursive: true });
    await cp(`brand/${file}`, `${target}/${file}`);
  }
}
let guide = await readFile('brand/guide.html', 'utf8');
// Fill the static design examples with the same default as their article.
guide = guide.replace(/(<pre\b[^>]*data-briefing-prompt="([^"]+)"[^>]*>)[\s\S]*?(<\/pre>)/g,
  (_, opening, slug, closing) => {
    const brief = briefings.find(record => record.slug === slug);
    if (!brief) throw new Error(`Unknown briefing in brand guide: ${slug}`);
    const articleURL = new URL(`${brief.urlMonth}/${slug}/`, base).href;
    return opening + escape(briefingResearchPrompt(brief, articleURL)) + closing;
  });
guide = guide.replaceAll('href="../dist/index.html"', 'href="../index.html"')
  .replaceAll('href="../knowledge/', 'href="https://github.com/OR13/ietf.si/blob/main/knowledge/');
const brandURL = new URL('brand/', base).href;
const brandTitle = `Brand specification — ${config.name}`;
const brandDescription = 'The identity, typography, and editorial standards behind Super Intelligent.';
const brandImages = await writeShareImages('dist', base, 'assets/social/brand/card', {
  ...cardIdentity, title: 'Brand specification', label: 'Design guide'
});
const brandGraph = { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${brandURL}#webpage`, url: brandURL,
  name: brandTitle, description: brandDescription, inLanguage: config.language,
  isPartOf: website, primaryImageOfPage: imageObject(brandImages.openGraph) };
guide = guide.replace('<html lang="en">', '<html lang="en" prefix="og: https://ogp.me/ns#">')
  .replace(/<meta name="robots" content="noindex">\s*<title>[^<]+<\/title>/, () =>
    pageMetadata({ ...siteIdentity, title: brandTitle, shareTitle: 'Brand specification', description: brandDescription,
      url: brandURL, images: brandImages, graph: brandGraph, prefix: '../', index: false }));
await writeFile('dist/brand/index.html', guide);
await writeFile('dist/index.html', html);
const articleTemplate = await readFile('site/article.html', 'utf8');
const articleURLs = [];
for (const [index, brief] of briefings.entries()) {
  const articleURL = new URL(`${brief.urlMonth}/${brief.slug}/`, base).href;
  articleURLs.push(articleURL);
  const images = await writeShareImages('dist', base, `assets/social/briefings/${brief.slug}/card`, {
    ...cardIdentity, title: brief.title, label: 'Briefing'
  }, { article: true });
  const tags = brief.tags.map(id => registry.get(id).label);
  const model = modelRegistry.get(brief.generationModelId);
  const articleGraph = { '@context': 'https://schema.org', '@type': 'Article',
    '@id': `${articleURL}#article`, url: articleURL, mainEntityOfPage: articleURL,
    headline: brief.title, description: brief.summary,
    articleBody: articleProse(brief).join('\n\n'),
    ...(brief.publishedAt ? { datePublished: brief.publishedAt } : {}),
    inLanguage: config.language, isPartOf: website,
    image: [images.openGraph, ...images.articleImages].map(imageObject),
    publisher,
    ...(model ? { creditText: `Generated with ${model.provider} ${model.name}` } : {}),
    keywords: tags,
    citation: brief.sources.map(source => source.url)
  };
  // asOf records evidence freshness, not a fabricated publication/modification date.
  const articleValues = { ...values, url: articleURL, title: `${brief.title} — ${config.name}`, description: brief.summary };
  const next = briefings.length > 1 ? briefings[(index + 1) % briefings.length] : null;
  const neighbors = next ? `<a class="article-next" href="../../${escape(next.urlMonth)}/${escape(next.slug)}/"><span class="article-next-label">Up next:</span><span>${escape(next.title)} <span aria-hidden="true">→</span></span></a>` : '';
  const article = articleTemplate.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (key === 'metadata') return pageMetadata({ ...siteIdentity, title: articleValues.title, shareTitle: brief.title,
      description: brief.summary, url: articleURL, images, graph: articleGraph, prefix: '../../',
      article: { publishedAt: brief.publishedAt, tags } });
    if (key === 'articleBody') return renderArticle(brief, registry, articleURL, modelRegistry);
    if (key === 'articleNeighbors') return neighbors;
    if (!(key in articleValues)) throw new Error(`Unknown article template key: ${key}`);
    return escape(articleValues[key]);
  });
  await mkdir(`dist/${brief.urlMonth}/${brief.slug}`, { recursive: true });
  await writeFile(`dist/${brief.urlMonth}/${brief.slug}/index.html`, article);
}
const modelTemplate = await readFile('site/model.html', 'utf8');
const modelURLs = [];
for (const model of models) {
  const modelURL = new URL(`models/${model.id}/`, base).href;
  modelURLs.push(modelURL);
  const modelValues = { ...values, url: modelURL, title: `${model.name} — Model profile — ${config.name}`, description: model.description };
  const images = await writeShareImages('dist', base, `assets/social/models/${model.id}/card`, {
    ...cardIdentity, title: model.name, label: 'Model profile'
  });
  const modelGraph = { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${modelURL}#webpage`, url: modelURL, name: modelValues.title, description: model.description,
    inLanguage: config.language, isPartOf: website, primaryImageOfPage: imageObject(images.openGraph),
    about: { '@type': 'SoftwareApplication', name: model.name, identifier: model.id, applicationCategory: 'Artificial intelligence model', publisher: { '@type': 'Organization', name: model.provider } },
    citation: model.sources.map(s => s.url) };
  const page = modelTemplate.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (key === 'metadata') return pageMetadata({ ...siteIdentity, title: modelValues.title,
      shareTitle: `${model.name} — Model profile`, description: model.description, url: modelURL, images,
      graph: modelGraph, prefix: '../../' });
    if (key === 'modelBody') return renderModel(model, briefings);
    if (!(key in modelValues)) throw new Error(`Unknown model template key: ${key}`);
    return escape(modelValues[key]);
  });
  await mkdir(`dist/models/${model.id}`, { recursive: true });
  await writeFile(`dist/models/${model.id}/index.html`, page);
}
await writeFile('dist/.nojekyll', '');
if (sourceCommit) {
  const { version } = JSON.parse(await readFile('package.json', 'utf8'));
  await writeFile('dist/release.json', JSON.stringify({ version, sourceCommit }) + '\n');
}
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${base}sitemap.xml\n`);
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[base, ...articleURLs, ...modelURLs].map(page => `<url><loc>${escape(page)}</loc></url>`).join('')}</urlset>\n`);
// Pages serves this document with a 404 status. Do not canonicalize missing URLs to home.
await writeFile('dist/404.html', '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Not found</title>' + faviconLinks(escape(base)) + '</head><body><main><h1>Page not found</h1><p>The requested page is unavailable.</p><a href="' + escape(base) + '">Return home</a></main></body></html>\n');
console.log(`Built dist/ for ${base}`);
