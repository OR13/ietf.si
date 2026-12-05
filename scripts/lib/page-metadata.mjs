import { escapeHTML as escape } from './briefings.mjs';

export function imageObject(image) {
  return { '@type': 'ImageObject', url: image.url, width: image.width, height: image.height, caption: image.alt };
}

export function faviconLinks(prefix) {
  return [
    `<link rel="icon" href="${prefix}favicon.ico" sizes="16x16 32x32 48x48">`,
    `<link rel="icon" href="${prefix}favicon.png" type="image/png" sizes="96x96">`,
    `<link rel="apple-touch-icon" href="${prefix}apple-touch-icon.png" sizes="180x180">`
  ].join('\n  ');
}

export function pageMetadata({
  title, shareTitle = title, description, url, siteName, locale, images, graph,
  prefix = '', article, index = true
}) {
  const og = images.openGraph;
  const openGraph = {
    'og:type': article ? 'article' : 'website',
    'og:site_name': siteName,
    'og:title': shareTitle,
    'og:description': description,
    'og:url': url,
    'og:locale': locale,
    'og:image': og.url,
    'og:image:secure_url': og.url,
    'og:image:type': 'image/png',
    'og:image:width': og.width,
    'og:image:height': og.height,
    'og:image:alt': og.alt
  };
  const x = {
    'twitter:card': 'summary_large_image',
    'twitter:title': shareTitle,
    'twitter:description': description,
    'twitter:image': images.x.url,
    'twitter:image:alt': images.x.alt
  };
  const meta = (attribute, key, value) => `<meta ${attribute}="${key}" content="${escape(value)}">`;
  return [
    `<title>${escape(title)}</title>`,
    meta('name', 'description', description),
    meta('name', 'robots', index ? 'index, follow, max-image-preview:large' : 'noindex'),
    `<link rel="canonical" href="${escape(url)}">`,
    faviconLinks(prefix),
    ...Object.entries(openGraph).map(([key, value]) => meta('property', key, value)),
    ...(article?.publishedAt ? [meta('property', 'article:published_time', article.publishedAt)] : []),
    ...(article?.tags ?? []).map(tag => meta('property', 'article:tag', tag)),
    ...Object.entries(x).map(([key, value]) => meta('name', key, value)),
    `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>`
  ].join('\n  ');
}
