# SPEC_GAP-0453 - API runtime CI local gate integration

## Status
Resolved with Option 1.

## Area / Module
API runtime / local gate evidence.

## Source Artifacts
- `apps/api/package.json`
- `apps/api/src/api-stubs-smoke.mjs`
- `docs/generated/build-ledger.md`

## Missing Or Conflicting Detail
The handler decision pack needs local gate coverage, but no CI workflow mutation or runtime activation is required.

## Why Codex Cannot Decide
CI settings and branch protection changes require separate approval. Runtime checks must remain package smoke assertions only.

## Safe Implementation Fallback
Extend API smoke coverage and run existing local/package/full gates.

## Recommended Decision Options
1. Option 1: Integrate decision-pack assertions into existing API smoke tests.
2. Option 2: Mutate CI workflows or branch settings now. This is out of scope.
3. Option 3: Do not add gate coverage. This weakens the decision pack.

## Selected Option
Option 1.

## Implementation Boundary
No GitHub settings mutation, workflow rewrite, dependency upgrade, or runtime test target may be added.
