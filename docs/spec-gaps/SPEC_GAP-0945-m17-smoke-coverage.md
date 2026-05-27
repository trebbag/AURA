# SPEC_GAP-0945 - M17 Smoke Coverage

## Status
Resolved with Option 1.

## Area / Module
M17 NP Cockpit smoke tests.

## Source Artifacts
- `apps/web/src/np-cockpit-shells-smoke.mjs`
- `apps/web/src/m16-m17-synthetic-workflows.mjs`

## Safe Implementation Fallback
Add deterministic smoke assertions for route count, source-backed routes, unknown-screen safety, disabled actions, fixture hygiene, side-effect flags, and validation helpers.

## Recommended Decision Options
1. Option 1: Add metadata-only smoke coverage for the M17 read-only workbench.
2. Option 2: Add product behavior tests for unimplemented live NP cockpit behavior. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
Tests must prove non-execution and fixture hygiene, not assert live clinical, billing, supervision, chart review, or AI behavior.
