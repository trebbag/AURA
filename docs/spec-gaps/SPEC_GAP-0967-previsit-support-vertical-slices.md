# SPEC_GAP-0967: PreVisit Support Vertical Slices

## Status

Resolved - Option 1 selected on 2026-05-26.

## Area / Module

- M05 AURA Panel
- M06 AURA Access
- M09 AURA Records
- M10 AURA Medication Sentinel
- M12 AURA Auth

## Source Artifacts

- `AGENTS.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `apps/web/src/m07-synthetic-previsit-slice.mjs`
- `apps/web/src/panel-shells.mjs`
- `apps/web/src/access-shells.mjs`
- `apps/web/src/records-shells.mjs`
- `apps/web/src/medication-sentinel-shells.mjs`
- `apps/web/src/auth-shells.mjs`
- `docs/generated/build-ledger.md`

## Missing Or Conflicting Detail

The source artifacts define five routes for each module and the required static safety boundaries, but they do not authorize live panel outreach, scheduling, visit-type classification, external record retrieval, ADT feed consumption, outside-document summarization, medication reconciliation, PDMP lookup, refill synchronization, payer-rule evaluation, prior authorization submission, referral tracking, medical-necessity determination, denial prevention, persistence, audit writes, APIs, events, workflow routing, writeback, patient communication, AI, clinical decisions, billing/coding/claim actions, or product-runtime behavior.

## Why Codex Cannot Decide

These behaviors are operational, clinical, payer, medication-safety, privacy, and revenue-sensitive. Implementing them would require explicit product, clinical, payer, RBAC, audit, integration, and healthcare-safety decisions that are not present in the approved scope.

## Safe Implementation Fallback

Implement product-facing, browser-visible synthetic vertical slices only:

- M05 Panel panel-risk, outreach, recall, no-show, and value-based opportunity labels.
- M06 Access schedule, capacity, visit-type, slot-template, and continuity labels.
- M09 Records retrieval, ADT, outside-document, missing-data, and provenance labels.
- M10 Medication Sentinel medication-review, fill-history, formulary, PDMP, and refill labels.
- M12 Auth payer-rule, authorization, referral, medical-necessity, and denial-prevention labels.

All data remains fixture-safe and in-memory. Developer traceability remains available but secondary. High-risk actions remain disabled and non-executable.

## Decision Options

1. Build synthetic product vertical slices only, with local UI interaction and disabled high-risk controls.
2. Activate one live runtime area with explicit authorization and full safety controls.
3. Pause product UI work and return to static source-trace expansion.

## Recommended Option

Option 1.

## Resolution

Option 1 implemented. The PreVisit support continuation deepens M05, M06, M09, M10, and M12 with product-first synthetic vertical slices and side-effect-free validation. No live runtime behavior was activated.
