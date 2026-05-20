# SPEC_GAP-0475 - Read-only health no audit persistence proof

## Status
Resolved with Option 1.

## Area / Module
API runtime / audit guard.

## Source Artifacts
- `docs/spec-gaps/SPEC_GAP-0443-api-audit-idempotency-dependency-matrix.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
Health handlers include an envelope `auditRef`, but audit persistence is not approved.

## Why Codex Cannot Decide
Audit storage needs retention, redaction, tenant isolation, idempotency, and persistence decisions.

## Safe Implementation Fallback
Set audit reference metadata to `not_persisted` and keep audit flags false.

## Recommended Decision Options
1. Option 1: Keep audit non-persistent.
2. Option 2: Write audit records now. This is blocked.
3. Option 3: Omit audit status. This weakens future review.

## Selected Option
Option 1.

## Implementation Boundary
No audit record creation, audit table write, audit projection, log persistence, or redaction engine may be added.
