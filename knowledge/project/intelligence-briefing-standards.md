---
type: Editorial Standard
title: Intelligence analytic standards and briefing design
description: Public intelligence-community guidance informing independent, source-linked policy and protocol briefings.
status: draft
generated: { by: "agent:codex", at: "2026-12-05" }
x-ietf-si-as-of: "2026-12-05"
x-ietf-si-scope: independent-publication-adaptation
sources:
  - id: icd-203
    resource: https://archive.dni.gov/files/documents/ICD/ICD-203.pdf
    title: "ICD 203 — Analytic Standards, January 2, 2015, with technical amendments in the retrieved edition"
    x-ietf-si-retrieved: "2026-12-05"
  - id: icd-206
    resource: https://archive.dni.gov/files/documents/ICD/ICD-206.pdf
    title: "ICD 206 — Sourcing Requirements for Disseminated Analytic Products, with technical amendments in the retrieved edition"
    x-ietf-si-retrieved: "2026-12-05"
  - id: ics-206-01
    resource: https://archive.dni.gov/files/documents/ICD/ICS-206-01.pdf
    title: "ICS 206-01 — Citation and Reference for Publicly Available Information, Commercially Available Information, and Open Source Intelligence"
    x-ietf-si-retrieved: "2026-12-05"
  - id: ata-2026
    resource: https://archive.dni.gov/files/ODNI/documents/assessments/ATA-2026-Unclassified-Report.pdf
    title: "Annual Threat Assessment of the U.S. Intelligence Community, March 2026"
    x-ietf-si-retrieved: "2026-12-05"
  - id: rfc10024
    resource: https://www.rfc-editor.org/rfc/rfc10024.html
    title: "RFC 10024, August 2026, Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3"
    x-ietf-si-retrieved: "2026-12-05"
  - id: cmvp-ig
    resource: https://csrc.nist.gov/csrc/media/Projects/cryptographic-module-validation-program/documents/fips%20140-3/FIPS%20140-3%20IG.pdf
    title: "Implementation Guidance for FIPS 140-3 and the Cryptographic Module Validation Program, December 3, 2026 edition"
    x-ietf-si-retrieved: "2026-12-05"
---

# What the sources establish

ICD 203 calls for an analytic message up front, clear distinctions among information, assumptions and judgments, attention to alternatives, and explanations of uncertainty and the indicators that could change a judgment. It treats confidence in the evidence separately from the likelihood of an event.[^icd-203]

ICD 206 encourages a source summary explaining the source base's strengths, weaknesses and contribution to the principal judgments. It is more than a bibliography.[^icd-206] ICS 206-01 addresses discoverable citations, stable source locations and retention for public and commercial information and open-source intelligence.[^ics-206-01]

The public March 2026 Annual Threat Assessment explicitly identifies its information cutoff. We use this as an example of date transparency, not as a source of claims about AI standards or as a required template.[^ata-2026]

# Our adaptation

ICD 203 addresses analysts working within its stated Intelligence Community scope. Sections D.6.e(3), (5) and (6) distinguish an analyst's conclusions from the evidence and assumptions behind them, ask what those conclusions mean to the reader, and place the principal analytic message up front.[^icd-203] Our independent publication uses those principles to edit its work. We choose our own formats and labels.

Shared understanding is the [publication’s purpose](brand-positioning.md). Readers follow both Internet standards and U.S. AI policy. A briefing explains what someone can learn by considering the two records together. The writer identifies a person or institution, the decision or interest affected, and the chain of reasoning from the primary sources. Where the effect depends on a future deployment, a legal interpretation or another party’s decision, the text names the dependency.

| Editorial question | Treatment in the briefing | Source of the practice |
| --- | --- | --- |
| What can a reader conclude? | Place the principal conclusion immediately after a short deck. Name the affected party and the consequence. | ICD 203 §D.6.e(5)–(6) |
| Why believe it? | Attribute the reported action, show how the mechanism produces the implication, and attach references to the passages they support. | ICD 203 §D.6.e(1), (3), (6) and ICS 206-01 §D.2–3 |
| What could change that reading? | Discuss a consequential assumption, contrary interpretation or evidence gap where it changes a conclusion. Explain the effect of the uncertainty. | ICD 203 §D.6.e(2)–(4) |
| How current and traceable is it? | Identify the evidence cutoff, source versions and relevant sections. Explain a limitation in source quality when it bears on the analysis. | ICD 203 §D.6.c, ICD 206 §D.3.d, ICS 206-01 §D.2–4 and the ATA introduction |

These are criteria for writing and review. Our short public articles use ordinary editorial prose. The reader can follow the argument on a small screen, inspect the references or open the editable investigation as a separate activity. Read the [brand guide](brand-guide.md) for presentation.

## Applying the standard

A previous hybrid TLS case illustrates the importance of source ownership. RFC 10024 §5 offered its authors’ regulatory interpretation as of publication.[^rfc10024] The issuing program’s later guidance sets out criteria for hybrid services, including three named TLS groups.[^cmvp-ig] Advice about a deployed service therefore depends on what the issuer covers for the particular module. That last step is the publication’s inference, and the reader should be able to inspect its basis.

The core body is at most 150 words and the whole briefing draws on at most five primary sources. Break the full article into short paragraphs where the reasoning turns. The brand specimen can use a compact excerpt. If material contrary evidence cannot fit, narrow the assessment. Explain uncertainty in words that identify its cause. If an estimate needs likelihood or confidence language, state its basis and distinguish an expected outcome from confidence in the underlying evidence.[^icd-203] The publication applies selected practices to public records within this limited scope.

The [briefing review system](briefing-review-system.md) records what each machine critic checked and which article and reader prompt the editor accepted. Scheduled source collection remains collect-only.

# References

[^icd-203]: ICD 203, §C (applicability), §D.6 and §D.6.e(1)–(9), printed pp. 3–6 of the retrieved amended PDF. Read as text; no institutional verification claimed.
[^icd-206]: ICD 206, §D.3.d, printed p. 5 of the retrieved PDF; inspected as a rendered page because text extraction was unavailable.
[^ics-206-01]: ICS 206-01, §D.1–4, printed p. 2 of the retrieved PDF; inspected as a rendered page. The retention obligations described apply within the standard's scope; they are not adopted as legal requirements for this independent site.
[^ata-2026]: March 2026 Annual Threat Assessment, Introduction, printed p. 2; the stated information cutoff is March 14, 2026.
[^rfc10024]: IETF stream, Standards Track, Proposed Standard, August 2026. Sections 4.3 and 5 specify secret ordering and distinguish the RFC authors' informal interpretation of federal guidance.
[^cmvp-ig]: NIST and Canadian Centre for Cyber Security, December 3, 2026 compilation. Section D.S, revised November 20, Scenario 2, pp. 227–229, and Additional Comment 8(a), p. 230. The PDF served from the rolling URL on December 5 had SHA-256 `9b51f2ed300e39d425813f0cfd5fa65862f93d5b0dd2a32704e8757d807a95d4`.
