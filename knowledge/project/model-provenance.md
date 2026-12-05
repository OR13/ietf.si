---
type: Editorial Standard
title: Generating model provenance
description: Model identity and specification sourcing for generated briefings.
status: draft
generated: { by: "agent:codex", at: "2026-12-05" }
sources:
  - id: family
    resource: https://openai.com/index/practical-guide-building-gpt-6/
    title: OpenAI — A model guide for the GPT-6 family, October 2, 2026
    x-ietf-si-retrieved: "2026-12-05"
  - id: astra
    resource: https://developers.openai.com/api/docs/models/gpt-6.2-astra
    title: OpenAI API — GPT-6.2 Astra model specifications
    x-ietf-si-retrieved: "2026-12-05"
  - id: lifecycle
    resource: https://developers.openai.com/api/docs/deprecations
    title: OpenAI API — Deprecations
    x-ietf-si-retrieved: "2026-12-05"
---

# Identity before specifications

OpenAI documents multiple distinct GPT-6 models. A family label does not identify the generating variant.[^family] Legacy briefings record only GPT-6. A regeneration with an explicitly selected variant records that variant in a new run while retaining the older provenance.

Model profiles use `/models/<vendor-model-id>/` with vendor punctuation preserved. The current `/models/gpt-6/` is a clearly labeled local family record. It must not be treated as a verified API ID. Article generation metadata, not a catalog lookup, establishes which model produced the text.

Record launch, deprecation and shutdown separately. The API deprecations documentation distinguishes announced changes from scheduled shutdowns.[^lifecycle] Cite the official specification for context, input/output limits, cutoff and modalities. Say when parameter counts are undisclosed. Do not substitute API limits for actual application context limits.

[^family]: OpenAI family guide, model selection sections; checked December 5, 2026.
[^lifecycle]: OpenAI API deprecation documentation; checked December 5, 2026.

The source-led post-quantum regeneration explicitly selects `gpt-6.2-astra` with `ultra` reasoning for the author, three critics and final editor. The vendor documents the model identifier and API specifications.[^astra] The run receipt establishes the selected configuration, not an undisclosed immutable snapshot. Reasoning effort is stored separately from the variant.

[^astra]: OpenAI model specification, model ID and model details; checked December 5, 2026.
