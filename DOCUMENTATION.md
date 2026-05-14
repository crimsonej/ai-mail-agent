# Vertex Documentation

## Architecture Overview

---

# Architecture Overview

## Unified Inbox Layer
- Central service aggregating emails from multiple providers (Gmail, Outlook, IMAP).
- Normalizes messages into a common schema for storage and UI rendering.

## Agent OS Layer
- **Triage Agent**: Prioritizes incoming emails using rules, tags, and sentiment analysis.
- **Ghostwriter Agent**: Generates draft replies with LLM assistance; offers edit suggestions.
- **Scheduler Agent**: Handles reminders, send‑later, and follow‑up timing.

## Backend Services
- **Email Sync Service**: Periodic fetches, handles webhooks for push notifications.
- **User Management Service**: OAuth2 flows, preferences, and profile storage.
- **Search Service**: ElasticSearch index for fast full‑text queries.

## Frontend UI
- Built with Next.js and Tailwind, follows a component library for consistency.
- Uses React Query for data fetching and caching.
- Accessible design meeting WCAG AA.

---

## Vertex Architecture: Agent OS Methodology

Vertex is built following the **Agent OS Methodology**, which separates concerns into autonomous **Agents**, reusable **Skills**, and stateless **UI Components** orchestrated by **Hooks**.

### 1. Domain Layer (Services)
- **Email Agent (`emailService.ts`)**: Handles the core data structure, mock data, and the `triageEmail` skill (heuristic prioritization).
- **Ghostwriter Agent (`ghostwriterService.ts`)**: Simulates a language‑model agent that generates context‑aware email drafts.
- **Account Agent (`accountService.ts`)**: Manages multi‑account identities and provider configurations.
- **Skills (`emailSkills.ts`)**: Pure, stateless business logic for `Search`, `Forward`, `Archive`, `Delete`, and `Compose`.

### 2. State & Orchestration (Hooks)
- **`useEmails`**: Central state authority. Uses `EmailProvider` (Context API) to manage the global email list and expose Skill triggers to the UI.
- **`useSearch`**: Dedicated orchestration hook for real‑time filtering across Subject and Sender fields.
- **`useGhostwriter`**: Bridges the Ghostwriter Agent's output into UI‑managed state (textareas).

### 3. Presentation Layer (Stateless UI)
- **`Home`**: Orchestrates `useEmails` and `useSearch`. Filters displayed data based on search and account selection.
- **`EmailDetail`**: Displays content and provides interaction points for Skills (`Archive`, `Delete`, `Forward`).
- **`ComposeModal`**: Standalone component for the `Compose` skill.
- **`AccountSwitcher`**: UI component for switching the active account filter.

### 4. PWA & Offline
- **`manifest.json`**: Configures the app for installation.
- **`sw.js`**: Basic service worker for offline shell availability.
- **`ServiceWorkerRegister`**: Client‑side component handling registration in the browser.

### 5. Development Workflow
- **Vitest**: Unit tests for all Agents and Skills.
- **Turbopack**: Fast development cycles with Next.js 16.
- **Tailwind 4**: Modern design system implementation using `@theme` tokens.

---

## Agents and Skills

### Agents
- **Triage Agent** – Prioritizes incoming emails based on rules, tags, and sentiment analysis.
- **Ghostwriter Agent** – Generates draft replies using the LLM, offering editing suggestions.
- **Scheduler Agent** – Manages reminders, send‑later, and follow‑up scheduling.
- **Notification Agent** – Pushes desktop and email notifications for important messages.

### Skills (Claude Code slash commands)
- `/update-config` – Modify `settings.json` to change permissions, env vars, or hooks.
- `/keybindings-help` – Customize keyboard shortcuts via `~/.claude/keybindings.json`.
- `/simplify` – Review changed code for reuse, quality, and efficiency.
- `/loop` – Run a prompt or slash command on a recurring interval.
- `/claude-api` – Build, debug, and optimise Claude API / Anthropic SDK apps.

### Hooks / Plugins
- **pre‑commit lint** – Runs ESLint and Prettier before each commit.
- **post‑test coverage** – Enforces 80%+ coverage, fails CI otherwise.
- **email‑sync webhook** – Triggers Triage Agent on new inbound messages.

---

## Developer Guide (CLAUDE.md excerpt)

- **Commands**: `npm run dev`, `npm run build`, `npm run test`, `npm run lint`.
- **Architecture & Methodology**: Follow the Agent OS Methodology (services, hooks, stateless UI).
- **Key Files**:
  - `services/emailSkills.ts`: Core functional skills (Archive, Forward, etc.)
  - `hooks/useEmails.tsx`: Global email state and actions.
  - `hooks/useSearch.ts`: Real‑time filtering logic.
  - `hooks/useGhostwriter.ts`: AI draft generation bridge.
- **Testing Guidelines**: All new skills must have a test in `services/__tests__/`. Use `mockEmail` utilities from `services/emailService.ts`.
