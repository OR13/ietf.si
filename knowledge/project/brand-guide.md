---
type: Brand Guide
title: ietf.si brand system
description: An independent editorial identity inspired by si.gov, with accessible tokens and explicit institutional separation.
tags: [brand, design, editorial]
status: draft
generated: { by: "agent:codex", at: "2026-12-04T21:00:03Z" }
x-ietf-si-as-of: "2026-12-04"
sources:
  - id: si-reference
    resource: https://www.si.gov/
    title: si.gov homepage and delivered styles, inspected December 4, 2026
    x-ietf-si-retrieved: "2026-12-04"
  - id: business-brief
    resource: "User-provided Policy-to-Protocol business framing in the repository conversation on December 4, 2026"
    title: Product and brand requirements
---

# Identity

Use **ietf.si** as the publication name and **Standards & Intelligence** as its descriptor. The editorial promise is **Where policy meets protocol.** The descriptive line is **Independent analysis of Internet standards and U.S. AI policy.** These are proposed brand choices responding to the business brief.[^business-brief]

Do not expand the acronym IETF as Standards & Intelligence: IETF refers to the Internet Engineering Task Force. The `.si` brand association is a publication descriptor, not a statement of government or institutional affiliation.

# Reference and interpretation

The inspected si.gov page uses deep navy, pale surfaces, red accents, blue highlights, Instrument Serif display typography, and Instrument Sans supporting text. It combines large headings with spacious sections and interactive motion.[^si-reference]

Adapt the palette, typographic contrast, and editorial scale. Use original layouts and code, a plain text wordmark, and a distinct independent-publication masthead. Do not copy official wording, seals, logos, institutional claims, or interaction scripts. Source inspection succeeded; rendered browser inspection was unavailable in this session.

# Tokens

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#0B1652` | Primary text and masthead |
| Deep | `#070E3A` | Footer and dark section surfaces |
| Paper | `#F5F6FA` | Reading surface and inverse text |
| Mist | `#EEF1F8` | Secondary surface |
| Signal | `#FF3347` | Decorative rules and emphasis |
| Sky | `#8FB4FF` | Accent on dark backgrounds |
| Link | `#244CC1` | Links on light backgrounds |
| Muted | `#4B5678` | Secondary text on light backgrounds |
| On dark | `#C7D2EE` | Secondary text on dark backgrounds |

Use Ink/Paper, Paper/Ink, Link/Paper, Muted/Paper, and On-dark/Ink as the tested text pairs. Signal is not normal-size text on Paper. All new pairs require contrast testing. Never encode relationship, freshness, or document maturity with color alone.

The canonical implementation lives in repository file `brand/tokens.css`. `brand/guide.html` is a local specimen outside the public build. These are repository locations, not links outside the OKF bundle.

# Typography and layout

Use a local serif stack for display (Iowan Old Style, Palatino Linotype, Georgia), system sans for body and interface, and monospace only for document identifiers and dates. No remote font service is needed. Instrument fonts may be considered later with explicit licenses and self-hosted assets.

Set body text to at least 16 px with a line height near 1.6 and a reading measure around 66 characters. Scale headings fluidly, keep labels readable, and use 20 px minimum mobile gutters. Limit the main container to about 76 rem. Use clear horizontal rules and generous section spacing; avoid ornamental dashboard cards where an editorial row or table is clearer.

# Components

- Masthead: wordmark, independent-analysis label, restrained navigation.
- Brief: dated source change, technical explanation, Why Washington cares, limits, and primary sources.
- Crosswalk: policy instrument/version, provision, technical document/version, relationship, mechanism, gap, and as-of date.
- Evidence badges: Explicit reference, Inferred, Speculative; separate badges for document maturity and freshness.
- Share card: 1200 × 630 PNG, 64 px safe area, concise truthful headline, wordmark, resource type, and Independent analysis.
- Footer/About/newsletter: independence notice plus methodology and correction links when implemented.

# Voice and editorial behavior

Write in plain English. Name the actor, mechanism, and limitation. Use “the draft proposes,” “the memorandum applies to,” and “our analysis infers.” Do not claim urgency, market demand, performance, consensus, endorsement, or legal compliance without evidence. Define acronyms on first use.

A digest's difference summary must come from compared versions. A no-change period is a legitimate outcome. Reader-facing prose must explain freshness and uncertainty without exposing irrelevant build internals.

# Accessibility and interaction

Reading and citations work without JavaScript. Search is a progressive enhancement over a static index. Provide keyboard-visible focus, meaningful link labels, accessible tables, sufficient contrast, reduced-motion behavior, and a working 320 px layout. Avoid custom cursors, forced animations, moving text, and scroll hijacking.

# Independence notice

> ietf.si is an independent publication providing policy and technical analysis. It is not affiliated with, endorsed by, or sponsored by the Internet Engineering Task Force (IETF), the Internet Society (ISOC), IETF Administration LLC, the IETF IPMC, or any government agency.

This is a disclosure, not legal clearance. Follow the [rights and independence research](rights-and-independence.md). Use WebSite, WebPage, or appropriate publication types in JSON-LD; never label this project GovernmentOrganization.

# Launch boundary

The public page and share image continue to say only `coming soon...`. The brand specimen is a local working artifact. A full content launch, public About page, newsletter delivery, and new social cards remain separate implementation steps.

[^si-reference]: Retrieved HTML and embedded CSS, including color variables and font declarations; no source code or official assets copied into the project.
[^business-brief]: User request to build a brand guide resembling si.gov and develop the Policy-to-Protocol framing.
