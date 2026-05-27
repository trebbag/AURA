# SPEC_GAP-0935 - M16 Smoke Coverage

## Status
Resolved with Option 1.

## Area / Module
M16 Rooming smoke tests.

## Source Artifacts
- `apps/web/src/rooming-shells-smoke.mjs`
- `apps/web/src/m16-m17-synthetic-workflows.mjs`

## Safe Implementation Fallback
Add deterministic smoke assertions for route count, source-backed routes, unknown-screen safety, disabled actions, fixture hygiene, side-effect flags, and validation helpers.

## Recommended Decision Options
1. Option 1: Add metadata-only smoke coverage for the M16 workbench.
2. Option 2: Add product behavior tests for unimplemented live rooming behavior. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
Tests must prove non-execution and fixture hygiene, not assert live clinical or operational behavior.
