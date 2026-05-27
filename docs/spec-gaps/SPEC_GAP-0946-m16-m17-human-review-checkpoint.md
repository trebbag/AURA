# SPEC_GAP-0946 - M16/M17 Human Review Checkpoint

## Status
Resolved with Option 1.

## Area / Module
M16 Rooming and M17 NP Cockpit checkpoint.

## Source Artifacts
- `docs/generated/build-ledger.md`
- `apps/web/src/rooming-shells-smoke.mjs`
- `apps/web/src/np-cockpit-shells-smoke.mjs`

## Safe Implementation Fallback
Stop after synthetic M16/M17 UI, tests, browser verification, design handoff updates, healthcare-safety review, and ledger evidence.

## Recommended Decision Options
1. Option 1: Stop for review before any live M16/M17 behavior.
2. Option 2: Continue into live rooming or NP cockpit runtime behavior. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
A later explicit SPEC_GAP is required before live M16 rooming, M17 NP Cockpit behavior, persistence, API wiring, RBAC/ABAC enforcement, audit persistence, event/workflow behavior, EHR/PM writeback, patient communication, AI output, clinical decisioning, billing/coding/claim behavior, infection-control automation, or broader runtime integrations.
