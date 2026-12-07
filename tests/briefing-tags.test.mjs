import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { deriveBriefingTags, tagRegistry, validateIetfSources } from '../scripts/lib/briefing-tags.mjs';

const registry = tagRegistry(JSON.parse(await readFile('automation/tags.json')));
const ietfSources = JSON.parse(await readFile('automation/ietf-sources.json'));
validateIetfSources(ietfSources, registry);
const tags = (urls, government = []) =>
  deriveBriefingTags(urls.map(url => ({ url })), government, { registry, ietfSources }, 'test-briefing');

test('multiple cited RFCs are tagged once each, and a shared area is not repeated', () => {
  assert.deepEqual(tags([
    'https://www.rfc-editor.org/rfc/rfc9116.txt',
    'https://datatracker.ietf.org/doc/html/rfc9334',
    'https://www.rfc-editor.org/info/rfc9116#section-3'
  ], ['us:cisa']), ['ietf-rfc:9116', 'ietf-rfc:9334', 'ietf-area:sec', 'us:cisa']);
});

test('verified adopted drafts contribute their recorded areas, but no draft or WG chips', () => {
  assert.deepEqual(tags([
    'https://www.ietf.org/archive/id/draft-ietf-webbotauth-httpsig-protocol-01.html#section-4',
    'https://datatracker.ietf.org/doc/draft-ietf-aipref-vocab/08/',
    'https://datatracker.ietf.org/doc/html/draft-ietf-wimse-aims-01'
  ]), ['ietf-area:wit', 'ietf-area:art']);
});

test('unverified, unversioned, and individual Internet-Drafts fail closed even alongside a verified RFC', () => {
  for (const link of [
    'https://www.ietf.org/archive/id/draft-suresh-webbotauth-verification-outcome-03.html',
    'https://datatracker.ietf.org/doc/draft-ietf-aipref-vocab/',
    'https://datatracker.ietf.org/doc/html/draft-ietf-aipref-vocab-99',
    'https://datatracker.ietf.org/doc/html/draft-ietf-tls-unverified-00',
    'https://www.rfc-editor.org/info/rfc999999'
  ]) assert.throws(() => tags(['https://www.rfc-editor.org/info/rfc9116', link]), /unverified IETF source/);
  assert.throws(() => tags([
    'https://www.rfc-editor.org/info/rfc9116',
    'https://example.org/mirror/draft-suresh-webbotauth-verification-outcome-03.pdf'
  ]), /official, versioned IETF URL/);
});

test('government sources, lookalikes, and WG links cannot substitute for IETF evidence', () => {
  assert.throws(() => tags([
    'https://www.cisa.gov/some-document',
    'https://datatracker.ietf.org/group/tls/about/',
    'https://rfc-editor.org.example/rfc/rfc9116'
  ], ['us:cisa']), /requires at least one verified IETF source and area/);
  assert.throws(() => tags(['https://www.rfc-editor.org/info/rfc9116'], ['ietf-area:art']), /government tags/);
});

test('source registrations require a known area, IETF stream, and verified status', () => {
  assert.throws(() => validateIetfSources({
    rfc9116: { ...ietfSources.rfc9116, area: 'ietf-area:missing' }
  }, registry), /verified area/);
  assert.throws(() => validateIetfSources({
    rfc9116: { ...ietfSources.rfc9116, stream: 'irtf' }
  }, registry), /Non-IETF stream/);
  const sample = ietfSources['draft-ietf-aipref-vocab-08'];
  assert.throws(() => validateIetfSources({
    'draft-ietf-aipref-vocab-08': { ...sample, status: 'call-for-adoption' }
  }, registry), /Not a verified adopted/);
  assert.throws(() => validateIetfSources({
    'draft-suresh-webbotauth-verification-outcome-03': sample
  }, registry), /Not a verified adopted/);
});
