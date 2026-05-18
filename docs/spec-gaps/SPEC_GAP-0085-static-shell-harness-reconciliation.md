# SPEC_GAP-0085 - Static Shell Harness Reconciliation

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
Static shell test harness for M05, M06, M09, M10, and M12.

## Source artifacts reviewed
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0074-next-static-shell-expansion-readiness.md`
- `docs/spec-gaps/SPEC_GAP-0075-m05-panel-static-shell-readiness.md`
- `docs/spec-gaps/SPEC_GAP-0077-m06-access-static-shell-readiness.md`
- `docs/spec-gaps/SPEC_GAP-0079-m09-records-static-shell-readiness.md`
- `docs/spec-gaps/SPEC_GAP-0081-m10-medication-sentinel-static-shell-readiness.md`
- `docs/spec-gaps/SPEC_GAP-0083-m12-auth-static-shell-readiness.md`

## Missing or conflicting detail
The existing deterministic shell harness did not include the five newly selected static-shell modules.

## Why Codex cannot decide
Harness coverage must remain source-traceable and cannot infer runtime behavior from the presence of routes.

## Safe implementation fallback
Register only static metadata catalogs, route counts, RBAC/test counts, and disabled-boundary assertions.

## Decision options
1. Static harness reconciliation only.
2. Add runtime E2E/product tests.
3. Enable shell actions.

## Recommended option
Option 1.

## Resolution
Adopt option 1. The harness may include M05, M06, M09, M10, and M12 static catalogs and disabled-boundary checks; product behavior remains disabled.

