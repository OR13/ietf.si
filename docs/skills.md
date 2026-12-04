# Portable skill pack

The canonical skills are self-contained folders in `skills/`:

| Skill | Purpose |
| --- | --- |
| `us-ai-policy` | Explain policy status, provisions, and engineering implications |
| `ietf-work` | Explain IETF mechanisms, maturity, and participation context |
| `policy-ietf-bridge` | Build evidence-backed mappings with gaps and uncertainty |

This checkout exposes them through `.agents/skills/` for Codex and `.claude/skills/` for Claude Code. `CLAUDE.md` imports `AGENTS.md` so repository rules have a single source. Git clones should preserve the relative symlinks; on systems that do not, copy the corresponding skill folders into those directories.

To use in another project, copy the complete folders from this checkout (run from this repository, replace `/path/to/project`):

```sh
mkdir -p /path/to/project/.agents/skills /path/to/project/.claude/skills
cp -R skills/us-ai-policy skills/ietf-work skills/policy-ietf-bridge /path/to/project/.agents/skills/
cp -R skills/us-ai-policy skills/ietf-work skills/policy-ietf-bridge /path/to/project/.claude/skills/
```

Review any existing same-named skills before copying over them. Restart the agent session after installation. These skills can research and return briefs without this repository; repository-specific OKF writes apply only when requested here. They need access to primary sources for current research and explicitly disclose when that access is unavailable.

Example Codex request: “Use $policy-ietf-bridge to assess whether this policy provision has an evidenced relationship to this IETF draft, as of today.”

Example Claude Code request: `/policy-ietf-bridge Assess this policy provision against this IETF draft, with sources and gaps.`

Skill discovery follows [OpenAI's project skill locations](https://developers.openai.com/api/reference/cli) and [Claude Code's skill documentation](https://code.claude.com/docs/en/skills). Automatic discovery is enabled; the descriptions scope when each skill applies. None of the skills grants permission to send messages or submit public comments.
