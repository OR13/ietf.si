# Local ahu pilot

Run the pilot from the root of your ietf.si worktree, such as `~/github.com/OR13/ietf.si/worktrees/ahu-pilot`. Start Ollama locally on `127.0.0.1:11434` with the configured models available. OpenCode uses `glm-5.3:cloud`: requests go through the local Ollama endpoint, but inference runs in Ollama Cloud. Use public source packets for this pilot. The OpenCode configuration uses its v2 CLI.

| Role | Codex agent | OpenCode agent | Codex local model | OpenCode model |
| --- | --- | --- | --- | --- |
| Draft a briefing | `briefing-author` | `briefing-author` | `qwen3.6:35b-mlx` | `glm-5.3:cloud` |
| Review frozen material | `briefing-reviewer` | `briefing-reviewer` | `gemma4:12b` | `glm-5.3:cloud` |

```sh
export AHU_CHECKOUT="$HOME/github.com/moai-agent/ahu"
./scripts/ahu-local.sh config
./scripts/ahu-local.sh opencode
```

To start Codex instead, run this after setting `AHU_CHECKOUT`.

```sh
./scripts/ahu-local.sh codex
```

Point `AHU_CHECKOUT` to the ahu worktree with the changes you want to try. Each launch runs a locked incremental build and uses binaries from that checkout. Restart the session after an ahu change so it starts a fresh MCP server. The launcher keeps build output on stderr and disables telemetry export. It starts OpenCode with a private server so each run gets the selected checkout and the project configuration.

Review and trust the worktree in Codex if the CLI prompts for project trust. The project-local Codex model catalog lists the two Ollama models. Ask Codex to use `briefing-author` or `briefing-reviewer` by name. OpenCode starts with `briefing-author`. Switch to `briefing-reviewer` in the agent picker, or run `opencode --standalone run --agent briefing-reviewer "Review the supplied frozen briefing and packet."` from the same worktree. In either harness, call `ahu_context` to check that the session is reading the chosen ahu build.

Supply a fresh primary-source packet for drafting and a frozen briefing, reader prompt, and source packet for review. These agents return draft text or findings. Store pilot output under `.state/`, and follow the [briefing workflow](briefing-workflow.md) for independent review, recorded decisions, and publication. Running the same model through two harnesses is a comparison of harness behavior and does not supply independent model review.

## Use Ahu to test the workflow

Use an Ahu build that provides `ahu opencode run` and `ahu tasks run`.
Keep the candidate, evidence and exact handoff frozen in separate files.
For a reviewer-only replay, see the [bounded review contract](../skills/ops/ietf-si-ops-briefing/references/bounded-review.md).
Give each critic the same frozen files and only its own role card; the editor's
task should depend on all three critics. Use fresh sessions, an explicit
provider/model ID, short summaries with room below the hard limit, and a
bounded retry. Compare equivalent input and binary hashes; measure completion,
gate failures and dispositions separately. A completed task is not an
editorial acceptance. An unpublished packet-only pilot is not a release review.

Keep inputs and run outputs under `.state/`. Do not commit raw session logs,
credentials, or an account configuration. Port only public material and required
editorial receipts into a separately verified publishing commit.
