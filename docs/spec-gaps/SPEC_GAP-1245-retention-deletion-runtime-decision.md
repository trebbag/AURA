# SPEC_GAP-1245: Retention and Deletion Runtime Decision

Status: Resolved

## Area

Production readiness queue item 153.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1_1_PATCHED.sql`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`

## Gap

Retention and deletion runtime requires retention classes, deletion workflows, legal hold, restore checks, tenant isolation, approval rules, redaction, and audit persistence. Current source artifacts do not authorize retention/deletion runtime.

## Decision

Option 1 is selected: Retention and deletion runtime decision metadata only.

The work may define prerequisites and future gates, but it must not delete records, apply legal holds, run retention jobs, or perform restore checks.

## Safe Fallback

Keep retention/deletion runtime as blocked privacy/security readiness evidence with future approval and audit gates.

## Blocked Runtime Behavior

No retention job, deletion job, legal hold application, restore check, data purge, database access, audit write, event emission, workflow routing, external call, PHI processing, or production behavior is authorized.
