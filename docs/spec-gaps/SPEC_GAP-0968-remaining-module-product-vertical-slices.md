# SPEC_GAP-0968: Remaining Module Product Vertical Slices

## Title

Remaining module product vertical slices using synthetic data only.

## Area / Module

M00, M01, M02, M18, M20, M22, M23, M24, M25, M26, M27, M28, M29, M30, M31, M32, M33, M34, and M35.

## Source Artifacts

- `AGENTS.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `docs/generated/build-ledger.md`
- Existing static shell catalogs for the modules listed above.

## Missing Or Conflicting Detail

The repository has source-backed route/screen shell metadata for these modules, but it does not yet specify full runtime workflows, persistence behavior, integration behavior, authorization enforcement, audit persistence, clinical/billing automation, AI execution, production operational actions, or product-ready backend behavior for them.

## Why Codex Cannot Decide

Implementing live behavior would require source-backed decisions for tenant configuration mutation, identity enforcement, RTLS reads, patient messaging, asset mutation, analytics computation, AI execution, integration calls, database access, rules publishing, supervision sign-off, value-based reporting, security operations, and other regulated or safety-sensitive actions. Those decisions are not authorized in the current product UI recovery lane.

## Safe Implementation Fallback

Implement product-first, browser-visible synthetic vertical slices only:

- render meaningful product surfaces on all five existing source-backed routes for each listed module;
- use fixture-safe synthetic workstream labels and source-backed route/screen metadata only;
- keep source traceability in a secondary drawer;
- keep all high-risk and runtime actions visibly disabled;
- add deterministic smoke coverage proving all outputs are synthetic, PHI-safe, and side-effect free.

## Recommended Decision Options

1. **Synthetic product vertical slices only.** Build reviewable product surfaces using local synthetic labels, route contracts, disabled actions, state packs, and source trace drawers. Do not implement live runtime behavior.
2. Implement selected live runtime behavior for one module. This requires a new module-specific activation SPEC_GAP with authorization, audit, RBAC, persistence, integration, safety, and test detail.
3. Keep these modules as generic source-trace shells. This is safer but does not advance the product UI review goal.

## Recommended Option

Option 1.

## Status

Resolved with Option 1. The current implementation may create synthetic, browser-visible product surfaces for the listed modules only. It must not call APIs, persist data, enforce RBAC/ABAC, create or persist audit records, emit or consume events, route workflows, access databases, write back, call external systems, send patient communications, execute AI, diagnose, order, code, charge, submit claims, determine medical necessity, deny care, or automate infection-control behavior.
