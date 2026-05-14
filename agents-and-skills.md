# Agents and Skills

## Agents
- **Triage Agent** – Prioritizes incoming emails based on rules, tags, and sentiment analysis.
- **Ghostwriter Agent** – Generates draft replies using the LLM, offering editing suggestions.
- **Scheduler Agent** – Manages reminders, send‑later, and follow‑up scheduling.
- **Notification Agent** – Pushes desktop and email notifications for important messages.

## Skills (Claude Code slash commands)
- `/update-config` – Modify `settings.json` to change permissions, env vars, or hooks.
- `/keybindings-help` – Customize keyboard shortcuts via `~/.claude/keybindings.json`.
- `/simplify` – Review changed code for reuse, quality, and efficiency.
- `/loop` – Run a prompt or slash command on a recurring interval.
- `/claude-api` – Build, debug, and optimise Claude API / Anthropic SDK apps.

## Hooks / Plugins
- **pre‑commit lint** – Runs ESLint and Prettier before each commit.
- **post‑test coverage** – Enforces 80%+ coverage, fails CI otherwise.
- **email‑sync webhook** – Triggers Triage Agent on new inbound messages.
