---
type: "Policy Mapping"
title: "Federal PQC migration and hybrid TLS"
description: "An implementation crosswalk separates key agreement from whole-system migration."
status: "draft"
generated: {"by": "agent:codex", "at": "2026-12-04T20:49:40Z"}
x-ietf-si-as-of: "2026-12-04"
x-ietf-si-publication-status: "research-draft"
sources: [{"id": "omb-26-15", "resource": "https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf", "title": "OMB M-26-15, June 24, 2026", "x-ietf-si-retrieved": "2026-12-04"}, {"id": "rfc10024", "resource": "https://datatracker.ietf.org/doc/rfc10024/", "title": "RFC 10024, PQ/T hybrid TLS 1.3 key agreement", "x-ietf-si-retrieved": "2026-12-04"}]
x-ietf-si-relationship: "inferred"
stale_after: "2026-12-18"
---

# Relationship

**Inferred.** [M-26-15](../policy/omb-pqc-migration.md) sets phased agency migration expectations and excludes national security systems.[^omb-26-15] [RFC 10024](../ietf/tls-hybrid-pqc.md) defines hybrid TLS key agreement.[^rfc10024] It is a candidate mechanism to evaluate for applicable TLS connections, not proof of compliance with the memo.

# Questions for both audiences

Which endpoints and intermediaries support the negotiated groups? Which cryptographic modules require validation? What remains for certificate signatures and non-TLS systems? Preserve system scope and phase-specific dates rather than presenting one universal NSA/CISA deadline.

[^omb-26-15]: Overview and Section 3 plan phases.
[^rfc10024]: Sections 4–6.
