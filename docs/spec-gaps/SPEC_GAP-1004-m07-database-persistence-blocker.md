# SPEC_GAP-1004: M07 Database Persistence Blocker

Area: M07 PreVisit / data persistence

Source artifacts: `aura.m07_visit_prep_task`, M07 task-state runtime policy.

Missing or conflicting detail: The SQL object exists, but tenant/auth/audit/idempotency rules for writes are not approved.

Safe fallback: Option 1. Keep task state process-local and synthetic.

Status: Resolved with Option 1. Database persistence remains blocked pending a later explicit SPEC_GAP.
