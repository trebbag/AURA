# SPEC_GAP-0990: M07 Synthetic Task-State Persistence

## Title

M07 synthetic operational task-state persistence

## Area / Module

- M07 AURA PreVisit
- Browser-visible synthetic clinic workflow
- First runtime-adjacent operational state slice

## Source Artifacts

- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `apps/web/src/m07-synthetic-previsit-slice.mjs`
- `apps/web/app/m07-operational-slice-client.js`

## Missing Or Conflicting Detail

The source artifacts define M07 visit-prep task concepts and M04 task persistence concepts, but the current application does not yet have an approved backend persistence layer, tenant/session model, RBAC enforcement, audit persistence, workflow engine, EHR/PM writeback boundary, or production data model migration path for real operational task updates.

The user requested the first safe runtime slice for M07 task state persistence using synthetic data only, while keeping PHI, EHR/PM writeback, auth/RBAC enforcement, audit persistence, clinical/billing/writeback behavior, and live integrations out of scope.

## Why Codex Cannot Decide More Broadly

Persisting real task state to a backend would require decisions that are not yet fully authorized in this branch:

- storage engine and migration boundary;
- tenant/session identity and role binding;
- RBAC/ABAC enforcement;
- audit/access-log persistence;
- event/workflow semantics for task changes;
- EHR/PM writeback rules;
- retention and privacy handling;
- failure modes and retry policy.

Codex cannot infer those decisions safely for a healthcare workflow.

## Safe Implementation Fallback

Implement only browser-local synthetic task-state persistence:

- store recognized synthetic M07 task keys;
- store PHI-safe state labels such as `open` and `locally_reviewed`;
- store no patient labels, names, MRNs, DOBs, addresses, phone/email, payer IDs, chart IDs, claim IDs, diagnosis text, medication text, billing text, clinical free text, AI output, secrets, tokens, payload snippets, or external IDs;
- use browser local storage only for the synthetic demo state;
- ignore unknown task keys without echoing raw unknown values;
- keep all high-risk actions disabled;
- keep backend/database/API/audit/event/workflow/writeback behavior blocked.

## Recommended Decision Options

1. **Recommended: Browser-local synthetic task-state persistence only.** Allow local storage of recognized synthetic task keys and local review-state labels. No backend, API, database, audit, RBAC, event, workflow, writeback, messaging, clinical, billing, infection-control, AI, or production behavior.
2. Backend synthetic task persistence. Blocked until storage, tenant/session, auth/RBAC, audit, retention, and failure behavior are explicitly specified.
3. Real clinical task persistence. Blocked until PHI, auth/RBAC, audit, workflow, EHR/PM writeback, privacy, retention, and safety controls are approved.

## Recommended Option

Option 1.

## Status

Resolved with Option 1. This SPEC_GAP authorizes browser-local synthetic M07 task-state persistence only. It does not authorize database persistence, API requests, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical decisioning, billing/coding/claim actions, infection-control automation, AI behavior, or production behavior.
