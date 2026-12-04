import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fetchSource, observe } from '../scripts/lib/fetch-source.mjs';
const source = { url: 'https://source.example/data', format: 'json', allowedHosts: ['source.example'] };
const policy = { maxAttempts: 2, maxRedirects: 2, timeoutMs: 1000, maxBytesPerSource: 100, userAgent: 'test' };
test('rejects off-allowlist redirect without fetching its destination', async () => {
  let calls = 0;
  await assert.rejects(fetchSource(source, policy, async () => { calls++; return new Response(null, { status: 302, headers: { location: 'https://other.example/private' } }); }), /approved HTTPS/);
  assert.equal(calls, 2);
});
test('rejects oversized streaming bodies and HTML disguised as JSON', async () => {
  await assert.rejects(fetchSource(source, policy, async () => new Response('x'.repeat(101))), /byte limit/);
  await assert.rejects(fetchSource(source, policy, async () => new Response('<h1>Denied</h1>')), /Source failed/);
});
test('bounded retry succeeds and unchanged hash is not a new semantic claim', async () => {
  let calls = 0;
  const result = await fetchSource(source, policy, async () => ++calls === 1 ? new Response('unavailable', { status: 503 }) : new Response('{"ok":true}', { headers: { 'content-type': 'application/json' } }));
  assert.equal(result.metadata.attempts, 2);
  assert.equal(observe(result.metadata, result, '2026-12-04').changed, false);
});
test('failure preserves last good hash and check date but marks unconfirmed', () => {
  const previous = { sha256: 'old', checkedAt: '2026-12-01', confirmed: true };
  const next = observe(previous, { error: 'HTTP 503' }, '2026-12-04');
  assert.equal(next.sha256, 'old');
  assert.equal(next.checkedAt, '2026-12-01');
  assert.equal(next.confirmed, false);
});
