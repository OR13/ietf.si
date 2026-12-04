# ietf.si

An independent project connecting emerging US AI policy to work inside the IETF, helping Internet engineers and policymakers understand each other. The initial public website displays only **coming soon...**.

## Structure

| Path | Purpose |
| --- | --- |
| `site/` | HTML template, metadata configuration, and 1200 × 630 PNG share card |
| `scripts/` | Static build and repository checks |
| `knowledge/` | Open Knowledge Format 0.3 bundle: policy, IETF work, and mappings |
| `skills/` | Portable research and translation skill pack |
| `.agents/skills/`, `.claude/skills/` | Repository-local skill discovery links |
| `AGENTS.md`, `CLAUDE.md` | Shared repository instructions and Claude import |
| `.github/workflows/pages.yml` | PR validation and main-branch Pages deployment |
| `docs/` | Publishing, knowledge authoring, and skill installation guides |

## Develop

Requires Node.js 22+ and npm; Python 3 is used only for the preview server.

```sh
npm ci
npm test
npm run preview
```

Open http://localhost:8080. The build is static HTML/CSS with no browser JavaScript, analytics, third-party fonts, or runtime service. Only `dist/` is deployed. Dependencies are build-time only.

The fallback production address is `https://or13.github.io/ietf.si/`. Override it with `SITE_URL` for a custom domain; CI takes the actual configured Pages URL. See [publishing](docs/publishing.md).

Structured data uses Schema.org JSON-LD. JSON-LD and HTML Microdata are distinct encodings; this scaffold uses JSON-LD, plus OpenGraph and Twitter card metadata. It does not duplicate the same data in HTML Microdata. The launch metadata describes the actual placeholder, not research that has not been published. A placeholder cannot deliver meaningful topical SEO; future published resources need unique titles, descriptions, stable URLs, substantive visible content, and page-specific metadata.

Start with [knowledge authoring](docs/knowledge.md) and [the skill pack](docs/skills.md). There are no seeded policy claims or invented policy-to-IETF mappings.

No project license has been selected yet. Choose code, skill, and knowledge-content licenses before distributing releases for reuse; third-party source material retains its own terms.
