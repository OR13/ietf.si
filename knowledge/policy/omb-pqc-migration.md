---
type: "Policy Instrument"
title: "Federal PQC migration: OMB M-26-15"
description: "Migration scope and phases matter more than a single headline deadline."
status: "draft"
generated: {"by": "agent:codex", "at": "2026-12-04T20:49:40Z"}
x-ietf-si-as-of: "2026-12-04"
x-ietf-si-publication-status: "research-draft"
sources: [{"id": "omb-26-15", "resource": "https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf", "title": "OMB M-26-15, June 24, 2026", "x-ietf-si-retrieved": "2026-12-04"}, {"id": "omb-register", "resource": "https://www.whitehouse.gov/omb/information-resources/guidance/memoranda/", "title": "OMB memorandum register, checked December 4, 2026", "x-ietf-si-retrieved": "2026-12-04"}]
x-ietf-si-instrument-status: "issued; listed in OMB register"
stale_after: "2026-12-18"
---

# Scope and timing

M-26-15, issued June 24, 2026, excludes national security systems. Section 3 sets a prioritized migration objective of mitigating as much quantum risk as feasible by December 31, 2030. Its plan phases distinguish key establishment, signature migration in 2031, and remaining systems by 2035.[^omb-26-15]

# Engineering interpretation

Separate protocol readiness from deployment readiness. Inventory cryptographic use, validate dependencies, test interoperability, and track implementation assurance. Do not apply this civilian-system scope to NSA national security system requirements without a separate source.

[^omb-26-15]: Overview, page 1; required agency actions and plan phases, pages 2–5.
