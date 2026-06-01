# Figma Data Display Patterns

Status: Active Figma baseline

## Allowed synthetic display values

Use module IDs, screen IDs, route paths, synthetic patient labels, synthetic visit labels, owner roles, due-window labels, readiness colors, status labels, source labels, test IDs, event names as display-only metadata, counts, and disabled-action labels.

## Forbidden display values

Do not design around real or patient-like names, MRNs, DOBs, addresses, phone numbers, emails, member IDs, claim IDs, chart IDs, payer IDs, external IDs, payload snippets, secrets, tokens, diagnosis free text, medication free text, billing free text, clinical free text, AI output, or live integration data.

## Reusable patterns

- Patient/visit cards: synthetic label, time, visit type, NP/MA owner, readiness, tasks, payer/auth, records, quality, care-management, infection/rooming caveat.
- Work queues: owner, due window, SLA label, source status, blocked reason, disabled runtime action.
- Readiness scores: domain score, domain label, source status, warning/stop state, human-review requirement.
- Revenue cards: estimate status, payer/auth label, patient-responsibility prep label, financial assistance route as draft/disabled context.
- Quality cards: measure label, gap status, evidence status, exclusion-review placeholder, human review state.
- Copilot cards: draft-only label, source list, confidence/uncertainty, blocked tool action, human review state.
- Developer trace: module ID, screen ID, route, source artifacts, disabled runtime flags, tests.
