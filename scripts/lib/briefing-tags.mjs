import assert from 'node:assert/strict';

const date = /^\d{4}-\d{2}-\d{2}$/;
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const rfc = /^rfc[1-9]\d*$/;
const draft = /^draft-ietf-([a-z0-9]+)-[a-z0-9-]+-\d{2}$/;
const tracker = 'https://datatracker.ietf.org';

export function tagRegistry({ tags }) {
  const registry = new Map();
  for (const tag of tags) {
    const [namespace, key, ...rest] = tag.id.split(':');
    assert(!rest.length && slug.test(key) && !registry.has(tag.id), `Invalid or repeated tag: ${tag.id}`);
    assert(tag.label && tag.name && date.test(tag.checkedAt), `Incomplete tag: ${tag.id}`);
    const url = new URL(tag.url);
    assert(url.protocol === 'https:' && !url.username && !url.password && !url.port, `Invalid tag URL: ${tag.id}`);
    if (tag.kind === 'ietf-rfc') {
      assert(namespace === 'ietf-rfc' && rfc.test('rfc' + key) && tag.label === `RFC ${key}` &&
        url.href === `https://www.rfc-editor.org/info/rfc${key}`, `Invalid RFC tag: ${tag.id}`);
    } else if (tag.kind === 'ietf-area') {
      assert(namespace === 'ietf-area' && url.href === `${tracker}/group/${key}/about/`, `Invalid area tag: ${tag.id}`);
    } else {
      assert(tag.kind === 'us-government-entity' && namespace === 'us' && /\.(gov|mil)$/.test(url.hostname), `Invalid government tag: ${tag.id}`);
    }
    registry.set(tag.id, tag);
  }
  return registry;
}

export function validateIetfSources(records, registry) {
  for (const [id, record] of Object.entries(records)) {
    assert(date.test(record.checkedAt) && registry.get(record.area)?.kind === 'ietf-area', `Missing verified area/date for ${id}`);
    assert(record.stream === 'ietf', `Non-IETF stream: ${id}`);
    if (rfc.test(id)) {
      assert(record.status === 'published-rfc' && registry.has(`ietf-rfc:${id.slice(3)}`), `Missing published RFC verification: ${id}`);
    } else {
      const match = draft.exec(id);
      assert(match && record.group === match[1] && record.status === 'adopted-wg-draft', `Not a verified adopted working group draft: ${id}`);
    }
  }
}

// Match only official document routes. A discussion, WG page, or draft filename
// alone cannot provide evidence of adoption or an area.
function documentId(sourceUrl) {
  const u = new URL(sourceUrl);
  if (u.protocol !== 'https:' || u.username || u.password || u.port) return null;
  const path = decodeURIComponent(u.pathname);
  if (['www.rfc-editor.org', 'rfc-editor.org'].includes(u.hostname)) {
    return /^\/(?:info|rfc)\/(rfc[1-9]\d*)(?:\.(?:html|txt|xml|pdf))?\/?$/.exec(path)?.[1] ?? null;
  }
  if (u.hostname === 'datatracker.ietf.org' || ['ietf.org', 'www.ietf.org'].includes(u.hostname)) {
    const match = (u.hostname === 'datatracker.ietf.org'
      ? /^\/doc\/(?:html\/)?(rfc[1-9]\d*|draft-[a-z0-9-]+)(?:\/(\d{2}))?\/?$/
      : /^\/(?:archive\/id|id)\/(draft-[a-z0-9-]+)\.(?:html|txt|xml|pdf)$/).exec(path);
    if (match) return match[2] ? `${match[1]}-${match[2]}` : match[1];
  }
  return null;
}

export function deriveBriefingTags(sources, governmentTags, { registry, ietfSources }, slug) {
  const areas = new Set();
  const rfcs = new Set();
  for (const { url } of sources) {
    const id = documentId(url);
    if (!id) {
      const path = decodeURIComponent(new URL(url).pathname);
      assert(!/(?:^|\/)draft-[a-z0-9-]+(?=\.(?:html|txt|xml|pdf)$|\/|$)/i.test(path),
        `${slug}: draft source must use an official, versioned IETF URL`);
      continue;
    }
    const record = Object.hasOwn(ietfSources, id) ? ietfSources[id] : null;
    assert(record, `${slug}: unverified IETF source ${id}; cite a verified IETF RFC or exact adopted WG draft revision`);
    areas.add(record.area);
    if (rfc.test(id)) rfcs.add(`ietf-rfc:${id.slice(3)}`);
  }
  assert(areas.size, `${slug}: requires at least one verified IETF source and area`);
  assert(Array.isArray(governmentTags) && new Set(governmentTags).size === governmentTags.length &&
    governmentTags.every(id => registry.get(id)?.kind === 'us-government-entity'), `${slug}: only registered U.S. government tags can be assigned manually`);
  return [...rfcs, ...areas, ...governmentTags];
}
