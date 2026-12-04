---
type: "IETF Work"
title: "OAuth token exchange and delegation"
description: "RFC 8693 distinguishes delegation from impersonation without defining a complete agent policy."
status: "draft"
generated: {"by": "agent:codex", "at": "2026-12-04T20:49:40Z"}
x-ietf-si-as-of: "2026-12-04"
x-ietf-si-publication-status: "research-draft"
sources: [{"id": "rfc8693", "resource": "https://datatracker.ietf.org/doc/rfc8693/", "title": "RFC 8693, OAuth 2.0 Token Exchange", "x-ietf-si-retrieved": "2026-12-04"}]
x-ietf-si-document-status: "RFC; IETF stream; Proposed Standard"
x-ietf-si-document-version: "RFC 8693"
stale_after: "2026-12-18"
---

# Mechanism and maturity

RFC 8693 is an IETF-stream Proposed Standard published in January 2020. It defines a token-exchange protocol and distinguishes delegation from impersonation in Section 1.1. Section 4.1 defines the actor claim.[^rfc8693]

# Limits

Token exchange does not by itself prove end-user intent, prevent prompt injection, or create a complete revocation/audit system for agents. A deployment needs a trust model and policy for issuing and accepting the resulting tokens. Investigate the exact profile, audience, scope, and enforcement behavior before making a procurement claim.

[^rfc8693]: Datatracker status; RFC Sections 1, 1.1, 4.1, and 5.
