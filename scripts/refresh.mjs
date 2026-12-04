import { readFile, mkdir, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { fetchSource, observe } from './lib/fetch-source.mjs';
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const policy = parse(await readFile('automation/policy.yaml', 'utf8'));
const { sources } = parse(await readFile('automation/sources.yaml', 'utf8'));
if (sources.length > policy.fetch.maxSourcesPerRun) throw new Error('Source count exceeds policy budget');
const ids = new Set();
for (const s of sources) {
  if (!/^[a-z0-9-]+$/.test(s.id) || ids.has(s.id)) throw new Error(`Invalid or duplicate source ID: ${s.id}`);
  ids.add(s.id);
}
await mkdir('.state/raw', { recursive: true });
let previous = {};
try { previous = JSON.parse(await readFile('.state/index.json', 'utf8')); }
catch (e) { if (e.code !== 'ENOENT') throw e; }
const next = { ...previous };
const startedAt = new Date().toISOString();
const started = Date.now();
const results = [];
for (const source of sources) {
  const at = new Date().toISOString();
  try {
    if (Date.now() - started >= policy.fetch.maxRunSeconds * 1000) throw new Error('Run time budget exhausted');
    const url = new URL(source.url);
    if (source.lookbackDays) {
      if (!Number.isInteger(source.lookbackDays) || source.lookbackDays < 1 || source.lookbackDays > 365) throw new Error('Invalid lookback window');
      url.searchParams.set('time__gte', new Date(Date.now() - source.lookbackDays * 86400000).toISOString().slice(0,10));
    }
    const remainingMs = policy.fetch.maxRunSeconds * 1000 - (Date.now() - started);
    const limits = { ...policy.fetch, timeoutMs: Math.max(1, Math.min(policy.fetch.timeoutMs, Math.floor(remainingMs / policy.fetch.maxAttempts))) };
    const value = await fetchSource({ ...source, url: url.href }, limits);
    const metadata = observe(previous[source.id], value, at);
    next[source.id] = metadata;
    await writeFile(`.state/raw/${source.id}`, value.bytes);
    results.push({ id: source.id, status: metadata.changed ? 'changed' : 'unchanged', ...metadata });
  } catch (e) {
    next[source.id] = observe(previous[source.id], { error: e.message }, at);
    results.push({ id: source.id, status: 'unconfirmed', ...next[source.id] });
  }
}
const report = { version: 1, mode: policy.mode, startedAt, completedAt: new Date().toISOString(),
  semanticReview: 'not-run', automaticPromotion: false, results };
await writeFile('.state/index.json.tmp', JSON.stringify(next, null, 2) + '\n');
await rename('.state/index.json.tmp', '.state/index.json');
await writeFile('.state/report.json', JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ changed: results.filter(r => r.status === 'changed').length, unchanged: results.filter(r => r.status === 'unchanged').length, unconfirmed: results.filter(r => r.status === 'unconfirmed').length, report: '.state/report.json', semanticReview: report.semanticReview }));
// A partial fetch failure is a recorded outcome, not permission to publish or renew freshness.
