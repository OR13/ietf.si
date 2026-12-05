import { test } from 'node:test';
import assert from 'node:assert/strict';
import { publicationLabel } from '../site/assets/publication-time.mjs';

test('publication time is relative to the viewer clock without rounding into the future', () => {
  const now = Date.parse('2026-12-05T12:00:00Z');
  assert.equal(publicationLabel('2026-12-05T11:59:30Z', now), 'Published just now');
  assert.equal(publicationLabel('2026-12-05T11:58:01Z', now), 'Published 1 minute ago');
  assert.equal(publicationLabel('2026-12-05T10:00:00Z', now), 'Published 2 hours ago');
  assert.equal(publicationLabel('2026-12-03T12:00:00Z', now), 'Published 2 days ago');
  assert.equal(publicationLabel('2026-12-06T12:00:00Z', now), 'Publishes in 1 day');
  assert.equal(publicationLabel('invalid', now), null);
});
