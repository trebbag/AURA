# SPEC_GAP-0105 - Static Shell Harness Reconciliation for M17-M21

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
Static shell test harness for M17, M18, M19, M20, and M21.

## Source artifacts reviewed
- `docs/generated/build-ledger.md`
- M17-M21 static shell SPEC_GAPs
- `packages/test-harness/src/index.mjs`

## Missing or conflicting detail
The deterministic shell harness needed coverage for the new static-shell catalogs without implying runtime behavior.

## Why Codex cannot decide
Harness coverage must remain metadata-only and source-traceable.

## Safe implementation fallback
Register only static catalogs, route counts, RBAC/test counts, and disabled-boundary assertions.

## Decision options
1. Static harness reconciliation only.
2. Runtime product tests.
3. Enable shell actions.

## Recommended option
Option 1.

## Resolution
Adopt option 1. The harness may include M17, M18, M19, M20, and M21 static catalogs and disabled-boundary checks; product behavior remains disabled.

