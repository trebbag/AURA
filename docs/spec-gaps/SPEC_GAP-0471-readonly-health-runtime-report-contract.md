# SPEC_GAP-0471 - Read-only health runtime report contract

## Status
Resolved with Option 1.

## Area / Module
API runtime / report contract.

## Source Artifacts
- `apps/api/src/index.mjs`
- `apps/api/src/api-stubs-smoke.mjs`

## Missing Or Conflicting Detail
The first handler tranche needs a deterministic report for review and CI evidence.

## Why Codex Cannot Decide
Without a report, review would need to infer whether broader runtime behavior was activated.

## Safe Implementation Fallback
Expose a side-effect-free report with counts, positive and negative examples, forbidden export evidence, and safety flags.

## Recommended Decision Options
1. Option 1: Add a read-only health runtime report and validator.
2. Option 2: Add runtime observability or logs. This is out of scope.
3. Option 3: Use PR text only. This is weaker than code-level evidence.

## Selected Option
Option 1.

## Implementation Boundary
The report reads static metadata only and creates no logs, metrics, audit records, or telemetry.
