# SPEC_GAP-0474 - Read-only health no auth RBAC enforcement proof

## Status
Resolved with Option 1.

## Area / Module
API runtime / auth and RBAC guard.

## Source Artifacts
- `docs/spec-gaps/SPEC_GAP-0442-api-auth-rbac-dependency-matrix.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
Health handlers may expose role metadata labels, but enforcement is not approved.

## Why Codex Cannot Decide
Live authorization requires identity, tenant, consent, break-glass, denial, and audit rules.

## Safe Implementation Fallback
Return permissions metadata that explicitly says enforcement is not active.

## Recommended Decision Options
1. Option 1: Keep auth/RBAC disabled and visible in metadata.
2. Option 2: Enforce auth/RBAC now. This is blocked.
3. Option 3: Hide auth status. This weakens safety review.

## Selected Option
Option 1.

## Implementation Boundary
No identity call, token parsing, role evaluation, deny decision, consent evaluation, or break-glass behavior may be implemented.
