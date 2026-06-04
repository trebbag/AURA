# SPEC_GAP-1181: Audit Persistence Migration Readiness Decision

Status: Resolved

## Area

Runtime transition checkpoint 90: migration readiness before audit/access-log persistence.

## Source artifacts

- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `docs/spec-gaps/SPEC_GAP-1174-audit-persistence-implementation-decision.md`

## Gap

The SQL source defines audit object labels, but the repo does not authorize a migration file, migration scaffold, repository adapter, live database connection, audit record writes, access-log writes, retention jobs, redaction jobs, or rollback behavior.

## Decision

Option 1 is selected: metadata-only audit migration readiness packet.

Blocked in this tranche: audit SQL migration, SQL generation, SQL execution, audit writes, access-log writes, live database access, retention/redaction jobs, and production behavior.

## Safe fallback

Keep `aura.audit_log` and related audit tables as source labels only.
