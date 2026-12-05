---
type: Product Strategy
title: Policy-to-Protocol intelligence hub
description: Audience hypotheses, editorial products, evidence standards, and a static-first delivery plan.
tags: [product, strategy, editorial]
status: draft
generated: { by: "agent:codex", at: "2026-12-04T21:00:03Z" }
x-ietf-si-as-of: "2026-12-04"
sources:
  - id: business-brief
    resource: "User-provided Policy-to-Protocol business framing in the repository conversation on December 4, 2026"
    title: Product audience and format hypotheses
  - id: meetings
    resource: https://www.ietf.org/meeting/upcoming/
    title: IETF upcoming meetings
    x-ietf-si-retrieved: "2026-12-04"
---

# Positioning and audiences

Editorial positioning: **Independent analysis of Internet standards and AI policy. Understand what changed, how it works, and what it means for decisions.** Write for expert readers making consequential decisions across disciplines, including PhD/postdoctoral researchers, Internet architects, senior policymakers, executives and boards. This is a target readership, not a claim about measured audience credentials. Use plain English with rigorous mechanisms, assumptions and evidence. See [editorial positioning](editorial-positioning.md).

Position ietf.si as an independent project using AI to help Internet architects and policymakers understand each other. Use Super Intelligent as the visible name and Internet Standards as the hero label. Lead with shared understanding; support it with source-based comparisons of IETF work and U.S. AI policy. See the [positioning research](brand-positioning.md). The business brief proposes Hill staff, agency advisors, CISO offices, contractors, and network engineers as audiences.[^business-brief] Their willingness to subscribe, pay, or rely on the product is a hypothesis, not an established market fact.

Test whether a reader can identify the relevant provision, mechanism, maturity, applicability, and unresolved gap from one brief. Future measures can include repeat readership, source-link use, useful corrections, and reader interviews. No audience statistics or testimonials are currently available.

# Editorial products

| Product | Reader task | Required evidence | Initial delivery |
| --- | --- | --- | --- |
| Policy-to-Protocol digest | Understand material changes over 14 days | Compared revisions, exact dates, status changes, primary citations | Static issue pages and feed; email service later |
| Crosswalk | Find a connection between a policy question and technical capability | Versioned instruments and documents; explicit/inferred/speculative relationship; gaps | Static HTML and JSON index with client-side filtering |
| Meeting Hill briefs | Prepare for and interpret IETF discussions | Actual agendas, materials, minutes, and corroborated decisions | Pre-meeting watch guide and post-meeting readout |
| Reader skills | Ask questions against the published corpus | Dated records, stable links, release manifest, primary sources | Portable Codex/Claude Code skill folders |

IETF holds three main meetings annually and additional interims. Drive briefs from the actual calendar rather than assuming fixed dates or that all relevant work waits for a main meeting.[^meetings]

# Initial research lanes

- [NIST agent identity](../policy/nist-agent-identity.md), [WIMSE](../ietf/wimse.md), [OAuth](../ietf/oauth-token-exchange.md), and [SCITT](../ietf/scitt.md): the [explicit-reference crosswalk](../mappings/nist-agent-standards.md) has a concrete primary-source basis.
- [AI procurement](../policy/omb-ai-acquisition.md): investigate interoperability and switching requirements without assuming an IETF mandate.
- [Software assurance](../policy/omb-software-assurance.md): newer OMB guidance changes the framing; the [SCITT relationship](../mappings/assurance-transparency.md) is an inference.
- [PQC migration](../policy/omb-pqc-migration.md): distinguish civilian-system scope and phases; [hybrid TLS](../mappings/pqc-tls.md) is a mechanism to evaluate.
- [AIPREF](../ietf/aipref.md): preference signaling and its limits, not a claim of technical enforcement.
- [AI networking](../ietf/ai-networking-watch.md): maintain an exploratory watchlist until a provision-specific mapping is supported.
- [AI RMF](../policy/nist-ai-rmf.md): track revision and profile work without converting voluntary guidance into a mandate.

# Static-first architecture

Retain GitHub Pages and the small build pipeline. No Ghost, Beehiiv, Astro, or Next.js migration is necessary for this phase. Pre-render briefs and resource pages; generate an index and feed from the same OKF records. Add filtering as progressive enhancement. Website, knowledge download, and reader skill pack share a source snapshot and release manifest.

The [autonomous-delivery plan](autonomous-delivery.md) governs execution. This phase implements separate skill families, bounded source collection, local package preparation, and a local [brand guide](brand-guide.md). Semantic generation/review, automatic promotion, live release verification, and rollback are not yet operating.

# Brief contract

Every issue states its date window. Each item records what changed, the previous/new versions, the mechanism, Why Washington cares, limitations, and sources. No substantive change is a valid result. A meeting presentation is not consensus; a draft revision does not prove adoption; an agency discussion is not a procurement mandate.

Autonomous operation replaces the business brief's proposed manual editorial step with independent machine assessment and deterministic gates. Uncertain items are quarantined rather than silently accepted. Label machine-generated assessments honestly; never invent human review.

# Distribution and open decisions

The public page remains the placeholder during setup. Email delivery requires a provider, subscriber-consent handling, and authorized sending. Social posting, tagging chairs, and outreach are not activated by this plan. Newsletter content can be prepared without sending it.

Before enabling model-based research, select the provider, model, credentials, and spend limits. Before distributing reusable releases, select licenses for original code/skills and knowledge. These are unresolved configuration inputs, not reasons to block source collection or local design work.

[^business-brief]: User-supplied concept, target audiences, newsletter, matrix, meeting briefs, and distribution proposals. Market-demand claims remain unverified.
[^meetings]: Main-meeting cadence, current future schedule, and interim-meeting links; checked December 4, 2026.
