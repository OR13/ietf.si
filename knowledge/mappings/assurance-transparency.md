---
type: "Policy Mapping"
title: "Software assurance and SCITT transparency"
description: "A bounded inference connects evidence handling to agency-specific assurance work."
status: "draft"
generated: {"by": "agent:codex", "at": "2026-12-04T20:49:40Z"}
x-ietf-si-as-of: "2026-12-04"
x-ietf-si-publication-status: "research-draft"
sources: [{"id": "omb-26-05", "resource": "https://www.whitehouse.gov/wp-content/uploads/2026/01/M-26-05-Adopting-a-Risk-based-Approach-to-Software-and-Hardware-Security.pdf", "title": "OMB M-26-05, January 23, 2026", "x-ietf-si-retrieved": "2026-12-04"}, {"id": "rfc9943", "resource": "https://datatracker.ietf.org/doc/rfc9943/", "title": "RFC 9943, SCITT architecture", "x-ietf-si-retrieved": "2026-12-04"}]
x-ietf-si-relationship: "inferred"
stale_after: "2026-12-18"
---

# Relationship

**Inferred.** [M-26-05](../policy/omb-software-assurance.md) calls for risk-based assurance and permits agency-specific SBOM terms.[^omb-26-05] [SCITT](../ietf/scitt.md) supplies a signed-statement/transparency architecture.[^rfc9943] Our inference is that an agency could investigate SCITT for handling supplier evidence.

# Gap and counterevidence

The memo does not require SCITT. A receipt cannot establish that a supplier's assertion is correct. Agencies may use other assurance mechanisms, and a selected evidence format must fit confidentiality, retention, trust-anchor, and procurement requirements. No legal-compliance conclusion follows from this crosswalk.

[^omb-26-05]: Page 1, agency assurance and optional SBOM terms.
[^rfc9943]: Architecture and transparency service model.
