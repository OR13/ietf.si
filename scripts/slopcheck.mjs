// Internal briefing tool. Not part of the Pages build or CI.
//   node scripts/slopcheck.mjs setup
//     Clone the pinned upstream commit into .tools/claudisms-skill beside the
//     main checkout (shared by every worktree) and build it
//     with cargo --locked. Requires git and a Rust toolchain.
//   node scripts/slopcheck.mjs run <candidate.json> <report.json>
//     Check the candidate's headline, deck, judgment and body and write a
//     retained report next to the run's other artifacts.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { SLOPCHECK, renderProse } from './lib/slopcheck.mjs';

const root = resolve(import.meta.dirname, '..');
// Share one build across worktrees: .tools/ beside the main checkout's .git.
const common = resolve(root, execFileSync('git', ['-C', root, 'rev-parse', '--git-common-dir'], { encoding: 'utf8' }).trim());
const checkout = join(common, '..', '.tools/claudisms-skill');
const binary = join(checkout, 'slopcheck/target/release/slopcheck');
const rules = join(checkout, SLOPCHECK.rulesPath);
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const git = (...args) => execFileSync('git', ['-C', checkout, ...args], { encoding: 'utf8' }).trim();

function verifyCheckout() {
  if (!existsSync(binary)) throw new Error('slopcheck is not built; run: node scripts/slopcheck.mjs setup');
  const head = git('rev-parse', 'HEAD');
  if (head !== SLOPCHECK.commit) throw new Error(`slopcheck checkout is at ${head}, expected ${SLOPCHECK.commit}`);
  if (git('status', '--porcelain', '--untracked-files=no')) throw new Error('slopcheck checkout has local modifications');
  const rulesSha = sha256(readFileSync(rules));
  if (rulesSha !== SLOPCHECK.rulesSha256) throw new Error(`slopcheck rules hash ${rulesSha} differs from the pin`);
}

function setup() {
  if (!existsSync(checkout)) {
    execFileSync('git', ['clone', '--quiet', SLOPCHECK.repository, checkout], { stdio: 'inherit' });
  }
  execFileSync('git', ['-C', checkout, 'fetch', '--quiet', 'origin', SLOPCHECK.commit], { stdio: 'inherit' });
  execFileSync('git', ['-C', checkout, 'checkout', '--quiet', '--detach', SLOPCHECK.commit], { stdio: 'inherit' });
  execFileSync('cargo', ['build', '--release', '--locked'], { cwd: join(checkout, 'slopcheck'), stdio: 'inherit' });
  verifyCheckout();
  console.log(`slopcheck ${SLOPCHECK.version} built at ${SLOPCHECK.commit}`);
}

function run(candidatePath, reportPath) {
  verifyCheckout();
  const candidateBytes = readFileSync(candidatePath);
  const candidate = JSON.parse(candidateBytes);
  const prose = renderProse(candidate);
  const scratch = mkdtempSync(join(tmpdir(), 'ietf-slopcheck-'));
  try {
    const input = join(scratch, 'briefing.md');
    writeFileSync(input, prose);
    // An empty config home keeps a personal slopcheck config out of the run.
    const result = spawnSync(binary, ['--no-stats', '--format', 'json', '--min-severity', SLOPCHECK.minSeverity, '--rules', rules, input], {
      encoding: 'utf8', env: { ...process.env, HOME: scratch, XDG_CONFIG_HOME: scratch },
    });
    if (![0, 1].includes(result.status)) throw new Error(`slopcheck failed (${result.status}): ${result.stderr}`);
    const parsed = JSON.parse(result.stdout);
    const findings = parsed.files.flatMap(file => file.findings).map((f, i) => ({ id: `SC-${i + 1}`, ...f }));
    const report = {
      tool: 'slopcheck', version: SLOPCHECK.version, repository: SLOPCHECK.repository, commit: SLOPCHECK.commit,
      rulesPath: SLOPCHECK.rulesPath, rulesSha256: SLOPCHECK.rulesSha256, binarySha256: sha256(readFileSync(binary)),
      minSeverity: SLOPCHECK.minSeverity, ranAt: new Date().toISOString().replace(/\.\d+Z$/, 'Z'),
      input: { candidate: candidatePath.split('/').pop(), candidateSha256: sha256(candidateBytes), proseSha256: sha256(prose), prose },
      exitCode: result.status, findings,
      note: 'Each finding marks a candidate for the copy critic and editor to judge against the Claude-isms item it matches; it is not an error by itself.',
    };
    writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n');
    console.log(`${findings.length} slopcheck finding(s) -> ${reportPath}`);
    for (const f of findings) console.log(`${f.id} ${f.severity} ${f.rule}: ${f.text}`);
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

const [command, ...args] = process.argv.slice(2);
if (command === 'setup') setup();
else if (command === 'run' && args.length === 2) run(...args);
else { console.error('usage: node scripts/slopcheck.mjs setup | run <candidate.json> <report.json>'); process.exit(2); }
