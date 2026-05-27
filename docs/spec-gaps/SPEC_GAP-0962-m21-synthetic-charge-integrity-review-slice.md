# SPEC_GAP-0962: M21 Synthetic Charge Integrity Review Slice

## Status

Resolved - Option 1 selected.

## Area / Module

- Module: M21 - AURA Charge Integrity
- Screens:
  - M21-S01 - ClaimGuard prebill board
  - M21-S02 - Charge candidate queue
  - M21-S03 - Documentation gap panel
  - M21-S04 - Risk-adjustment evidence viewer
  - M21-S05 - Denial learning console
- Routes:
  - `/app/m21/claimguard-prebill-board`
  - `/app/m21/charge-candidate-queue`
  - `/app/m21/documentation-gap-panel`
  - `/app/m21/risk-adjustment-evidence-viewer`
  - `/app/m21/denial-learning-console`

## Source Artifacts

- `AGENTS.md`
- `docs/generated/spec-index.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `apps/web/src/charge-integrity-shells.mjs`
- `apps/web/src/m15-synthetic-careops-slice.mjs`

## Missing Or Conflicting Detail

M21 has source-backed screen, route, OpenAPI, event, RBAC, database-object, backlog, and test-reference metadata. It does not yet have executable rules for claim readiness scoring, charge candidate creation, documentation holds, coding review completion, modifier decisions, medical-necessity finalization, risk-adjustment evidence conclusions, denial root-cause logging, denial fixes, payer submission, claim submission, collections behavior, RBAC enforcement, audit persistence, idempotency, workflow routing, writeback, or revenue-compliance approval paths.

## Why Codex Cannot Decide

Charge integrity is revenue- and compliance-sensitive. Implementing executable behavior without explicit source rules could accidentally finalize codes, charges, medical necessity, risk adjustment, claim submission, payer communication, collections pressure, or denial behavior. AURA safety rules require human approval and auditability for these areas.

## Safe Implementation Fallback

Implement a local, browser-visible synthetic Charge Integrity review surface only. The slice may show source-backed M21 routes, synthetic review labels, owner-role labels, blocker labels, source references, disabled-action labels, PHI-safe state labels, and route-to-route context. It must not score claims, create charges, create documentation holds, complete coding review, determine medical necessity, determine risk adjustment, log denial root cause, submit claims, send payer files, pressure collections, deny care, call APIs, persist audit, write databases, emit events, route workflow, write back, run AI, or implement product behavior.

## Decision Options

1. **Synthetic Charge Integrity review slice only.** Add local synthetic UI and validation evidence for the five M21 routes. Keep all revenue, billing, coding, claim, payer, audit, workflow, and runtime behavior disabled.
2. Implement one executable Charge Integrity lane. This is not safe without detailed rules for billing safety, coding authority, audit, RBAC, idempotency, payer boundaries, and human approval.
3. Leave M21 as generic static shells. This is safe but does not advance the product-facing clinic-day revenue-readiness workflow.

## Recommended Option

Option 1. This gives stakeholders and designers a reviewable revenue-readiness surface connected to the synthetic clinic-day continuity workflow while preserving all billing, coding, claim, payer, and compliance safety boundaries.

## Resolution

Option 1 is selected for this tranche. M21 may become a synthetic, local, non-persistent Charge Integrity review surface across the five existing source-backed routes. All executable revenue-cycle behavior remains blocked until a later explicit SPEC_GAP authorizes the exact runtime behavior, safety controls, tests, audit/RBAC requirements, idempotency rules, and human-review model.
