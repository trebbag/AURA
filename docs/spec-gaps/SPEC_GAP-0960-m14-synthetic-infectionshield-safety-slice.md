# SPEC_GAP-0960: M14 Synthetic InfectionShield Safety Slice

## Area / Module

- M14 - AURA InfectionShield: Outpatient Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools
- Routes:
  - `/app/m14/infectionshield-room-board`
  - `/app/m14/ppe-readiness-panel`
  - `/app/m14/cleaning-task-board`
  - `/app/m14/exposure-reconstruction-graph`
  - `/app/m14/equipment-contamination-queue`

## Source Artifacts

- `AGENTS.md`
- `docs/generated/spec-index.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `apps/web/src/infectionshield-shells.mjs`
- `docs/generated/build-ledger.md`

## Missing Or Conflicting Detail

The source artifacts define M14 routes, layout expectations, metadata references, states, and safety guardrails, but they do not authorize executable infection-control behavior in the current application slice. The current product goal is visible synthetic workflow progress after the 40-route clinic-day readiness loop, not live infection-risk screening, direct-rooming, room release, cleaning verification, contact-time timers, exposure reconstruction, patient instructions, audit writes, event emission, API integration, or infection-control policy override behavior.

## Why Codex Cannot Decide

Executable M14 behavior would affect safety-sensitive outpatient infection-control operations and could influence room/equipment release, patient routing, PPE readiness, exposure review, and staff workflows. Those behaviors require explicit source-backed policy, live integration semantics, role enforcement, audit persistence, human-review requirements, and healthcare safety tests. Implementing them by inference would violate the repo safety boundary.

## Safe Implementation Fallback

Implement a local, synthetic, browser-visible M14 safety workbench only:

- use source-backed M14 routes and screen IDs;
- display fixture-safe labels for synthetic room, PPE, cleaning, exposure, and equipment readiness context;
- show source trace, required safe states, and disabled high-risk action rails;
- connect the M14 review context to the existing 40-route clinic-day workflow as a safety-adjacent slice;
- keep all regulated actions disabled and non-executable;
- preserve `productBehaviorImplemented === false`.

## Decision Options

1. **Synthetic M14 safety slice only.** Build product-facing synthetic M14 views with disabled high-risk controls and no runtime side effects.
2. Implement live M14 infection-control behavior with APIs, RBAC, audit persistence, events, and policy enforcement.
3. Leave M14 as a generic static shell until a later runtime activation tranche.

## Recommended Option

Option 1. It advances meaningful product surface area while preserving healthcare safety boundaries and avoiding inferred infection-control behavior.

## Status

Resolved by selecting Option 1 for the current tranche. Runtime M14 infection-control actions remain blocked until a later explicit SPEC_GAP authorizes concrete implementation details, policy source, role enforcement, audit persistence, integrations, tests, and human-review controls.
