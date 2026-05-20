# SPEC_GAP-0493 - Read-only health stack branch PR packaging

## Status
Resolved with Option 1.

## Area / Module
GitHub / stacked PR packaging.

## Source Artifacts
- `docs/generated/build-ledger.md`
- `AGENTS.md`

## Missing Or Conflicting Detail
The tranche must be packaged as a stacked PR from PR #4 without mutating earlier stack branches.

## Why Codex Cannot Decide
Changing earlier PRs would mix review scopes.

## Safe Implementation Fallback
Use `codex/aura-readonly-health-metadata-api-spree-487` against `codex/aura-api-handler-decision-pack-spree-447`.

## Recommended Decision Options
1. Option 1: Open a draft stacked PR for this tranche only.
2. Option 2: Modify PR #4 directly. This is not requested.
3. Option 3: Target main directly. This would break the current stack.

## Selected Option
Option 1.

## Implementation Boundary
No merge, rebase, branch-protection change, or earlier-PR mutation may be performed unless explicitly required by conflicts.
