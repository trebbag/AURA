# SPEC_GAP-0957 - Product-Grade Synthetic Workflow UI Correction

## Status
Resolved with Option 1.

## Area / Module
M07 PreVisit, M16 Rooming, and M17 NP Cockpit first synthetic clinic workflow.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/design-handoff/figma-prompt.md`
- `docs/design-handoff/screen-inventory.md`
- `apps/web/app/m07-operational-slice-client.js`
- `apps/web/app/m16-rooming-workbench-client.js`
- `apps/web/app/m17-np-cockpit-client.js`
- `apps/web/app/synthetic-handoff-bridge-client.js`
- `apps/web/app/synthetic-clinic-workflow-rail.js`

## Missing Or Conflicting Detail
The first synthetic workflow route set was safe and traceable, but the browser-visible experience over-emphasized source/debug metadata, long runtime-boundary text, and implementation controls. That made the screenshots look like an internal scaffold rather than a clinic operations product surface.

## Why Codex Cannot Decide Product Behavior
The repository still does not authorize persistence, live APIs, RBAC/ABAC enforcement, audit persistence, event/workflow behavior, writeback, patient messaging, AI output, clinical decisioning, billing/coding behavior, claims, medical necessity, orders, or infection-control automation. A product-grade visual correction can improve information architecture and reviewability, but cannot invent executable workflow behavior.

## Safe Implementation Fallback
Keep the existing synthetic data model and disabled runtime boundaries, but make the primary view clinic-facing:

- use route names instead of screen IDs in main navigation;
- make the hero copy operational and concise;
- show synthetic review boundaries as compact notices;
- collapse source trace and implementation-control details behind explicit review drawers;
- preserve data attributes, source references, disabled action rails, and smoke coverage.

## Recommended Decision Options
1. Option 1: Correct the UI presentation to be product-review-grade while keeping all behavior synthetic-only and non-executable.
2. Option 2: Activate live runtime behavior to make the screens feel more realistic. This is blocked until future explicit SPEC_GAPs authorize runtime implementation.

## Selected Option
Option 1.

## Implementation Boundary
This correction changes presentation, information architecture, and review copy only. It does not add persistence, live APIs, auth/RBAC enforcement, audit persistence, event emission, workflow routing, writeback, patient messaging, AI behavior, clinical decisions, billing/coding/claim actions, medical necessity determinations, orders, or infection-control automation.
