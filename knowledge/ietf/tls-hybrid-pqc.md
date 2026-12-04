---
type: "IETF Work"
title: "Hybrid post-quantum key agreement for TLS 1.3"
description: "RFC 10024 is a protocol building block for cryptographic migration."
status: "draft"
generated: {"by": "agent:codex", "at": "2026-12-04T20:49:40Z"}
x-ietf-si-as-of: "2026-12-04"
x-ietf-si-publication-status: "research-draft"
sources: [{"id": "rfc10024", "resource": "https://datatracker.ietf.org/doc/rfc10024/", "title": "RFC 10024, PQ/T hybrid TLS 1.3 key agreement", "x-ietf-si-retrieved": "2026-12-04"}]
x-ietf-si-document-status: "RFC; IETF stream; Proposed Standard"
x-ietf-si-document-version: "RFC 10024"
stale_after: "2026-12-18"
---

# Mechanism and maturity

RFC 10024 is an IETF-stream Proposed Standard published in August 2026. It combines ML-KEM and ECDHE in three TLS 1.3 hybrid groups.[^rfc10024]

# Limits

This is key agreement, not migration of every certificate signature or every cryptographic dependency. Protocol support alone does not establish an agency's compliance or a product's validation status. Distinguish the RFC from its predecessor `draft-ietf-tls-ecdhe-mlkem` when tracking changes.

[^rfc10024]: Datatracker status; RFC Sections 1, 4, 5, and 6.
