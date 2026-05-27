<!-- Generated design handoff from current static shell catalogs and source-trace metadata. Do not treat these docs as runtime behavior authority. -->
# AURA ClinicOS Design Handoff Product Brief

Generated: 2026-05-21

## What The App Does

AURA ClinicOS is a source-traceable outpatient clinic operating-system scaffold for NP-led and NP-heavy primary-care organizations. The current app presents static module shells for the AURA v6.1 module registry so reviewers can see the intended operational surfaces, route structure, source references, disabled boundaries, and future workflow areas without activating product behavior.

Current implemented frontend scope is a static shell inventory: 36 modules, 180 screens, and 180 source-backed routes. The shell surfaces are review scaffolds only. They do not call live APIs, persist data, enforce permissions, run clinical or billing workflows, send patient communications, execute AI behavior, or perform writeback.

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
- Make every future workflow source-traceable to module IDs, screen IDs, route paths, OpenAPI operations, events, RBAC roles, and test references.
- Show disabled shell states for high-risk domains before runtime behavior is approved.
- Help designers understand the complete product surface without asking them to decide backend, permission, clinical, billing, audit, AI, or integration behavior.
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
- Figma should refine visual hierarchy and interaction design, but must not decide backend contracts, database schema, permissions, clinical logic, billing logic, audit behavior, integration behavior, or security controls.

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
