import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdtemp, cp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { verifyEditorialRun, sha256 } from '../scripts/lib/editorial.mjs';

const briefs = JSON.parse(await readFile('site/briefings.json', 'utf8'));
const config = JSON.parse(await readFile('site/config.json', 'utf8'));
const reviewed = briefs.filter(b => b.generationRunId);

test('reviewed articles and reader handoffs match their retained editorial runs', async () => {
  assert(reviewed.length, 'No reviewed run to validate');
  for (const brief of reviewed) await verifyEditorialRun(brief, config.url);
});

test('changing accepted prose invalidates its review binding', async () => {
  for (const brief of reviewed) {
    await assert.rejects(verifyEditorialRun({...brief, body: brief.body + ' New claim.'}, config.url), /differs from accepted candidate/);
  }
});

test('missing independent roles and changed reports cannot pass editorial checks', async () => {
  const brief = reviewed[0];
  assert(brief);
  const root = await mkdtemp(join(tmpdir(), 'ietf-editorial-'));
  try {
    const dir = join(root, brief.generationRunId);
    await cp(join('editorial/runs', brief.generationRunId), dir, {recursive:true});
    const receiptPath = join(dir, 'receipt.json');
    const original = await readFile(receiptPath, 'utf8');
    const receipt = JSON.parse(original);
    receipt.roles = receipt.roles.filter(role => role.role !== 'policy-critic');
    await writeFile(receiptPath, JSON.stringify(receipt));
    await assert.rejects(verifyEditorialRun(brief, config.url, root), /Missing or duplicate role/);
    await writeFile(receiptPath, original);
    const report = JSON.parse(original).artifacts.reviews[0];
    await writeFile(join(dir, report.path), '{}\n');
    await assert.rejects(verifyEditorialRun(brief, config.url, root), /Changed editorial artifact/);
  } finally { await rm(root, {recursive:true, force:true}); }
});

test('a critic must review the same reader prompt as the other desks', async () => {
  const run = '2026-12-05-hybrid-tls-impact';
  const root = await mkdtemp(join(tmpdir(), 'ietf-prompt-review-'));
  try {
    const dir = join(root, run);
    await cp(join('editorial/runs', run), dir, {recursive: true});
    const receiptPath = join(dir, 'receipt.json');
    const receipt = JSON.parse(await readFile(receiptPath, 'utf8'));
    const brief = JSON.parse(await readFile(join(dir, receipt.artifacts.finalCandidate.path), 'utf8'));
    const artifact = receipt.artifacts.reviews[0];
    const report = JSON.parse(await readFile(join(dir, artifact.path), 'utf8'));
    report.inputs.handoffSha256 = sha256('a different prompt');
    const bytes = JSON.stringify(report);
    await writeFile(join(dir, artifact.path), bytes);
    artifact.sha256 = sha256(bytes);
    await writeFile(receiptPath, JSON.stringify(receipt));
    await assert.rejects(verifyEditorialRun(brief, config.url, root), /different reader prompt/);
  } finally {
    await rm(root, {recursive: true, force: true});
  }
});

test('a recorded briefing prompt and publication approval stay bound to the exact release', async () => {
  const brief = reviewed.find(b => b.readerHandoff);
  assert(brief);
  const {readerHandoff, ...withoutHandoff} = brief;
  await assert.rejects(verifyEditorialRun(withoutHandoff, config.url), /matching receipt format/);
  await assert.rejects(verifyEditorialRun({...brief, readerHandoff: readerHandoff + '\nNew instruction.'}, config.url), /differs from accepted candidate/);

  const root = await mkdtemp(join(tmpdir(), 'ietf-publication-approval-'));
  try {
    const dir = join(root, brief.generationRunId);
    await cp(join('editorial/runs', brief.generationRunId), dir, {recursive: true});
    const path = join(dir, 'receipt.json');
    const receipt = JSON.parse(await readFile(path, 'utf8'));
    delete receipt.publicationApproval;
    await writeFile(path, JSON.stringify(receipt));
    await assert.rejects(verifyEditorialRun(brief, config.url, root), /publish-exact-reviewed-briefing/);
  } finally {
    await rm(root, {recursive: true, force: true});
  }
});
