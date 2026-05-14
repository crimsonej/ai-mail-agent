# Agents and Skills Overview

## Agents
- **Triage Agent** (`services/emailService.ts`): Analyzes email subject/content and assigns priority levels.
- **Ghostwriter Agent** (`services/ghostwriterService.ts`): Generates AI‑draft replies, adapting tone based on the email provider (formal for Outlook, casual for Gmail/others).
- **Scheduler Agent** (`services/schedulerService.ts` - placeholder): Handles reminders and scheduled sends.

## Skills
- **Archive** (`services/emailSkills.ts`)
- **Delete** (`services/emailSkills.ts`)
- **Forward** (`services/emailSkills.ts`)
- **Compose** (`services/emailSkills.ts`)
- **Search** (`hooks/useSearch.ts`)

## UI Hooks
- `useEmails` – central state management for email lists and actions.
- `useGhostwriter` – bridges Ghostwriter Agent output to the reply textarea.
- `useSearch` – provides real‑time filtering of emails.
- `useAccounts` – manages account selection and provider data.
