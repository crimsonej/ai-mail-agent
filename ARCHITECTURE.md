# Architecture Overview

## Unified Data Hook
The **Unified Data Hook** is a central React hook (`useEmails`) that aggregates email data from all providers, normalizes it into a common schema, and supplies it to the UI via context. It acts as the single source of truth, ensuring consistent state across components and agents.

## Agent OS Layer
- **Triage Agent**: Prioritizes incoming emails using heuristics and assigns priority tags.
- **Ghostwriter Agent**: Generates draft replies with tone adaptation based on the email provider.
- **Scheduler Agent**: Manages reminders and send‑later functionality.

## Backend Services
- **Email Sync Service**: Periodic fetches and webhook handling for provider updates.
- **Account Service**: Manages multi‑account identities and provider configurations.
- **Search Service**: Provides fast full‑text queries via ElasticSearch.

## Frontend UI
- Built with Next.js and Tailwind.
- Stateless components consume data from the **Unified Data Hook** and trigger **Skills** via UI **Hooks**.
