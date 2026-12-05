---
name: ietf-si-ops-site
description: Maintain the ietf.si static site, brand system, accessibility, metadata, and public resource delivery.
---

# ietf-si-ops-site

Read AGENTS.md, knowledge/project/brand-guide.md, brand/tokens.css, and docs/publishing.md. The content home page is authorized. Keep `site/index.html` focused on readers and `brand/guide.html` as the visual specification. Globe provenance belongs in `docs/globe-sources.md`, linked on GitHub.

Keep GitHub Pages static. Render substantive content and JSON-LD at build time; client search may progressively enhance an accessible static index. Use the production base URL consistently in canonicals, OpenGraph, feeds, and sitemaps. Keep stable resource paths and truthful publication/modification dates. Do not claim GovernmentOrganization status or borrow institutional seals.

Run `npm test`, inspect the local visual specimen when browser access is available, and verify project-subpath and custom-domain builds when URL behavior changes. Check keyboard focus, contrast, reduced motion, small screens, source links, and no-JavaScript reading. Browser unavailability must be reported, not represented as visual verification.

Only publish artifacts explicitly selected by the build. Keep internal operations skills, raw fetches, candidate records, secrets, and automation settings out of the consumer pack. Do not introduce newsletter signup or sending without a configured service and authorized distribution.

Render a briefing as a readable article. Keep its headline, deck, opening conclusion and cited analysis in that order across screen sizes. Let readers get the complete assessment before opening the agent prompt. Check that the reading order, references and evidence date are available without JavaScript. Use the [analytic standard](../../../knowledge/project/intelligence-briefing-standards.md) for editorial intent.

Render a short copy block using the canonical briefing URL. Ask what changed since the evidence date, who and what is involved, and which dated primary sources support the updates. Verify that the Copy prompt button copies the displayed text verbatim.
