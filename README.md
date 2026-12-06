# ietf.si

Independent briefings for anyone interested in how Internet standards and U.S. AI policy connect. Each article links to the primary sources and includes a question to explore with AI. The home page leads with the globe hero, followed by a scrolling briefing list. Each briefing opens a static detail page at `/YYYY-MM/{slug}/`; `site/briefings.json` owns the published article content.

We manage project work in [GitHub Issues](https://github.com/OR13/ietf.si/issues). See [Contributing](CONTRIBUTING.md) for how to help and the [security policy](SECURITY.md) for private vulnerability reporting.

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

Open http://localhost:8080. GitHub Pages serves the static files in `dist/`, including the fonts. Articles and references are readable with JavaScript disabled. Browser scripts animate the globe, display relative times, and let readers edit and copy research prompts.

The fallback production address is `https://ietf.si/`. Override it with `SITE_URL` for a project-subpath build; CI takes the actual configured Pages URL. See [publishing](docs/publishing.md).

Structured data uses Schema.org JSON-LD. JSON-LD and HTML Microdata are distinct encodings; this scaffold uses JSON-LD, plus OpenGraph and Twitter card metadata. It does not duplicate the same data in HTML Microdata. The home page has matching canonical, OpenGraph, Twitter-card and JSON-LD metadata. Future standalone briefs need unique titles, descriptions, stable URLs and page-specific metadata.

Start with [knowledge authoring](docs/knowledge.md) and [the skill pack](docs/skills.md). To use the reader skills, [review and mount them with MCPFS](https://ietf.si/#install). The bundle includes 14 dated research drafts and crosswalks. They distinguish explicit source references from analytical inferences; none is an approved public release.

No project license has been selected yet. Choose code, skill, and knowledge-content licenses before distributing releases for reuse; third-party source material retains its own terms.

## Brand and delivery setup

For the animated [local brand guide](brand/guide.html), run `npm run brand:preview` and visit `http://localhost:8081/brand/guide.html`. The specimen follows [the brand specification](knowledge/project/brand-guide.md), informed by si.gov's visual language with a distinct independent-publication identity. The preview server serves the repository locally; the Super Intelligent wordmark opens the built home at `dist/index.html`. Run `npm run build` first. The Pages build includes the home and a separate `/brand/` page, with globe provenance linked to [GitHub](https://github.com/OR13/ietf.si/blob/main/docs/globe-sources.md).

`npm run refresh` collects approved primary sources into ignored `.state/` files and reports changed, unchanged, or unconfirmed observations. The daily Actions workflow becomes active when pushed. It does not generate, accept, or publish new claims.

`npm run release:prepare` produces local preview archives for the static site, reader skills, and OKF bundle, plus a resource index and checksum manifest in ignored `release/`. Internal operations skills and project planning records are excluded from consumer artifacts. See [automation status](docs/automation.md) for current capabilities and remaining provider, licensing, semantic-review, and rollback work.
