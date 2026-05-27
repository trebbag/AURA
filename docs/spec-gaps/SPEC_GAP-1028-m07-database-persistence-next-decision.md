# SPEC_GAP-1028: M07 Database Persistence Next Decision

Area: M07 PreVisit / future persistence

Source artifacts: `aura.m07_visit_prep_task` and runtime blockers.

Missing or conflicting detail: Future database-backed synthetic task persistence needs explicit tenant/auth/audit/idempotency rules.

Safe fallback: Option 1. Record database persistence as the next possible decision, not current implementation.

Status: Resolved with Option 1. No SQL migration or repository layer is added in this tranche.
