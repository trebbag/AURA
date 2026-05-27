# SPEC_GAP-0956 - Human Review Before Runtime Expansion

## Status
Resolved with Option 1.

## Area / Module
M07/M16/M17 first synthetic workflow checkpoint.

## Source Artifacts
- `docs/generated/build-ledger.md`
- `docs/design-handoff/figma-prompt.md`
- `apps/web/src/m07-m16-m17-synthetic-clinic-workflow.mjs`

## Safe Implementation Fallback
Stop for human review after the first end-to-end synthetic clinic workflow is verified.

## Recommended Decision Options
1. Option 1: Stop for review and design/Figma handoff before expanding runtime behavior.
2. Option 2: Continue into persistence, live API wiring, rooming completion, NP decision support, audit persistence, workflow routing, or integrations. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
A later explicit SPEC_GAP is required before runtime expansion, live integrations, persistence, RBAC/ABAC enforcement, audit persistence, event/workflow behavior, EHR/PM writeback, patient communication, AI behavior, clinical decisioning, billing/coding/claim behavior, infection-control automation, or production claims.
