# SPEC_GAP-1195: Database Migration Harness Decision

Status: Resolved

## Area

Production readiness queue item 103.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/spec-gaps/SPEC_GAP-1194-database-platform-decision.md`

## Gap

A migration harness requires a selected platform, migration runner, dry-run policy, rollback probe, and schema-diff checks. Those implementation details are not yet approved.

## Decision

Option 1 is selected: migration-harness decision metadata only.

The work may define required harness capabilities and block executable migration work until a platform-specific child SPEC_GAP is approved.

## Safe Fallback

Do not create migration files or execute SQL in this tranche.

## Blocked Runtime Behavior

No migration runner, SQL generation, SQL execution, live database connection, schema mutation, or production database behavior is authorized.
