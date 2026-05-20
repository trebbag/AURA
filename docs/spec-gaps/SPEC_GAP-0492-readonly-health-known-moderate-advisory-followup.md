# SPEC_GAP-0492 - Read-only health known moderate advisory follow-up

## Status
Resolved with Option 1.

## Area / Module
Security / advisory follow-up.

## Source Artifacts
- `pnpm ci:security`
- `docs/generated/build-ledger.md`

## Missing Or Conflicting Detail
The repo has a known moderate advisory that does not fail the high/critical gate.

## Why Codex Cannot Decide
Dependency upgrades are outside this tranche and could affect the stack.

## Safe Implementation Fallback
Record the advisory as follow-up-only while leaving the high/critical security gate intact.

## Recommended Decision Options
1. Option 1: Track the known moderate advisory without upgrading dependencies.
2. Option 2: Upgrade dependencies now. This is out of scope.
3. Option 3: Ignore security gate output. This is not acceptable.

## Selected Option
Option 1.

## Implementation Boundary
No dependency upgrade, lockfile mutation, or package policy change may be made.
