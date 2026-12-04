---
name: ietf-si-ops-site
description: Maintain the ietf.si static site, brand system, accessibility, metadata, and public resource delivery.
---

# ietf-si-ops-site

Read AGENTS.md, knowledge/project/brand-guide.md, brand/tokens.css, and docs/publishing.md. Keep the launch page at coming soon until the site's content launch is authorized. Use the local brand specimen for design work while launch mode is placeholder.

Keep GitHub Pages static. Render substantive content and JSON-LD at build time; client search may progressively enhance an accessible static index. Use the production base URL consistently in canonicals, OpenGraph, feeds, and sitemaps. Keep stable resource paths and truthful publication/modification dates. Do not claim GovernmentOrganization status or borrow institutional seals.

Run `npm test`, inspect the local visual specimen when browser access is available, and verify project-subpath and custom-domain builds when URL behavior changes. Check keyboard focus, contrast, reduced motion, small screens, source links, and no-JavaScript reading. Browser unavailability must be reported, not represented as visual verification.

Only publish artifacts explicitly selected by the build. Keep internal operations skills, raw fetches, candidate records, secrets, and automation settings out of the consumer pack. Do not introduce newsletter signup or sending without a configured service and authorized distribution.
