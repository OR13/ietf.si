import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

// slopcheck is the mechanical Claude-isms checker from the same upstream
// commit as skills/ops/ietf-si-ops-briefing/references/claudisms/. It flags
// candidates for the copy critic and editor; it never rewrites copy.
export const SLOPCHECK = Object.freeze({
  repository: 'https://github.com/apchat-agent/claudisms-skill.git',
  commit: '5187b68dffe5e4ece1c7be1107c79ad7dd12df86',
  version: '1.0.0',
  // slopcheck/rules/rules.toml at that commit. It already contains the POS
  // rules, so it is passed explicitly with --rules and rules-pos.toml is not
  // loaded (loading both fails on a duplicate rule id at this commit).
  rulesPath: 'slopcheck/rules/rules.toml',
  rulesSha256: '17a107a5ecd8c507f9827eee1385bd3dd3a602c2f57351929892bd1778a643cf',
  minSeverity: 'info',
});

// Runs generated on or after this time must retain slopcheck reports.
export const SLOPCHECK_REQUIRED_FROM = '2026-12-23T00:00:00Z';

const sha256 = text => createHash('sha256').update(text).digest('hex');

// The published-facing prose in reading order: headline, deck, judgment, body.
export function renderProse(candidate) {
  return `# ${candidate.title}\n\n${candidate.summary}\n\n${candidate.analysis.judgment}\n\n${candidate.body.trim()}\n`;
}

export function slopcheckRequired(receipt) {
  return Date.parse(receipt.generatedAt) >= Date.parse(SLOPCHECK_REQUIRED_FROM);
}

// Structural check of one retained report against the candidate it covers.
export function verifySlopcheckReport(report, candidate, candidateSha256, label) {
  assert.equal(report.tool, 'slopcheck', `${label}: not a slopcheck report`);
  assert.equal(report.commit, SLOPCHECK.commit, `${label}: slopcheck commit differs from the pin`);
  assert.equal(report.rulesSha256, SLOPCHECK.rulesSha256, `${label}: slopcheck rules differ from the pin`);
  assert.equal(report.minSeverity, SLOPCHECK.minSeverity, `${label}: slopcheck must report every severity`);
  assert.equal(report.input?.candidateSha256, candidateSha256, `${label}: slopcheck covered a different candidate`);
  const prose = renderProse(candidate);
  assert.equal(report.input.prose, prose, `${label}: slopcheck covered different prose`);
  assert.equal(report.input.proseSha256, sha256(prose), `${label}: slopcheck prose hash mismatch`);
  assert([0, 1].includes(report.exitCode), `${label}: slopcheck did not complete`);
  assert(Array.isArray(report.findings), `${label}: missing slopcheck findings`);
  assert.equal(report.exitCode === 1, report.findings.length > 0, `${label}: exit code disagrees with findings`);
  const ids = new Set();
  for (const f of report.findings) {
    assert(/^SC-\d+$/.test(f.id) && !ids.has(f.id), `${label}: invalid or repeated slopcheck finding id`);
    ids.add(f.id);
    assert(f.rule && f.severity && Number.isInteger(f.line), `${label}: incomplete slopcheck finding ${f.id}`);
  }
  return ids;
}

// Every finding needs an editor disposition with a reason.
export function verifySlopcheckDispositions(dispositions, ids, label) {
  assert(Array.isArray(dispositions), `${label}: missing editor dispositions of slopcheck findings`);
  const seen = new Set();
  for (const d of dispositions) {
    assert(ids.has(d.id) && !seen.has(d.id), `${label}: disposition for unknown or repeated slopcheck finding ${d.id}`);
    assert(['revised', 'kept'].includes(d.action) && typeof d.reason === 'string' && d.reason.trim(), `${label}: slopcheck disposition ${d.id} needs action revised|kept and a reason`);
    seen.add(d.id);
  }
  for (const id of ids) assert(seen.has(id), `${label}: slopcheck finding ${id} has no editor disposition`);
}
