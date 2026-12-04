import { readFile, mkdir, rm, cp, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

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
const html = template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
  if (key === 'jsonld') return JSON.stringify(graph).replace(/</g, '\\u003c');
  if (!(key in values)) throw new Error(`Unknown template key: ${key}`);
  return escape(values[key]);
});
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('site/assets', 'dist/assets', { recursive: true });
await writeFile('dist/index.html', html);
await writeFile('dist/.nojekyll', '');
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${base}sitemap.xml\n`);
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escape(base)}</loc></url></urlset>\n`);
// Pages serves this document with a 404 status. Do not canonicalize missing URLs to home.
await writeFile('dist/404.html', '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Not found</title></head><body><main><h1>coming soon...</h1></main></body></html>\n');
console.log(`Built dist/ for ${base}`);
