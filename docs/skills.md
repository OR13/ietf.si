# Operations and reader skills

Folder names distinguish the publication’s internal operations from the skills available to readers. Readers can explore either subject or their intersection and ask for as much policy or engineering detail as they need.

| Family | Skill | Purpose |
| --- | --- | --- |
| Internal | `ietf-si-ops-refresh` | Collect sources and research candidate OKF changes |
| Internal | [`ietf-si-ops-briefing`](../skills/ops/ietf-si-ops-briefing/SKILL.md) | Generate a source-led briefing with one author, three independent critics and a final editor |
| Internal | `ietf-si-ops-review` | Assess evidence, status, mappings, and uncertainty |
| Internal | `ietf-si-ops-site` | Maintain static rendering, brand, accessibility, and metadata |
| Internal | `ietf-si-ops-release` | Package artifacts and verify release provenance |
| Consumer | `ietf-si-reader-trace-policy` | Explain policy provisions and engineering implications |
| Consumer | `ietf-si-reader-explain-standards` | Explain IETF mechanisms, maturity, and participation |
| Consumer | `ietf-si-reader-connect-policy-to-standards` | Build evidence-backed crosswalks and identify gaps |

Canonical folders live in `skills/ops/` and `skills/reader/`. `.agents/skills/` and `.claude/skills/` link to them for this checkout. `CLAUDE.md` imports `AGENTS.md`. Edit canonical sources, not duplicate copies.

## Use reader skills through MCPFS

Follow the [reader setup on ietf.si](https://ietf.si/#install). It shows what the process can do, which files to review, and separate commands for cloning, installing locked dependencies without npm lifecycle scripts, mounting, and unmounting. This is the only supported reader MCP setup. The public site does not offer an executable installer.

The [reader server](../mcp/server.cjs) exposes the three [reader skill sources](../skills/reader/) as read-only content. It runs locally under Node.js and communicates with MCPFS over standard input and output. It neither installs skills in an agent’s configuration nor receives credentials. The mounted view is read-only; this does not restrict what reviewed Node.js code could do with your account permissions. No account or remote MCP endpoint is needed.

Example request: “Read `skills/ietf-si-reader-connect-policy-to-standards/SKILL.md` under my MCPFS mount and use it to assess this policy provision against the IETF draft, with sources and gaps.” Supply the full path to the mounted file.

Reader skills start from an article URL, pasted text or the copied research prompt. The default prompt directs the agent to the article for its evidence date and references, then asks for recent developments, the people, products and organizations involved, and primary-source attribution.

Operations skills use repository configuration and scripts. They do not by themselves start background execution or create an autonomous runtime. See [automation status](automation.md) for the implemented collector and remaining model/release integration.
