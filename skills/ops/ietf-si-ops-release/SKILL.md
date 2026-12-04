---
name: ietf-si-ops-release
description: Package and verify ietf.si website, OKF resources, and reader skill releases with provenance.
---

# ietf-si-ops-release

Read AGENTS.md, automation/policy.yaml, docs/automation.md, and docs/skills.md. Run `npm ci`, `npm test`, and `npm run release:prepare`. Inspect the manifest and artifact checksums. Reader packs must contain self-contained directories, not symlinks or internal operations skills.

Bind all release artifacts to the same source commit and record whether the working tree was dirty. Do not describe a dirty local preview as a reproducible release. Keep draft and stale status visible in resource metadata. Do not distribute internal project records as consumer policy evidence.

The current release command prepares local artifacts; it does not publish a GitHub Release, install a skill globally, send mail, or automatically promote research. Use only the configured publication workflow. Never infer that a successful build proves successful deployment.

After deployment, verify HTTPS, page content, canonical URLs, JSON-LD, share image, downloads, and matching release IDs. Preserve the last known good artifacts. If verification fails, follow the configured rollback mechanism; if none exists, report rollback unavailable rather than claiming recovery. Apply bounded retries and keep a durable run report.
