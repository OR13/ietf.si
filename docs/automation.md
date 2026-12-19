# Autonomous delivery: current implementation

The accepted direction is in `knowledge/project/autonomous-delivery.md`. The operating policy is `automation/policy.yaml`. It deliberately reports the current capabilities rather than implying a full unattended publishing system already exists.

| Stage | Current behavior |
| --- | --- |
| Skill separation | Four operations skills and three reader skills, discoverable by Codex and Claude Code |
| Source collection | Working bounded HTTPS collector, hashes, last-good observation, change/failure report |
| Scheduling | Daily GitHub Actions workflow at 08:23 UTC, active once this workflow is pushed to the default branch |
| Research corpus | Source-linked initial research drafts checked December 4, 2026; no fabricated human verification |
| Semantic generation/review | Skills specify the procedure; model runtime and execution adapter are not configured |
| Automatic promotion | Disabled; collection does not accept or publish claims |
| Release packaging | Local website ZIP, reader skill ZIP, OKF ZIP, JSON resource index, and checksum manifest |
| Website | Existing Pages workflow; content home page authorized; automatic research promotion remains disabled |
| Live verification/rollback | Not implemented; do not claim recovery automation is active |
| Email/social distribution | Not configured or authorized for sending |

## Run collection

```sh
npm ci
npm run refresh
```

The allowlist is `automation/sources.yaml`. Each URL has an allowed redirect-host list and an expected representation. Redirects outside the allowlist, excessive payloads, malformed JSON, and unexpected response types fail closed. Fetch attempts, timeouts, response sizes, source count, and overall run time are bounded by policy. The collector fetches sequentially; it does not execute downloaded content.

`.state/index.json` retains the last successfully fetched hash and timestamp. A failure sets `confirmed: false` and preserves that prior evidence. `.state/report.json` records each outcome, including incomplete collection coverage. `.state/raw/` holds local temporary source bytes and is ignored by Git. A `changed` hash is a research lead, not proof of a semantic change. HTML navigation, generated dates, or a bot-challenge page can change independently of the underlying instrument; model review must inspect the source rather than trust a hash.

Datatracker queries request up to 100 documents changed within a rolling 14-day window per tracked group, ordered by descending document ID (the API does not support ordering by modification time). They are bounded discovery windows, not full historical inventories. A nonempty API next-page field is reported as `partial-collection`; deeper research must explicitly retrieve further pages within a separately defined budget. Federal Register queries are discovery aids; fetch the operative document and confirm legal status before relying on a result.

The workflow caches only observation metadata and uploads only the report, not raw third-party document bodies. Cache eviction can produce a fresh baseline. It has read-only repository permissions and cannot merge, publish research, or alter operating policy. Partial source failure yields a completed report with unconfirmed entries; it does not renew knowledge freshness.

## Prepare a local release preview

```sh
npm test
npm run release:prepare
```

The ignored `release/` directory contains:

- `website.zip`: the static home build.
- `reader-skills.zip`: only the three portable reader skill folders and a notice.
- `knowledge.zip`: policy, IETF, and mapping records with a self-contained OKF root index.
- `resources.json`: local resource paths, status, freshness, relationships, and sources.
- `manifest.json`: release ID, source commit, dirty-tree flag, license status, artifact sizes, and SHA-256 hashes.
- `knowledge/`: the same unpacked bundle, so relative paths in the local index resolve.

Internal project plans, operations skills, raw sources, credentials, and automation policy are excluded from the consumer artifacts. Archives contain real files, never symlinks. The manifest is validated against `automation/release-manifest.schema.json`.

Every package is currently a **preview**, including when the working tree is clean. Research drafts have not passed an independent acceptance pipeline, and licenses have not been selected. Packaging does not publish a release or grant a reuse license. The source commit and dirty flag are both necessary: a dirty preview includes working-tree changes beyond the named commit. Artifact hashes identify the actual bytes.

## Remaining activation inputs

Choose the model provider, model, API credentials, maximum spend, and research/review execution adapter. Store provider credentials as GitHub repository secrets, never source files. Keep research execution separate from the future publisher's write permissions. Select code/skill and original-knowledge licenses before release distribution.

Then implement hash-bound independent review, deterministic promotion gates, a publication path, live verification, and a tested rollback mechanism. A routine uncertain item must quarantine or skip automatically. The system should not wait indefinitely for approval, fabricate a positive review, or change its own acceptance criteria to make a run pass.

The first automated collection run needs no model credentials. It will not incur model API charges. GitHub Actions still uses the account's configured runner allowance and policy. No claim is made that GitHub's scheduled runner provides an exact-time or uninterrupted service guarantee.

## Post-quantum policy context

The source inventory includes a dedicated Federal Register PQC search, GovInfo’s published executive order, NIST research and publication pages, NSA migration guidance, the joint ONCD/NSA/CISA statement, CISA product categories and GSA acquisition context, alongside OMB and TLS/JOSE feeds. The refresh skill’s [source guide](../skills/ops/ietf-si-ops-refresh/references/us-pqc-sources.md) distinguishes authority, affected systems and recent announcements. Search results are bounded discovery; the runtime still collects only and does not parse, review or publish policy conclusions.

## Ollama publishing rehearsal (local only)

Run from an isolated worktree:

```sh
python3 scripts/rehearse-ollama.py .state/robots-exclusion-rehearsal
npm ci
npm test
npm run release:prepare
```

Use the current Ollama GLM and Kimi cloud models and a separately installed
`qwen4:latest` on the local Ollama server. The rehearsal sends only a fixed
public RFC evidence packet to the configured cloud endpoint; it never sends
repository contents, secrets, or unreleased research. It checks the included
Ollama balance, bounds the request count, and does not retry with a different
model. Record the local tag digest separately when evaluating the result;
a cloud model name is not an immutable snapshot.

The rehearsal drafts three briefs on one source packet and rotates the
reviewer model. Every reviewer also receives a deliberately false control and a subtler overstatement.
Invalid drafts, failed matching-model calls, and missed controls quarantine.
A passing result is only eligible for preview. The ignored run directory
contains the source packet, exact candidates, their reviews and SHA-256
digests. Reported balances may lag and are not a measured charge.

The standard release command packages the checked-out site separately from
those candidates. No unpublished article is copied into the existing Pages
workflow. This test is not the full three-critic editorial process. Keep
scheduled collection and live promotion settings unchanged. Before
activating a publisher, bind full independent review and the owner's
approval to the exact artifact hash, keep publish credentials out of the
model runner, and test live verification and rollback independently.
