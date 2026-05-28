# SPEC_GAP-0476 - Read-only health no idempotency store proof

## Status
Resolved with Option 1.

## Area / Module
API runtime / idempotency guard.

## Source Artifacts
- `docs/spec-gaps/SPEC_GAP-0443-api-audit-idempotency-dependency-matrix.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
Future state-changing handlers require idempotency, but read-only health metadata handlers must not create a store.

## Why Codex Cannot Decide
Idempotency storage affects persistence, tenant isolation, duplicate detection, and audit behavior.

## Safe Implementation Fallback
Keep idempotency deduplication false and do not accept or store keys.

## Recommended Decision Options
1. Option 1: Keep idempotency behavior absent for this read-only tranche.
2. Option 2: Create an idempotency store now. This is blocked.
3. Option 3: Add key parsing without storage. This is unnecessary and out of scope.

## Selected Option
Option 1.

## Implementation Boundary
No idempotency key parser, dedupe cache, table, constraint, or persistence behavior may be added.
