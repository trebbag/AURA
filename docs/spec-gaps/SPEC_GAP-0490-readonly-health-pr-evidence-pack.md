# SPEC_GAP-0490 - Read-only health PR evidence pack

## Status
Resolved with Option 1.

## Area / Module
API runtime / PR evidence.

## Source Artifacts
- `docs/generated/build-ledger.md`
- `apps/api/src/index.mjs`
- `apps/api/src/api-stubs-smoke.mjs`

## Missing Or Conflicting Detail
The stacked PR needs precise evidence that only import-only health metadata handlers were added.

## Why Codex Cannot Decide
Reviewers need clear distinction between import-only handlers and a live API server.

## Safe Implementation Fallback
Update the ledger and PR summary with source traceability, tests, counts, and disabled behavior flags.

## Recommended Decision Options
1. Option 1: Add PR-ready evidence for the narrow health-handler tranche.
2. Option 2: Claim production API readiness. This is not allowed.
3. Option 3: Omit runtime boundary details. This is weaker.

## Selected Option
Option 1.

## Implementation Boundary
PR evidence must not imply live server, production readiness, or broader endpoint activation.
