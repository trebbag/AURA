# SPEC_GAP-1072: M07 DB Source Column Inventory

Area: M07 PreVisit / SQL source mapping

Source artifacts: Inventory the 30 source columns on `aura.m07_visit_prep_task` as PHI-safe labels.

Missing or conflicting detail: Column existence does not authorize writing synthetic task state into the database.

Safe fallback: Option 1. Publish column labels and mapping status only.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
