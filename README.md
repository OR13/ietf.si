# ietf.si

An independent project connecting emerging US AI policy to work inside the IETF, helping Internet engineers and policymakers understand each other. The home page leads with a scrolling briefing list, followed by the globe, project purpose and About. Each briefing opens a static detail page at `/briefings/{slug}/`; `site/briefings.json` owns the published article content.

## Structure

| Path | Purpose |
| --- | --- |
| `site/` | HTML template, metadata configuration, and 1200 × 630 PNG share card |
| `scripts/` | Static build and repository checks |
| `knowledge/` | Open Knowledge Format 0.3 bundle: policy, IETF work, and mappings |
| `skills/ops/` | Internal maintenance, research, review, and release skills |
| `skills/reader/` | Portable consumer skill pack |
| `brand/` | Local brand specimen and reusable design tokens |
| `automation/` | Approved sources, operating limits, and release manifest contract |
| `.agents/skills/`, `.claude/skills/` | Repository-local skill discovery links |
| `AGENTS.md`, `CLAUDE.md` | Shared repository instructions and Claude import |
| `.github/workflows/` | PR validation, Pages deployment, and daily source collection |
| `docs/` | Publishing, knowledge authoring, and skill installation guides |

## Develop

Requires Node.js 22+ and npm; Python 3 is used only for the preview server.

```sh
npm ci
npm test
npm run preview
```

Open http://localhost:8080. The build is static HTML/CSS with no browser JavaScript, analytics, third-party fonts, or runtime service. Only `dist/` is deployed. Dependencies are build-time only.

The fallback production address is `https://ietf.si/`. Override it with `SITE_URL` for a project-subpath build; CI takes the actual configured Pages URL. See [publishing](docs/publishing.md).

Structured data uses Schema.org JSON-LD. JSON-LD and HTML Microdata are distinct encodings; this scaffold uses JSON-LD, plus OpenGraph and Twitter card metadata. It does not duplicate the same data in HTML Microdata. The home page has matching canonical, OpenGraph, Twitter-card and JSON-LD metadata. Future standalone briefs need unique titles, descriptions, stable URLs and page-specific metadata.

Start with [knowledge authoring](docs/knowledge.md) and [the skill pack](docs/skills.md). The bundle includes 14 dated research drafts and crosswalks. They distinguish explicit source references from analytical inferences; none is an approved public release.

No project license has been selected yet. Choose code, skill, and knowledge-content licenses before distributing releases for reuse; third-party source material retains its own terms.

## Brand and delivery setup

For the animated [local brand guide](brand/guide.html), run `npm run brand:preview` and visit `http://localhost:8081/brand/guide.html`. The specimen follows [the brand specification](knowledge/project/brand-guide.md), informed by si.gov's visual language with a distinct independent-publication identity. The preview server serves the repository locally; the Product strategy link opens the built home at `dist/index.html`. Run `npm run build` first. The Pages build includes the home and a separate `brand/guide.html`, with globe provenance linked to [GitHub](https://github.com/OR13/ietf.si/blob/main/docs/globe-sources.md).

`npm run refresh` collects approved primary sources into ignored `.state/` files and reports changed, unchanged, or unconfirmed observations. The daily Actions workflow becomes active when pushed. It does not generate, accept, or publish new claims.

`npm run release:prepare` produces local preview archives for the static site, reader skills, and OKF bundle, plus a resource index and checksum manifest in ignored `release/`. Internal operations skills and project planning records are excluded from consumer artifacts. See [automation status](docs/automation.md) for current capabilities and remaining provider, licensing, semantic-review, and rollback work.
