# Vertex Developer Guide

## Commands
- **Dev**: `npm run dev` (Runs on http://localhost:3000)
- **Build**: `npm run build`
- **Test**: `npm run test` (Runs Vitest suite)
- **Lint**: `npm run lint`

## Architecture & Methodology
Vertex follows the **Agent OS Methodology**:
- **Services**: Pure business logic (Skills) and Agent simulations.
- **Hooks**: Orchestrate state and bridge Services to the UI.
- **Components**: Stateless views that trigger Hooks.

## Agentic Workflows
The Vertex client orchestrates **Agents** (Triage Agent, Ghostwriter Agent) that operate on email data and invoke **Skills** (Archive, Delete, Forward, Compose). Agents are triggered via UI **Hooks** (`useEmails`, `useGhostwriter`) which bind agent outputs to component state, enabling features like “Magic Reply” that generates drafts on demand.

## Key Files
- `services/emailSkills.ts`: Core functional skills (Archive, Forward, etc.)
- `hooks/useEmails.tsx`: Global email state and actions.
- `hooks/useSearch.ts`: Real-time filtering logic.
- `hooks/useGhostwriter.ts`: AI draft generation bridge.

## Testing Guidelines
- All new "Skills" must have a corresponding test in `services/__tests__/`.
- Run `npm run test` before committing to ensure functional integrity.
- Use `mockEmail` and other utilities from `services/emailService.ts` for test data.
