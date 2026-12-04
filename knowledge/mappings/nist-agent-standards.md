---
type: "Policy Mapping"
title: "NIST agent identity research explicitly references IETF work"
description: "A concrete research crosswalk links workload identity, delegation, and transparency."
status: "draft"
generated: {"by": "agent:codex", "at": "2026-12-04T20:49:40Z"}
x-ietf-si-as-of: "2026-12-04"
x-ietf-si-publication-status: "research-draft"
sources: [{"id": "nist-comments", "resource": "https://pages.nist.gov/nccoe-ai-identity/summary-of-comments.html", "title": "NCCoE agent identity and authorization summary of comments", "x-ietf-si-retrieved": "2026-12-04"}, {"id": "rfc8693", "resource": "https://datatracker.ietf.org/doc/rfc8693/", "title": "RFC 8693, OAuth 2.0 Token Exchange", "x-ietf-si-retrieved": "2026-12-04"}, {"id": "rfc9943", "resource": "https://datatracker.ietf.org/doc/rfc9943/", "title": "RFC 9943, SCITT architecture", "x-ietf-si-retrieved": "2026-12-04"}]
x-ietf-si-relationship: "explicit"
stale_after: "2026-12-18"
---

# Relationship

**Explicit reference; not endorsement or mandate.** NIST's comment summary names WIMSE, OAuth token exchange, and SCITT while warning that inclusion does not imply endorsement.[^nist-comments]

| Research concern | Technical record | Application and limit |
| --- | --- | --- |
| Runtime identity | [WIMSE](../ietf/wimse.md) | Analyze workload identity; human intent remains a separate question |
| Delegated access | [OAuth token exchange](../ietf/oauth-token-exchange.md) | Section 1.1 distinguishes delegation and impersonation; deployment policy is still needed[^rfc8693] |
| Evidence | [SCITT](../ietf/scitt.md) | Evaluate signed statements and transparency; claim truth needs separate assessment[^rfc9943] |

For engineers: use [the NIST initiative record](../policy/nist-agent-identity.md) to identify questions the project is investigating. For policymakers: these are composable mechanisms at different maturity levels, not one certified agent stack. The statement that these mechanisms might address a deployment need is analytical; the explicit relationship is the source's reference to them.

[^nist-comments]: Relevant Standards and its explicit non-endorsement note.
[^rfc8693]: RFC Section 1.1.
[^rfc9943]: Architecture and terminology.
