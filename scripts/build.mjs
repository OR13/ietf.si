import { readFile, mkdir, rm, cp, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { validateBriefings, renderCards, renderArticle } from './lib/briefings.mjs';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const config = JSON.parse(await readFile('site/config.json', 'utf8'));
const url = new URL(process.env.SITE_URL || config.url);
if (url.protocol !== 'https:' || url.search || url.hash || url.username || url.password) {
  throw new Error('SITE_URL must be an absolute HTTPS URL without credentials, query, or fragment.');
}
url.pathname = url.pathname.replace(/\/?$/, '/');
const base = url.href;
const image = new URL('assets/social-card.png', base).href;
const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${base}#website`, url: base, name: config.name, inLanguage: config.language },
    { '@type': 'WebPage', '@id': `${base}#webpage`, url: base, name: config.title,
      description: config.description, inLanguage: config.language,
      isPartOf: { '@id': `${base}#website` }, primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 } }
  ]
};
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const values = { ...config, url: base, image };
const template = await readFile('site/index.html', 'utf8');
const briefings = JSON.parse(await readFile('site/briefings.json', 'utf8'));
const registry = new Map(JSON.parse(await readFile('automation/tags.json', 'utf8')).tags.map(t => [t.id, t]));
validateBriefings(briefings, registry);
const html = template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
  if (key === 'briefingCards') return renderCards(briefings, registry);
  if (key === 'jsonld') return JSON.stringify(graph).replace(/</g, '\\u003c');
  if (!(key in values)) throw new Error(`Unknown template key: ${key}`);
  return escape(values[key]);
});
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('site/assets', 'dist/assets', { recursive: true });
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
guide = guide.replaceAll('href="../dist/index.html"', 'href="../index.html"')
  .replaceAll('href="../knowledge/', 'href="https://github.com/OR13/ietf.si/blob/main/knowledge/');
await writeFile('dist/brand/guide.html', guide);
await writeFile('dist/index.html', html);
const articleTemplate = await readFile('site/article.html', 'utf8');
const articleURLs = [];
for (const [index, brief] of briefings.entries()) {
  const articleURL = new URL(`briefings/${brief.slug}/`, base).href;
  articleURLs.push(articleURL);
  const articleGraph = { '@context': 'https://schema.org', '@type': 'Article',
    '@id': `${articleURL}#article`, url: articleURL, mainEntityOfPage: articleURL,
    headline: brief.title, description: brief.summary, articleBody: brief.body,
    inLanguage: config.language, image,
    publisher: { '@type': 'Organization', name: config.name, url: base },
    keywords: brief.tags.map(id => registry.get(id).label),
    citation: brief.sources.map(source => source.url)
  };
  // asOf records evidence freshness, not a fabricated publication/modification date.
  const articleValues = { ...values, url: articleURL, title: `${brief.title} — ${config.name}`, description: brief.summary };
  const neighbors = [briefings[index - 1], briefings[index + 1]].filter(Boolean).map(other => `<a href="../${escape(other.slug)}/">${escape(other.title)}</a>`).join('');
  const article = articleTemplate.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (key === 'jsonld') return JSON.stringify(articleGraph).replace(/</g, '\\u003c');
    if (key === 'articleBody') return renderArticle(brief, registry);
    if (key === 'articleNeighbors') return neighbors;
    if (!(key in articleValues)) throw new Error(`Unknown article template key: ${key}`);
    return escape(articleValues[key]);
  });
  await mkdir(`dist/briefings/${brief.slug}`, { recursive: true });
  await writeFile(`dist/briefings/${brief.slug}/index.html`, article);
}
await writeFile('dist/.nojekyll', '');
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${base}sitemap.xml\n`);
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[base, ...articleURLs].map(page => `<url><loc>${escape(page)}</loc></url>`).join('')}</urlset>\n`);
// Pages serves this document with a 404 status. Do not canonicalize missing URLs to home.
await writeFile('dist/404.html', '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Not found</title></head><body><main><h1>Page not found</h1><p>The requested page is unavailable.</p><a href="' + escape(base) + '">Return home</a></main></body></html>\n');
console.log(`Built dist/ for ${base}`);
