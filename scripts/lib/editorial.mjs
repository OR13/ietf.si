import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve, relative, isAbsolute } from 'node:path';
import { archivedResearchPrompt, briefingResearchPrompt, researchPrompt } from './briefings.mjs';
import { slopcheckRequired, verifySlopcheckReport, verifySlopcheckDispositions } from './slopcheck.mjs';

export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

// Structural integrity only: an accepted machine review is not factual proof.
export async function verifyEditorialRun(article, baseURL, root = 'editorial/runs') {
  if (!article.generationRunId) return;
  assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.generationRunId), 'Invalid editorial run ID');
  const directory = resolve(root, article.generationRunId);
  const receipt = JSON.parse(await readFile(resolve(directory, 'receipt.json'), 'utf8'));
  assert.equal(receipt.runId, article.generationRunId);
  assert.equal(receipt.origin, 'machine-authored');
  assert.equal(receipt.decision, 'accept', 'Editorial run is not accepted');
  const required = ['author', 'ietf-critic', 'policy-critic', 'copy-critic', 'editor'];
  const agents = new Set();
  for (const name of required) {
    const roles = receipt.roles.filter(r => r.role === name);
    assert.equal(roles.length, 1, `Missing or duplicate role: ${name}`);
    const role = roles[0];
    assert(role.agent && role.version && role.modelId && role.reasoningEffort && role.identityBasis, `Incomplete role provenance: ${name}`);
    assert(!agents.has(role.agent), 'Review roles require distinct agents');
    agents.add(role.agent);
    if (name === 'author') assert.equal(role.modelId, article.generationModelId, 'Writing model attribution differs from run');
  }
  async function checked(artifact) {
    assert(artifact && typeof artifact.path === 'string' && /^[a-f0-9]{64}$/.test(artifact.sha256), 'Invalid artifact');
    const target = resolve(directory, artifact.path);
    const rel = relative(directory, target);
    assert(rel && !rel.startsWith('..') && !isAbsolute(rel), 'Artifact escapes run directory');
    const bytes = await readFile(target);
    assert.equal(sha256(bytes), artifact.sha256, `Changed editorial artifact: ${artifact.path}`);
    return bytes;
  }
  for (const value of Object.values(receipt.artifacts)) {
    for (const artifact of Array.isArray(value) ? value : [value]) await checked(artifact);
  }
  for (const name of ['evidence', 'claimMap', 'reviewedCandidate', 'adjudication', 'finalCandidate', 'finalHandoff']) assert(receipt.artifacts[name], `Missing ${name}`);
  const author = receipt.roles.find(role => role.role === 'author');
  if (Number.parseInt(author.version, 10) >= 2) {
    assert(receipt.artifacts.reviewedHandoff, 'Missing the reader prompt supplied to the critics');
  }
  const recordedHandoff = receipt.handoffFormat === 'recorded-briefing-update';
  assert.equal(article.readerHandoff !== undefined, recordedHandoff, 'Reader handoff must use its matching receipt format');
  function handoffFor(candidate) {
    const url = new URL(`${candidate.urlMonth}/${candidate.slug}/`, baseURL).href;
    if (recordedHandoff) {
      const prompt = briefingResearchPrompt(candidate, url);
      assert(candidate.readerHandoff && prompt.split('\n').includes('Briefing URL: ' + url), 'Recorded handoff does not identify this article');
      return prompt + '\n';
    }
    const prompt = receipt.handoffFormat === 'briefing-update'
      ? researchPrompt(url)
      : archivedResearchPrompt(candidate, url);
    return prompt + '\n';
  }
  if (receipt.artifacts.reviewedHandoff) {
    const draft = JSON.parse(await checked(receipt.artifacts.reviewedCandidate));
    const handoff = (await checked(receipt.artifacts.reviewedHandoff)).toString('utf8');
    assert.equal(handoff, handoffFor(draft), 'Reviewed prompt differs from the reviewed article');
  }
  assert.equal(receipt.artifacts.reviews?.length, 3, 'Three original critic reports required');
  const criticRoles = new Set();
  for (const artifact of receipt.artifacts.reviews) {
    const report = JSON.parse((await checked(artifact)).toString('utf8'));
    assert(['ietf-critic', 'policy-critic', 'copy-critic'].includes(report.role), 'Invalid critic role');
    assert(!criticRoles.has(report.role), 'Duplicate critic report');
    criticRoles.add(report.role);
    assert.equal(report.inputs.candidateSha256, receipt.artifacts.reviewedCandidate.sha256, 'Critic reviewed a different candidate');
    assert.equal(report.inputs.evidenceSha256, receipt.artifacts.evidence.sha256, 'Critic reviewed different evidence');
    assert.equal(report.inputs.claimMapSha256, receipt.artifacts.claimMap.sha256, 'Critic reviewed a different claim map');
    if (receipt.artifacts.reviewedHandoff) {
      assert.equal(report.inputs.handoffSha256, receipt.artifacts.reviewedHandoff.sha256, 'Critic reviewed a different reader prompt');
    }
    assert.equal(report.agent, receipt.roles.find(role => role.role === report.role).agent);
    if (recordedHandoff) {
      assert.equal(report.disposition, 'accept');
      assert.equal(report.inputs.authoredOutputSha256, receipt.artifacts.authoredOutput.sha256);
      const raw = receipt.artifacts.rawReviews?.find(a => a.sha256 === report.rawResultSha256);
      const {disposition, findings, summary} = report;
      assert.deepEqual(JSON.parse(await checked(raw)), {disposition, findings, summary});
    }
  }
  const final = JSON.parse((await checked(receipt.artifacts.finalCandidate)).toString('utf8'));
  assert.deepEqual(article, final, 'Site article differs from accepted candidate');
  if (recordedHandoff) {
    const authored = JSON.parse(await checked(receipt.artifacts.authoredOutput));
    assert.equal(final.title, authored.headline);
    assert.equal(final.summary, authored.deck);
    assert.equal(final.body, authored.paragraph1 + '\n\n' + authored.paragraph2);
    assert.equal(final.analysis.judgment, authored.judgment);
    assert.deepEqual(JSON.parse(await checked(receipt.artifacts.claimMap)), authored.claims);
    assert.equal(receipt.publicationApproval?.scope, 'publish-exact-reviewed-briefing');
    assert.equal(receipt.publicationApproval.candidateSha256, receipt.artifacts.finalCandidate.sha256);
    assert.equal(receipt.publicationApproval.handoffSha256, receipt.artifacts.finalHandoff.sha256);
  }
  const retainedPrompt = (await checked(receipt.artifacts.finalHandoff)).toString('utf8');
  assert.equal(retainedPrompt, handoffFor(article), 'Reader handoff differs from accepted prompt');
  if (receipt.revisionType === 'substantive') {
    assert(Array.isArray(receipt.requiredRecheckRoles) && receipt.requiredRecheckRoles.length, 'Substantive revision requires affected critic roles');
    assert.equal(new Set(receipt.requiredRecheckRoles).size, receipt.requiredRecheckRoles.length);
    assert.equal(receipt.artifacts.rechecks?.length, receipt.requiredRecheckRoles.length, 'Missing focused rechecks');
    const rechecked = new Set();
    for (const artifact of receipt.artifacts.rechecks) {
      const report = JSON.parse((await checked(artifact)).toString('utf8'));
      assert(criticRoles.has(report.role) && receipt.requiredRecheckRoles.includes(report.role) && !rechecked.has(report.role), 'Invalid or duplicate recheck role');
      rechecked.add(report.role);
      assert.equal(report.disposition, 'accept', 'Recheck did not accept final revision');
      assert.equal(report.inputs.candidateSha256, receipt.artifacts.finalCandidate.sha256, 'Recheck covers a different revision');
      assert.equal(report.inputs.evidenceSha256, receipt.artifacts.finalEvidence.sha256);
      assert.equal(report.inputs.claimMapSha256, receipt.artifacts.finalClaimMap.sha256);
      assert.equal(report.inputs.handoffSha256, receipt.artifacts.finalHandoff.sha256, 'Recheck covers a different handoff');
      assert.equal(report.agent, receipt.roles.find(role => role.role === report.role).agent);
    if (recordedHandoff) {
      assert.equal(report.disposition, 'accept');
      assert.equal(report.inputs.authoredOutputSha256, receipt.artifacts.authoredOutput.sha256);
      const raw = receipt.artifacts.rawReviews?.find(a => a.sha256 === report.rawResultSha256);
      const {disposition, findings, summary} = report;
      assert.deepEqual(JSON.parse(await checked(raw)), {disposition, findings, summary});
    }
    }
  }
  const editor = JSON.parse((await checked(receipt.artifacts.adjudication)).toString('utf8'));
  if (slopcheckRequired(receipt) || receipt.artifacts.slopcheckReviewed) {
    // Mechanical Claude-isms check on the reviewed and the accepted prose. Its
    // findings are candidates; the editor must dispose of each one.
    const { slopcheckReviewed, slopcheckFinal } = receipt.artifacts;
    assert(slopcheckReviewed && slopcheckFinal, 'Missing slopcheck reports for the reviewed and final candidates');
    const reviewedCandidate = JSON.parse(await checked(receipt.artifacts.reviewedCandidate));
    const reviewedIds = verifySlopcheckReport(JSON.parse(await checked(slopcheckReviewed)), reviewedCandidate, receipt.artifacts.reviewedCandidate.sha256, 'reviewed');
    const finalIds = verifySlopcheckReport(JSON.parse(await checked(slopcheckFinal)), final, receipt.artifacts.finalCandidate.sha256, 'final');
    for (const artifact of receipt.artifacts.reviews) {
      const report = JSON.parse(await checked(artifact));
      assert.equal(report.inputs.slopcheckSha256, slopcheckReviewed.sha256, `${report.role} did not receive the slopcheck report`);
    }
    for (const artifact of receipt.artifacts.rechecks ?? []) {
      const report = JSON.parse(await checked(artifact));
      assert.equal(report.inputs.slopcheckSha256, slopcheckFinal.sha256, `${report.role} recheck did not receive the final slopcheck report`);
    }
    verifySlopcheckDispositions(editor.slopcheck, reviewedIds, 'reviewed');
    verifySlopcheckDispositions(editor.slopcheckFinal, finalIds, 'final');
  }
  assert.equal(editor.disposition, 'accept', 'Editor has not accepted the run');
  assert.equal(editor.agent, receipt.roles.find(role => role.role === 'editor').agent);
  assert.equal(editor.finalDecision.candidateSha256, receipt.artifacts.finalCandidate.sha256);
  assert.equal(editor.finalDecision.handoffSha256, receipt.artifacts.finalHandoff.sha256);
  if (recordedHandoff) {
    assert.equal(editor.authoredOutputSha256, receipt.artifacts.authoredOutput.sha256);
    assert.equal(editor.rawResultSha256, receipt.artifacts.editorOutput.sha256);
    const {disposition, findings, summary} = editor;
    assert.deepEqual(JSON.parse(await checked(receipt.artifacts.editorOutput)), {disposition, findings, summary});
  }
  const evidence = JSON.parse((await checked(receipt.artifacts.finalEvidence || receipt.artifacts.evidence)).toString('utf8'));
  assert(evidence.sources.length > 0 && evidence.sources.length <= 5, 'Editorial evidence exceeds source budget');
  for (const source of article.sources) assert(evidence.sources.some(s => s.url === source.url), 'Cited source missing from reviewed evidence');
  assert.equal(receipt.finalDecision.candidateSha256, receipt.artifacts.finalCandidate.sha256);
  assert.equal(receipt.finalDecision.handoffSha256, receipt.artifacts.finalHandoff.sha256);
  return receipt;
}
