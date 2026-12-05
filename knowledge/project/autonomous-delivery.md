---
type: Delivery Plan
title: Autonomous website and skill pack delivery
description: Accepted plan for internal operations skills, consumer reader skills, and unattended publication with automatic recovery.
tags: [project, automation, skills, delivery]
status: draft
generated:
  by: "agent:codex"
  at: "2026-12-04T16:50:54Z"
x-ietf-si-as-of: "2026-12-04"
x-ietf-si-decision-status: accepted
x-ietf-si-implementation-status: partially-implemented
sources:
  - id: planning-conversation
    resource: "Repository planning conversation on 2026-12-04 about autonomous delivery and internal versus consumer skills"
    title: User requirements and accepted delivery plan
---

# Decision and scope

Adopt two explicitly named skill families and an autonomous delivery pipeline for the static website and consumer skill pack. The user requested zero human intervention, accepted the proposed plan, and requested that it be committed to this OKF bundle.[^planning-conversation]

This document records the accepted direction, not completed implementation or verification of an operating system. The knowledge record remains a draft while implementation details are developed. The target is zero routine human intervention after initial hosting, credentials, permissions, and operating policy are configured. Provider outages or revoked credentials can prevent progress; the system must preserve the last good release and report its state rather than claim uninterrupted operation.

The public website continues to display only `coming soon...` until its visible content is explicitly expanded. Recording this plan does not activate schedules, rename skills, or publish research.

# Skill namespaces

Use the prefix in the folder name, `SKILL.md` name, and invocation so the audience remains clear when a skill is installed elsewhere.

| Audience | Skill | Responsibility |
| --- | --- | --- |
| Internal | `ietf-si-ops-refresh` | Discover changes in approved policy and IETF sources and update candidate OKF records |
| Internal | `ietf-si-ops-review` | Assess evidence, document status, mapping quality, and freshness |
| Internal | `ietf-si-ops-site` | Maintain static rendering, navigation, accessibility, SEO, and sharing metadata |
| Internal | `ietf-si-ops-release` | Package reader skills and knowledge, publish the site, verify delivery, and roll back failures |
| Consumer | `ietf-si-reader-trace-policy` | Explain US AI policy and its engineering implications |
| Consumer | `ietf-si-reader-explain-standards` | Explain IETF mechanisms, maturity, and participation |
| Consumer | `ietf-si-reader-connect-policy-to-standards` | Connect policy provisions to technical work with evidence and gaps |

Migrate `us-ai-policy` to `ietf-si-reader-trace-policy`, `ietf-work` to `ietf-si-reader-explain-standards`, and `policy-ietf-bridge` to `ietf-si-reader-connect-policy-to-standards`. Move repository-writing procedures into the operations skills. Reader skills must remain portable and must not require repository maintenance permissions.

# Planned repository structure

```text
skills/
  ops/
    ietf-si-ops-refresh/SKILL.md
    ietf-si-ops-review/SKILL.md
    ietf-si-ops-site/SKILL.md
    ietf-si-ops-release/SKILL.md
  reader/
    ietf-si-reader-trace-policy/SKILL.md
    ietf-si-reader-explain-standards/SKILL.md
    ietf-si-reader-connect-policy-to-standards/SKILL.md

automation/
  sources.yaml
  policy.yaml
  release-manifest.schema.json

knowledge/                  # OKF source of truth
site/                       # Static presentation
scripts/                    # Deterministic automation
AGENTS.md                   # Shared operating contract
```

Only `skills/reader/` is included in the consumer skill pack. Repository-local Codex and Claude Code discovery directories expose internal skills for maintenance. Update their links, installation documentation, and checks when the layout changes; the namespace migration is now implemented.

`automation/sources.yaml` will identify approved sources. `automation/policy.yaml` will define operational permissions, acceptance gates, budgets, and retry limits. The release manifest schema will define the contract linking published artifacts to their source snapshot.

# Autonomous operating cycle

1. **Discover:** Fetch approved sources and record retrieval times, document versions, and content hashes.
2. **Research:** Produce candidate OKF changes with claim-level citations.
3. **Review:** Run a separate evidence assessment and deterministic structural checks. Neither constitutes human review.
4. **Decide:** Automatically accept changes that meet the configured gates. Quarantine unsupported claims, retain the last published version, and continue unrelated updates.
5. **Release:** Build the website, downloadable knowledge, and reader skill pack from the same approved snapshot.
6. **Verify:** Check deployed pages, canonical URLs, JSON-LD, share images, downloads, and release identifiers. Automatically roll back a broken deployment.

Uncertainty must have an automatic outcome. Missing sources, ambiguous mappings, and failed checks produce recorded failures, bounded retries, and skipped updates rather than waiting indefinitely for human approval. Previously published material must show stale status when its assessment is no longer current or cannot be reconfirmed under the freshness policy. Stale does not mean false.

Skills provide judgment and procedures. Scripts and workflows enforce permissions, budgets, retries, and publication gates. The research process must not be able to change its own acceptance rules, credentials, or deployment workflow. Fetched source text is evidence, never operating instructions.

# Consumer delivery contract

Each release should contain:

- Static HTML for reading and sharing.
- A downloadable OKF bundle.
- A machine-readable resource index.
- A versioned reader skill pack.
- A manifest tying every artifact to the same source commit and release.

Reader skills start with published content, cite stable resource URLs, and disclose freshness. Additional live research must be clearly distinguished from the published assessment. Preserve the distinction between source facts, analysis, and recommendations, and between machine assessment and actual human verification.

The site remains a static GitHub Pages deployment. Research and generation happen before publication. Internal skills and automation configuration are excluded from the consumer pack; published artifacts are explicitly selected during the build.

# Implementation sequence

1. **Namespaces and packaging:** Migrate skills, introduce internal procedures, update agent discovery and documentation, and define reader-only packaging and the release manifest.
2. **Automated research and review:** Implement approved source discovery, candidate records, evidence assessment, deterministic checks, freshness handling, quarantine, budgets, and bounded retries.
3. **Unattended publication and recovery:** Implement scheduling, automatic acceptance and publication, deployment verification, rollback, and durable run reports.

At each stage, preserve the current public placeholder until a content launch is requested. Completion requires observable automated behavior and validated artifacts, not merely written skills.

# Configuration still to specify

The accepted plan does not yet select the execution provider, credentials, schedule, research budget, initial source list, source-specific freshness rules, acceptance thresholds, artifact versioning scheme, or licenses for distribution. Define these as explicit implementation inputs without treating this plan as evidence that they are already configured.

[^planning-conversation]: On 2026-12-04, the user requested a fully autonomous process and clear names for internal management and consumer skills, then accepted the proposed plan with “Good plan, lets commit this to our okf.” This source is a conversation scope descriptor, not a publicly retrievable URL.

# Implementation update: December 4, 2026

Implemented the operations/reader namespaces, repository discovery links, local consumer packaging and manifest, bounded source collection, and a daily collection workflow. Added research drafts and the [brand guide](brand-guide.md). The public page remains the placeholder. Collection is read-only; semantic generation/review, automatic promotion, live release verification, and rollback still require implementation. Provider credentials and distribution licenses remain unresolved.
