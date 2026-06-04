# SPEC_GAP-1174: Audit Persistence Implementation Decision

Status: Resolved

## Area

Runtime transition checkpoint 83: prerequisites before any persisted audit log, access log, denied-action audit write, audit route activation, audit export, retention job, redaction job, or audit database behavior.

## Source artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/roadmap/CURRENT_ACTIVE_BUILD.md`
- `docs/spec-gaps/SPEC_GAP-1153-rbac-audit-runtime-predecision.md`
- `docs/spec-gaps/SPEC_GAP-1154-dev-route-rbac-audit-metadata-hardening.md`
- `docs/spec-gaps/SPEC_GAP-1173-rbac-enforcement-implementation-decision.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`

## Gap

The SQL source defines audit-related storage labels including `aura.audit_log`, `aura.m01_audit_log`, `aura.m23_ai_audit_log`, and `aura.m35_audit_export`, and OpenAPI defines disabled `/audit` descriptors across source-backed modules. However, the repository still does not authorize executable audit persistence, access-log persistence, denied-action audit writes, audit route reads, audit exports, retention jobs, redaction jobs, live database access, SQL execution, RBAC enforcement, or production audit behavior.

The current runtime-adjacent dev routes return `auditRef: not_persisted`. They do not create audit records, write access logs, persist audit or access-log records, read audit records, export audit records, run retention/redaction jobs, or execute database behavior.

## Decision

Option 1 is selected: add a metadata-only audit persistence implementation decision packet.

The decision packet may:

- summarize source-backed audit SQL object labels;
- summarize source-backed `/audit` OpenAPI descriptors;
- list audit/access-log storage prerequisites;
- list retention and redaction prerequisites;
- list tenant-isolation and actor-correlation prerequisites;
- list audit failure-mode prerequisites;
- expose PHI-safe labels and counts;
- validate that all persistence and audit route activation flags remain false.

Blocked in this tranche:

- audit record creation;
- audit record writes;
- audit record reads;
- audit/access-log persistence;
- access-log writes;
- denied-action audit writes;
- audit route activation;
- audit exports;
- retention jobs;
- redaction jobs;
- live database access;
- SQL generation or execution;
- token validation;
- RBAC/ABAC enforcement;
- production route exposure;
- clinical, billing, writeback, messaging, AI, infection-control, or product behavior.

## Safe fallback

Keep all runtime-adjacent routes and import-only handlers returning `auditRef: not_persisted`. Keep audit-related SQL objects and OpenAPI `/audit` routes as source-backed labels only. A later explicit SPEC_GAP must authorize concrete audit storage, redaction, retention, tenant isolation, failure mode, RBAC, and healthcare-safety behavior before any executable audit persistence exists.
