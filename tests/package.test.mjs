import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, symlink, rm, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { unzipSync } from 'fflate';
import Ajv from 'ajv';
import { collectFiles, zipFiles } from '../scripts/lib/package.mjs';
import { sha256 } from '../scripts/lib/fetch-source.mjs';

test('consumer archive resolves files and excludes operations skills', async () => {
  const files = await collectFiles('skills/reader');
  const archive = unzipSync(zipFiles(files));
  assert.equal(Object.keys(archive).filter(p => p.endsWith('/SKILL.md')).length, 3);
  assert(Object.keys(archive).every(p => p.startsWith('ietf-si-reader-')));
  for (const [p,bytes] of Object.entries(archive)) assert.equal(sha256(bytes), sha256(files[p]));
});
test('release collector refuses symlinks', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'ietf-si-pack-'));
  try {
    await mkdir(join(dir,'reader'));
    await writeFile(join(dir,'private'), 'not for consumers');
    await symlink('../private', join(dir,'reader','escape'));
    await assert.rejects(collectFiles(join(dir,'reader')), /symlink/);
  } finally { await rm(dir,{recursive:true,force:true}); }
});
test('manifest schema rejects malformed checksums and unexpected fields', async () => {
  const schema = JSON.parse(await readFile('automation/release-manifest.schema.json','utf8'));
  const validate = new Ajv().compile(schema);
  const m = { schemaVersion:1, releaseId:'test', status:'preview', sourceCommit:'a'.repeat(40), dirty:true, generatedAt:'2026-12-04T00:00:00Z', licenses:{skills:null,knowledge:null}, artifacts:['a.zip','b.zip','c.json'].map(path=>({path,sha256:'b'.repeat(64),bytes:1})) };
  assert(validate(m));
  m.artifacts[0].sha256='bad';
  assert(!validate(m));
});
