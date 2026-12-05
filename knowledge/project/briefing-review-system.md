---
type: Editorial Standard
title: Source-led briefings and independent agent review
description: A maintained author, three specialist critics and final editor produce traceable machine-reviewed briefings.
status: draft
generated: { by: "agent:codex", at: "2026-12-05" }
sources:
  - id: rfc10024
    resource: https://www.rfc-editor.org/rfc/rfc10024.html
    title: RFC 10024, August 2026, section 5
    x-ietf-si-retrieved: "2026-12-05"
  - id: cmvp
    resource: https://csrc.nist.gov/csrc/media/Projects/cryptographic-module-validation-program/documents/fips%20140-3/FIPS%20140-3%20IG.pdf
    title: FIPS 140-3 Implementation Guidance, December 3, 2026 compilation, section D.S
    x-ietf-si-retrieved: "2026-12-05"
---

# Editorial roles

The author receives a neutral question and selected primary records in a fresh context. Prior copy, headlines, slugs and suggested conclusions remain outside that input. Three distinct critics inspect a frozen draft independently: IETF process and mechanisms; neutral US policy, security and standards; and intelligence-briefing, newsroom and executive copy. A separate editor decides each issue from evidence. Disagreement is retained and resolved, not averaged.

Each role has a versioned instruction file and calibration cases in the internal briefing skill. The run archive retains the instructions actually used, original draft, separate reports, revisions, rechecks, final judgment and content hashes. New substantive claims require the affected critics to inspect the revision. Review is machine-authored and is not a claim of human verification or independent corroboration among sources.

An impact claim belongs to all three reviews. The IETF critic tests whether the specification and its maturity permit the claimed effect. The policy critic checks that the instrument reaches the named actors. The copy critic tests what someone interested in both subjects can infer from the opening and which source supports it. Engineers and public officials can be subjects of the reporting. Readers may come to the issue from any background. The editor decides whether those checks support a single assessment of the stakes. See the [analytic standards](intelligence-briefing-standards.md) for the practices behind this choice.

# Lessons from the first run

A prewriting agent found inherited framing in a research packet. The coordinator removed that framing and commissioned a new author. The procedure now requires inspection of the actual author-facing fields before dispatch.

The policy critic then found a conflict between an RFC's informal regulatory discussion and the validation program's own guidance. The RFC explicitly identifies section 5 as informal.[^rfc10024] The current CMVP section D.S provides the program's criteria for hybrid services.[^cmvp] An attributed secondary account cannot establish current validation requirements; the responsible issuer's guidance must be checked. This finding prevented acceptance of the original draft.

# Provenance and limits

This run selected `gpt-6.2-astra` with `ultra` reasoning for the writing and reviewing agents. The orchestration configuration establishes that selection. No immutable model snapshot was exposed. Role identity, model alias, reasoning setting and snapshot availability are separate fields.

Repository checks bind the retained final article and copied prompt to the accepted run, detect changed artifacts, and require distinct reviewing agents. They do not determine factual truth. Scheduled source collection remains collect-only; this workflow does not activate unattended publishing.

[^rfc10024]: Section 5, regulatory context. Exact retrieved bytes and checks are identified in the editorial run.
[^cmvp]: December 3 compilation, D.S revised November 20, 2026; printed pp. 227–230. The issuer's PDF URL is mutable; the run retains retrieval metadata and a SHA-256 fingerprint.
