# SPEC_GAP-0060 - API Auth Audit Idempotency Preview Integration

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M01 Trust, M26 Data, M34 Developer Platform, API governance preview.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0051-rbac-abac-side-effect-free-evaluation-contract.md`
- `docs/spec-gaps/SPEC_GAP-0052-audit-envelope-side-effect-free-preview-contract.md`
- `docs/spec-gaps/SPEC_GAP-0054-api-runtime-dependency-request-boundary-policy.md`

## Missing or conflicting detail
The sources do not authorize live authorization enforcement, audit persistence, or idempotency deduplication in API runtime.

## Why Codex cannot decide
These controls affect real access, audit evidence, and repeated writes.

## Safe implementation fallback
Compose governance labels as non-authoritative metadata only.

## Decision options
1. Side-effect-free governance preview composition.
2. Synthetic-only middleware simulation.
3. Runtime auth/audit/idempotency middleware.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `previewApiGovernanceForOperation` reports non-authoritative preview labels and performs no enforcement, audit creation, deduplication, routing, or product behavior.
