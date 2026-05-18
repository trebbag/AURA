# SPEC_GAP-0055 - API Runtime Shell Dependency Policy

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M34 Developer Platform, disabled API runtime shell, dependency boundary.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0039-api-runtime-behavior-boundary.md`
- `docs/spec-gaps/SPEC_GAP-0054-api-runtime-dependency-request-boundary-policy.md`

## Missing or conflicting detail
The ledger permits a controlled API runtime-shell tranche, but the sources do not authorize installing or activating runtime dependencies that could imply listeners, endpoint handlers, live request validation, database access, event routing, or product behavior.

## Why Codex cannot decide
Runtime dependency installation can become executable API behavior if bootstrap, routing, auth, audit, validation, or persistence is connected without explicit approval.

## Safe implementation fallback
Record a metadata-only dependency policy in `@aura/api`; install no runtime server dependencies and keep all behavior disabled.

## Decision options
1. Metadata-only dependency policy with no dependency installation.
2. Install dependencies but keep server disabled.
3. Implement executable runtime dependencies and handlers.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `apiRuntimeDependencyDecision` is metadata only. It proves runtime dependencies are not installed or activated and no server, handler, DB, event, workflow, writeback, or product behavior is enabled.
