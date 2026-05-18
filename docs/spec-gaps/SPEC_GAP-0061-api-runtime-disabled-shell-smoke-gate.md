# SPEC_GAP-0061 - API Runtime Disabled Shell Smoke Gate

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M34 Developer Platform, API shell safety tests.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `apps/api/src/api-stubs-smoke.mjs`

## Missing or conflicting detail
The disabled API shell needs a deterministic gate proving no active runtime behavior exists.

## Why Codex cannot decide
Without a smoke gate, future runtime edits could accidentally activate handlers, listeners, DB access, audit persistence, events, or workflows.

## Safe implementation fallback
Add deterministic smoke metadata and assertions for disabled behavior.

## Decision options
1. Disabled-shell smoke gate.
2. Framework-specific runtime tests.
3. Active endpoint smoke tests.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `apiRuntimeDisabledShellSmokeGate` proves active route count is zero and product behavior remains disabled.
