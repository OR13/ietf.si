# Post-quantum briefing regeneration

Accepted for the local site on December 5, 2026. This run replaces the unpublished, use-case-led article with **How to check a gateway supplier’s hybrid TLS validation claim**. It does not publish to GitHub Pages.

The current [technical explainer](readability/final-candidate.json) has a shorter introduction, a single deployment note and an [editable reader prompt](readability/final-handoff.txt). The [copy critic](readability/recheck-copy.json) tested the prompt on an earlier validation date. The [editor](readability/editor-adjudication.json) accepted the correction and preserved the previously reviewed finding, body and sources. See the [current receipt](receipt.json), [previous explainer receipt](receipt-before-readability.json) and [original receipt](receipt-before-explainer.json).

| Role | Original report | Focused recheck |
| --- | --- | --- |
| Author | [Source-led draft and provenance](author-report.json) | — |
| IETF critic | [Revise](critic-ietf.json) | [Accept](recheck-ietf.json) |
| Policy critic | [Quarantine](critic-policy.json) | [Accept](recheck-policy.json) |
| Copy critic | [Revise](critic-copy.json) | [Accept](recheck-copy.json) |
| Final editor | [Provisional adjudication](editor-adjudication-provisional.json) | [Accept](editor-adjudication.json) |

All five roles were separate agent contexts explicitly configured for `gpt-6.2-astra` with `ultra` reasoning. The orchestrator exposed the selected variant, not an immutable snapshot. Separate agents using one model are not model diversity or human review.

The first prewriting attempt detected framing in its input and stopped. [Preflight](preflight.json) records the replacement with a fresh author and sources-only packet. The original draft then relied on an RFC’s informal description of federal validation criteria. The policy critic retrieved the issuing program’s current guidance and found the central inference unsupported. The editor replaced it and all three critics rechecked the exact revision and copied prompt.

The archive retains [the previous article](previous-article.json), the original and revised evidence metadata, all decisions, and the [role cards actually used](personas/author.md). Current personas live in the internal briefing skill and may have newer versions. Full source bodies remain in the ignored local research cache; official URLs, edition dates and byte fingerprints permit later verification without republishing the documents.

`npm run check` verifies artifact fingerprints, distinct roles, review input bindings, the accepted site article and the generated reader prompt. It does not determine whether a claim is true or run the agents automatically. The source collector remains collect-only.
