---
type: "IETF Work"
title: "WIMSE: runtime workload identity"
description: "Workload identity supplies a technical layer for agent runtime identity research."
status: "draft"
generated: {"by": "agent:codex", "at": "2026-12-04T20:49:40Z"}
x-ietf-si-as-of: "2026-12-04"
x-ietf-si-publication-status: "research-draft"
sources: [{"id": "wimse-charter", "resource": "https://datatracker.ietf.org/doc/charter-ietf-wimse/01/", "title": "WIMSE charter-ietf-wimse-01", "x-ietf-si-retrieved": "2026-12-04"}, {"id": "wimse-arch", "resource": "https://datatracker.ietf.org/doc/html/draft-ietf-wimse-arch-09", "title": "WIMSE architecture, revision 09", "x-ietf-si-retrieved": "2026-12-04"}]
x-ietf-si-document-status: "WG Internet-Draft"
x-ietf-si-document-version: "draft-ietf-wimse-arch-09"
stale_after: "2026-12-18"
---

# Scope and maturity

WIMSE focuses on runtime workload identity across service platforms and trust boundaries. Its charter distinguishes workloads from personal identity, static software provenance, and supply-chain management.[^wimse-charter] Architecture revision 09 is a WG Internet-Draft.[^wimse-arch]

# Translation

An agent runtime can be analyzed as a workload. Identifying it does not establish the human principal's intended action or the permissions appropriate to every downstream call. Keep runtime identity, delegated authority, and software provenance separate in the crosswalk.

[^wimse-charter]: Background, motivation, and goals.
[^wimse-arch]: Document header and architecture discussion, revision 09.
