<!-- Design handoff for current synthetic product UI. Do not treat these docs as runtime behavior authority. -->
# AURA ClinicOS Design Handoff Product Brief

Updated: 2026-05-28

## What The App Does

AURA ClinicOS is a synthetic, product-facing outpatient clinic operating-system prototype for NP-led and NP-heavy primary-care organizations. The current app now presents full-module synthetic product UI surfaces for all 36 source-backed AURA modules and 180 routes, with source traceability preserved in secondary developer drawers and review panels.

Current implemented frontend scope is a synthetic browser-visible product UI inventory: 36 modules, 180 screens, and 180 source-backed routes. The screens use local synthetic state, product-first layouts, module-specific cards, readiness/status chips, disabled-action rails, and source trace drawers. They do not call live APIs, persist data, enforce permissions, run clinical or billing workflows, send patient communications, execute AI behavior, or perform writeback.

## Primary Users And Personas

- Clinic owner/operator: needs visibility into readiness, access, capacity, revenue integrity, quality, safety, and staff execution without unsafe automation.
- Nurse practitioner: needs decision-ready visit context, handoff clarity, source-linked evidence, and protected time for clinical decision-making.
- Medical assistant: needs pre-visit, rooming, handoff, queue, and task clarity with escalation paths.
- Front desk / registration staff: needs identity, consent, scheduling, payment/estimate, intake, and readiness signals without clinical or billing overreach.
- Revenue cycle and payer operations staff: needs eligibility, estimates, authorization, charge-readiness, denial-prevention, and payer-rule review surfaces with human approval.
- Quality / care management lead: needs care-gap, outcomes, HEDIS/STARS/MIPS, TCM/CCM/RPM, and panel opportunity visibility.
- Medical director / supervising physician: needs chart-review, supervision, governance, credentialing, and safety review views.
- Security/compliance/admin staff: needs tenant, access, audit, AI governance, integration, data retention, downtime, and security-operation review surfaces.

## Main Jobs To Be Done

- Orient a clinic team around work that must happen before, during, and after outpatient visits.
- Make every product UI workflow source-traceable to module IDs, screen IDs, route paths, OpenAPI operations, events, RBAC roles, and test references without letting source metadata dominate the main viewport.
- Show realistic synthetic operational state for high-risk domains while keeping executable behavior disabled until runtime behavior is explicitly approved.
- Help designers refine the complete product surface without asking them to decide backend, permission, clinical, billing, audit, AI, or integration behavior.
- Preserve the Pre-Visit OS operating principle: staff complete all possible preparation before the NP enters, unresolved items have ownership and escalation, and the NP starts at decision-making rather than discovery.

## Tone / Brand Adjectives

- Clinical-grade
- Operationally precise
- Calm under pressure
- Trustworthy
- Source-grounded
- Human-review-first
- Modern enterprise healthcare
- Dense but readable
- Safety-aware
- Commercially credible

## Commercial / Product Quality Expectations

- Designs must support high-density operational work without becoming a decorative dashboard.
- Every screen must leave room for source references, disabled-state explanations, audit visibility, and human-review controls.
- Healthcare, billing, payer, AI, privacy, and infection-control surfaces must avoid product-readiness overclaims.
- All mock content must be synthetic and non-PHI. Use labels, counts, statuses, source IDs, and safe scenario names instead of patient-like records.
- Future production design must be accessible, keyboard navigable, responsive, role-aware, and clear about unavailable or disabled actions.
- Figma should refine visual hierarchy, interaction design, responsive behavior, accessibility, density, component variants, and cross-module navigation, but must not decide backend contracts, database schema, permissions, clinical logic, billing logic, audit behavior, integration behavior, AI behavior, or security controls.

## Source Inventory Used

- Static shell catalogs exported from `apps/web/src/index.mjs`.
- Generated source inventory in `docs/generated/spec-index.md`.
- Frontend component registry at `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Component_Registry_v6_1.json`.
- Repo safety and product boundaries in `AGENTS.md`.

## Current Traceability Counts

- Modules: 36
- Screens/routes: 180
- OpenAPI operation metadata references surfaced in shells: 1278
- Event metadata references surfaced in shells: 210
- RBAC role/permission labels surfaced in shells: 19
- Shell component names referenced: 27

## First End-to-End Synthetic Clinic Workflow

The current design priority is no longer only the global shell inventory. The first reviewable workflow is now the fifteen-route synthetic clinic workflow across M07 PreVisit, M16 Rooming, and M17 NP Cockpit:

- Milestone 1: stabilized M07/M16/M17 baseline with all fifteen routes rendering source-backed synthetic workbench surfaces.
- Milestone 2: design/Figma-ready workflow handoff with route continuity, states, disabled actions, and safe data examples.
- Milestone 3: first end-to-end synthetic clinic workflow from PreVisit preparation to Rooming review to NP review.

This workflow uses synthetic visit labels only, such as `Synthetic Visit A`, `Reference Site 01`, `MA Pod 1`, `NP Owner`, `readiness_yellow`, `human_review_required`, and `auditRef: not_persisted`. It is useful for product/design review, but it still does not persist state, call APIs, enforce RBAC, write audit records, route workflow, write back, send messages, use AI, or perform clinical, billing, order, claim, medical-necessity, or infection-control automation.
