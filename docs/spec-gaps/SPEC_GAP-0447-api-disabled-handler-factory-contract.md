# SPEC_GAP-0447 - API disabled handler factory contract

## Status
Resolved with Option 1.

## Area / Module
API runtime / disabled handler descriptor contract.

## Source Artifacts
- `apps/api/src/index.mjs`
- `docs/generated/spec-index.md`

## Missing Or Conflicting Detail
The next API review needs a way to reason about future handler families without creating executable handler functions.

## Why Codex Cannot Decide
An actual handler factory would imply runtime invocation, request parsing, response serialization, auth, audit, and product behavior.

## Safe Implementation Fallback
Expose only disabled handler descriptors and operation-family metadata.

## Recommended Decision Options
1. Option 1: Keep disabled handler factory semantics as static descriptors only.
2. Option 2: Create executable handler functions now. This is blocked.
3. Option 3: Omit handler descriptor evidence. This weakens review.

## Selected Option
Option 1.

## Implementation Boundary
No executable handler callbacks, controller classes, router registration, or middleware may be added.
