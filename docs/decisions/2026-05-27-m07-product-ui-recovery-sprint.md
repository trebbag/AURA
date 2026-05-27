# M07 Product UI Recovery Sprint

Status: Approved

## Decision

M07 AURA PreVisit is the active product UI recovery target. Broad static source-trace shell expansion is paused until the five M07 routes are reviewable as a realistic synthetic product vertical slice.

The approved routes are:

- `/app/m07/pre-visit-command-center`
- `/app/m07/day-before-scrub-board`
- `/app/m07/huddle-board`
- `/app/m07/readiness-lock-console`
- `/app/m07/np-handoff-builder`

## Product UI Scope

The M07 screens must present the AURA ClinicOS product experience first:

- AURA product app shell
- NP pods and MA owners
- synthetic patient cards
- readiness colors and scores
- task drawers
- readiness breakdown
- huddle exceptions
- readiness lock console
- NP handoff preview
- source and evidence status
- developer traceability in a collapsed drawer or secondary footer

The main viewport must not present primarily as source-trace metadata, generated-route scaffolding, or disabled-button evidence.

## Synthetic Data Boundary

M07 uses local in-memory synthetic fixtures only for this sprint. Visible UI state may update through React state, but it is not persisted and may reset on refresh.

Allowed values include synthetic patient labels, NP pod labels, MA pod labels, route paths, module IDs, screen IDs, readiness labels, source-reference labels, task labels, due-window labels, disabled-action labels, and counts.

Forbidden values include real PHI, patient-like identifiers, MRNs, DOBs, addresses, phone/email, payer IDs, chart IDs, claim IDs, diagnosis text, medication text, billing text, clinical free text, AI output, secrets, tokens, payload snippets, external IDs, and live integration data.

## Runtime Boundary

This sprint does not authorize:

- API calls
- event emission or consumption
- persistence, including browser storage
- database reads or writes
- EHR/PM writeback
- patient messaging
- AI execution
- RBAC enforcement
- audit persistence
- workflow routing
- clinical finalization
- billing, coding, charge, claim, or medical-necessity finalization
- infection-control release
- production behavior

Prior M07 runtime-readiness artifacts remain review evidence. They do not make the visible M07 product UI a persistent or networked workflow.

## Acceptance Criteria

M07 is reviewable when:

- all five routes render product content before developer traceability;
- synthetic patient cards and readiness score details are visible;
- the route-specific Command Center, Scrub Board, Huddle Board, Readiness Lock Console, and NP Handoff Builder are visibly distinct;
- local selection, filtering, drawer, mark-reviewed, and reset interactions work without persistence;
- high-risk actions remain disabled;
- developer traceability remains available but secondary;
- tests prove no API, event, database, writeback, AI, patient-message, or persistence side effects are introduced.
