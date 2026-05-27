# SPEC_GAP-0959: Synthetic Clinic-Day Readiness Expansion

## Title

Synthetic clinic-day readiness expansion across M03, M08, M11, M13, and M19

## Area / Module

M03 Readiness Graph, M08 FrontDesk, M11 RevCycle, M13 QualityGuard, M19 Command Center, and the existing M07/M16/M17 synthetic workflow.

## Source Artifacts

- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/design-handoff/route-map.md`
- `docs/design-handoff/screen-inventory.md`
- `apps/web/src/m07-m16-m17-synthetic-clinic-workflow.mjs`
- `apps/web/src/m07-synthetic-previsit-slice.mjs`
- Existing static shell catalogs for M03, M08, M11, M13, and M19.

## Missing Or Conflicting Detail

The source artifacts define the module routes, shell metadata, screen IDs, route paths, source trace references, and disabled future actions. They do not yet define executable workflow behavior, persisted clinic-day state, live readiness calculations, identity verification, eligibility checks, revenue actions, quality calculations, command-center optimization, audit persistence, RBAC enforcement, workflow routing, patient messaging, writeback, or live integration behavior.

## Why Codex Cannot Decide

Activating any live behavior would require product, safety, authorization, audit, persistence, integration, and healthcare compliance decisions that are not yet resolved. Inventing those decisions would violate the AURA no-invention rule and the regulated-product safety boundaries.

## Safe Implementation Fallback

Implement a local, synthetic, browser-visible clinic-day readiness expansion only. The implementation may show source-backed route context, synthetic visit labels, owner role labels, readiness labels, blocker labels, due-window labels, module IDs, screen IDs, route paths, source references, and disabled-action labels. It must keep all regulated and runtime behavior disabled.

## Recommended Decision Options

1. **Option 1: Synthetic clinic-day readiness expansion only.** Add product-facing local synthetic surfaces for M03, M08, M11, M13, and M19, linked to the existing M07/M16/M17 workflow. No runtime behavior.
2. **Option 2: Implement executable clinic-day workflow.** Requires persistence, authorization, audit, integration, workflow routing, healthcare safety decisions, and a separate activation SPEC_GAP.
3. **Option 3: Pause for design only.** Update Figma/design handoff without changing browser-visible surfaces.

## Recommended Option

Option 1.

## Status

Resolved in favor of Option 1. This tranche is synthetic, local, source-backed, and browser-visible only. It does not add persistence, live APIs, auth/RBAC enforcement, audit persistence, event emission, workflow routing, writeback, patient messaging, AI behavior, clinical decisions, orders, billing/coding/claim actions, medical necessity determinations, infection-control automation, optimization/autopilot behavior, or product-readiness claims.

