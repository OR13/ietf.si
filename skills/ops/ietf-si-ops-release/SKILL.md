---
name: ietf-si-ops-release
description: Package and verify ietf.si website, OKF resources, and reader skill releases with provenance.
---

# ietf-si-ops-release

Read AGENTS.md, automation/policy.yaml, docs/automation.md, and docs/skills.md. Run `npm ci`, `npm test`, and `npm run release:prepare`. Inspect the manifest and artifact checksums. Reader packs must contain self-contained directories, not symlinks or internal operations skills.

Bind all release artifacts to the same source commit and record whether the working tree was dirty. Do not describe a dirty local preview as a reproducible release. Keep draft and stale status visible in resource metadata. Do not distribute internal project records as consumer policy evidence.

The current release command prepares local artifacts; it does not publish a GitHub Release, install a skill globally, send mail, or automatically promote research. Use only the configured publication workflow. Never infer that a successful build proves successful deployment.

After deployment, verify HTTPS, page content, canonical URLs, JSON-LD, share image, downloads, and matching release IDs. Preserve the last known good artifacts. If verification fails, follow the configured rollback mechanism; if none exists, report rollback unavailable rather than claiming recovery. Apply bounded retries and keep a durable run report.

For article releases, recheck the Datatracker status and area for new IETF sources following `docs/tags.md`. Then follow [the briefing workflow](../../../docs/briefing-workflow.md). Check that copied prompts contain the built canonical URL, evidence date, source URLs and an article-specific investigation. Verify the documented MCPFS setup exposes only the reader skill catalog from the reviewed checkout; no resource index or generated installer is required. Do not describe structural tests as semantic review; current research promotion remains disabled.

Article provenance uses `generationModel` from the writing run and `publishedAt` as the recorded first-publication UTC timestamp. Do not substitute evidence dates, URL months, build time or preview creation for publication. The publisher must record the initial timestamp when publishing and preserve it on later builds; no automatic publisher currently populates these fields. Unknown values remain null.
