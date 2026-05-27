# SPEC_GAP-0993: M07 Process-Local Store Contract

Area: M07 PreVisit / synthetic task-state runtime foundation

Source artifacts: `aura.m07_visit_prep_task`, `SPEC_GAP-0990`, `apps/web/src/m07-task-state-runtime.mjs`.

Missing or conflicting detail: The source model names task persistence but does not authorize database writes in this tranche.

Safe fallback: Option 1. Use a process-local in-memory synthetic store only.

Status: Resolved with Option 1. Store contents are resettable synthetic labels and are not durable backend persistence.
