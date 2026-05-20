# SPEC_GAP-0443 - API audit idempotency dependency matrix

## Status
Resolved with Option 1.

## Area / Module
API runtime / audit and idempotency dependencies.

## Source Artifacts
- `packages/runtime-governance/src/cross-runtime-decision-dossier.mjs`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
State-changing endpoint handlers would need audit persistence and idempotency behavior, but those runtimes are not approved.

## Why Codex Cannot Decide
Audit records, retention, redaction, tenant isolation, idempotency keys, and duplicate-prevention behavior require explicit governance decisions.

## Safe Implementation Fallback
Add static dependency labels proving state-changing handlers remain blocked.

## Recommended Decision Options
1. Option 1: Add audit/idempotency dependency metadata only.
2. Option 2: Create audit records or idempotency storage now. This is blocked.
3. Option 3: Allow state changes without audit/idempotency. This is unsafe.

## Selected Option
Option 1.

## Implementation Boundary
No audit records, audit persistence, idempotency stores, duplicate-prevention behavior, or storage writes may be implemented.
