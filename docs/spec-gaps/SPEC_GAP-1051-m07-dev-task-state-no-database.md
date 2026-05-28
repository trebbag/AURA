# SPEC_GAP-1051: M07 Dev Task-State No Database

Area: M07 PreVisit / persistence blocker

Source artifacts: `aura.m07_visit_prep_task` and Spree 991-1030.

Missing or conflicting detail: Database persistence requires tenant, auth, audit, migration, rollback, and idempotency decisions.

Safe fallback: Option 1. Keep state process-local only.

Status: Resolved with Option 1. No SQL migration, repository, database client, or durable persistence is authorized.
