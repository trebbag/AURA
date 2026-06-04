# SPEC_GAP-1194: Database Platform Decision

Status: Resolved

## Area

Production readiness queue item 102.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1_1_PATCHED.sql`

## Gap

The repo allows Azure SQL or Azure Database for PostgreSQL as future data platforms, but the current branch does not contain enough implementation detail to safely select, migrate, or connect to a live database.

## Decision

Option 1 is selected: platform decision packet only.

The packet may compare Azure SQL and Azure Database for PostgreSQL, document tenancy/migration/rollback criteria, and defer final selection to a later architecture decision with implementation evidence.

## Safe Fallback

Keep all database work process-local, synthetic, import-only, or decision-only until a DB platform is explicitly selected.

## Blocked Runtime Behavior

No live database connection, SQL migration, schema creation, query execution, durable persistence, secret handling, or production database behavior is authorized.
