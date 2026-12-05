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

When upgrading an existing installation, remove any folders using the old names `ietf-si-reader-policy`, `ietf-si-reader-ietf`, and `ietf-si-reader-map` to avoid duplicate discovery.

## Install reader skills in another project

The [homepage install section](https://ietf.si/#install) has one Bash command for installing the reader skills in the current project. It places the skills in `.agents/skills/` for Codex, [OpenCode](https://opencode.ai/docs/skills#discovery), and [Antigravity CLI](https://antigravity.google/docs/skills?tab=cli), and in `.claude/skills/` for Claude Code. The installer leaves conflicting files in place. Run the saved script with `--serve` for a stdio MCP server, or use `--mcpfs MOUNT_DIRECTORY` with Node.js 20 or later and OpenAI mcpfs on Linux.

The server supports native MCP skill discovery and digest verification in compatible Claude Code sessions. Codex can retrieve the same instructions through the read-only `get_reader_skill` MCP tool.

From this repository, replace `/path/to/project` with the target project:

```sh
mkdir -p /path/to/project/.agents/skills /path/to/project/.claude/skills
cp -R skills/reader/ietf-si-reader-* /path/to/project/.agents/skills/
cp -R skills/reader/ietf-si-reader-* /path/to/project/.claude/skills/
```

Inspect existing same-named folders before overwriting them. Restart the agent session after installation. On systems that do not preserve repository symlinks, copy the canonical folders into the discovery directories instead.

For a portable local archive, run `npm run release:prepare` and inspect `release/reader-skills.zip`. It includes actual files, not repository-relative symlinks. This preview is not yet a licensed public release.

Example Codex request: “Use $ietf-si-reader-connect-policy-to-standards to assess this provision against this draft, with sources and gaps.”

Example Claude Code request: `/ietf-si-reader-connect-policy-to-standards Assess this policy provision against this IETF draft.`

Reader skills start from an article URL, pasted text or the copied research prompt. The default prompt directs the agent to the article for its evidence date and references, then asks for recent developments, the people, products and organizations involved, and primary-source attribution.

Operations skills use repository configuration and scripts. They do not by themselves start background execution or create an autonomous runtime. See [automation status](automation.md) for the implemented collector and remaining model/release integration.
