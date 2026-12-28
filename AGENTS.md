## Agent skills

### Issue tracker

Issues and specs live in GitHub Issues. See `docs/agents/issue-tracker.md`.

### Triage labels

Default triage labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context domain docs. See `docs/agents/domain.md`.

## Subagents

Set every subagent's reasoning effort to `medium`: on each `subagent` or `subagent_fork` call, pass the provider and model explicitly and set `reasoning_effort: "medium"`. In this environment that is `provider: "ollama"`, `model: "deepseek-v4.1-flash:1214"`.
