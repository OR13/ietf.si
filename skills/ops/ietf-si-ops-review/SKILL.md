---
name: ietf-si-ops-review
description: Review candidate ietf.si OKF changes against primary evidence and publication acceptance rules.
---

# ietf-si-ops-review

Read AGENTS.md, docs/knowledge.md, and automation/policy.yaml. Review candidate text independently of the author's conclusions. Retrieve the exact cited versions and test every material claim, date, status, and policy-to-mechanism connection. Structural validation does not prove factual correctness.

Require an as-of date, source locators, publication status, and explicit/inferred/speculative mapping classification. A policy mention of a protocol is not a procurement mandate. Distinguish voluntary frameworks, agency guidance, enforceable requirements, and applicability to national security systems. Treat WG charters, adopted drafts, RFCs, implementation evidence, and meeting consensus as separate facts.

Write a machine-authored decision with reasons, source identifiers, and content hashes. Reject or quarantine candidates lacking evidence, showing scope mismatch, or presenting conjecture as a requirement. Verify that the review binds to exactly the candidate bytes being accepted. Apply automatic policy outcomes instead of requesting routine human review. Never label this process human-reviewed.

Use `npm test` for structural checks. The current collector does not implement semantic acceptance or promotion; do not claim it does. Publication requires the configured publisher boundary and a matching accepted review record.

For accelerated PQC migration candidates, use the [source-role guide](../ietf-si-ops-refresh/references/us-pqc-sources.md). Check the operative authority behind each announcement, prior versus new deadlines, and separate federal civilian, NSS and private-sector applicability. Preserve qualifications about current cryptographic threats. Require evidence for claims that a notice mandates a protocol or that a product category establishes validation. Federal Register search results, agency press releases and mirrored statements are not independent confirmations of the same claim.

For individual briefs, check the editorial word/source limits in automation/policy.yaml against both the evidence packet and citations. Require a current development or an explicit historical meeting frame; reject stale material presented as new. Verify why any older source is still operative and essential. Narrow or split unsupported scope instead of expanding the source packet or hiding counterevidence. These are review instructions; the collector does not enforce semantic relevance.

For public article tags, use only registered IETF working groups, IRTF research groups or U.S. government entities from `automation/tags.json`. Follow `docs/tags.md`: verify new entities before registering them, tag only materially relevant bodies, and reject free-form topic/use-case tags. Keep entity landing pages out of the brief context unless needed as evidence.

Read `docs/editorial.md` for content generation and review. Address expert cross-disciplinary readers in plain English. Each brief must make one supported analytical point answering what changed, how it works, what follows and what limits the conclusion. Check causal reasoning, scope and counterevidence; do not manufacture balance or imply human review. Apply the existing word/source limits.
