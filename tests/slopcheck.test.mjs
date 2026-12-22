import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdtemp, cp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { verifyEditorialRun, sha256 } from '../scripts/lib/editorial.mjs';
import { SLOPCHECK, renderProse } from '../scripts/lib/slopcheck.mjs';

const config = JSON.parse(await readFile('site/config.json', 'utf8'));
const run = '2026-12-22-tls-mldsa-authentication';

function report(candidate, candidateBytes, findings) {
  const prose = renderProse(candidate);
  return { tool: 'slopcheck', version: SLOPCHECK.version, commit: SLOPCHECK.commit, rulesPath: SLOPCHECK.rulesPath,
    rulesSha256: SLOPCHECK.rulesSha256, minSeverity: SLOPCHECK.minSeverity,
    input: { candidateSha256: sha256(candidateBytes), proseSha256: sha256(prose), prose },
    exitCode: findings.length ? 1 : 0, findings };
}

// Copy a real accepted run, move it past the cutoff and attach synthetic reports.
async function fixture(root, { dropDisposition = false, staleProse = false } = {}) {
  const dir = join(root, run);
  await cp(join('editorial/runs', run), dir, { recursive: true });
  const receipt = JSON.parse(await readFile(join(dir, 'receipt.json'), 'utf8'));
  receipt.generatedAt = '2026-12-23T09:00:00Z';
  const reviewedBytes = await readFile(join(dir, receipt.artifacts.reviewedCandidate.path));
  const finalBytes = await readFile(join(dir, receipt.artifacts.finalCandidate.path));
  const finding = { id: 'SC-1', rule: 'contrast-pair-not', severity: 'warn', line: 7, col: 1, text: ', not an' };
  const reviewed = report(JSON.parse(reviewedBytes), reviewedBytes, [finding]);
  const final = report(JSON.parse(finalBytes), finalBytes, [finding]);
  if (staleProse) final.input.prose += 'Extra sentence.\n';
  const write = async (name, value) => { const b = JSON.stringify(value, null, 2) + '\n'; await writeFile(join(dir, name), b); return { path: name, sha256: sha256(b) }; };
  receipt.artifacts.slopcheckReviewed = await write('slopcheck-reviewed.json', reviewed);
  receipt.artifacts.slopcheckFinal = await write('slopcheck-final.json', final);
  const rebind = async (list, key) => {
    for (const artifact of receipt.artifacts[list]) {
      const r = JSON.parse(await readFile(join(dir, artifact.path), 'utf8'));
      r.inputs.slopcheckSha256 = receipt.artifacts[key].sha256;
      Object.assign(artifact, await write(artifact.path, r));
    }
  };
  await rebind('reviews', 'slopcheckReviewed');
  await rebind('rechecks', 'slopcheckFinal');
  const editor = JSON.parse(await readFile(join(dir, receipt.artifacts.adjudication.path), 'utf8'));
  editor.slopcheck = [{ id: 'SC-1', action: 'kept', reason: 'Item 3 exception: corrects the misreading that an approved draft is an RFC.' }];
  editor.slopcheckFinal = dropDisposition ? [] : editor.slopcheck;
  Object.assign(receipt.artifacts.adjudication, await write(receipt.artifacts.adjudication.path, editor));
  await writeFile(join(dir, 'receipt.json'), JSON.stringify(receipt, null, 2));
  return JSON.parse(finalBytes);
}

test('runs after the cutoff must retain slopcheck reports', async () => {
  const root = await mkdtemp(join(tmpdir(), 'ietf-slopcheck-'));
  try {
    const dir = join(root, run);
    await cp(join('editorial/runs', run), dir, { recursive: true });
    const receipt = JSON.parse(await readFile(join(dir, 'receipt.json'), 'utf8'));
    receipt.generatedAt = '2026-12-23T09:00:00Z';
    await writeFile(join(dir, 'receipt.json'), JSON.stringify(receipt));
    const brief = JSON.parse(await readFile(join(dir, receipt.artifacts.finalCandidate.path), 'utf8'));
    await assert.rejects(verifyEditorialRun(brief, config.url, root), /Missing slopcheck reports/);
  } finally { await rm(root, { recursive: true, force: true }); }
});

test('bound slopcheck reports with an editor disposition for every finding pass', async () => {
  const root = await mkdtemp(join(tmpdir(), 'ietf-slopcheck-'));
  try { await verifyEditorialRun(await fixture(root), config.url, root); }
  finally { await rm(root, { recursive: true, force: true }); }
});

test('an undisposed slopcheck finding or a report on different prose fails', async () => {
  for (const [options, pattern] of [[{ dropDisposition: true }, /SC-1 has no editor disposition/], [{ staleProse: true }, /covered different prose/]]) {
    const root = await mkdtemp(join(tmpdir(), 'ietf-slopcheck-'));
    try { await assert.rejects(verifyEditorialRun(await fixture(root, options), config.url, root), pattern); }
    finally { await rm(root, { recursive: true, force: true }); }
  }
});
