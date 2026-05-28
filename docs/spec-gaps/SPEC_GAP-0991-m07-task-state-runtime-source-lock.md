# SPEC_GAP-0991: M07 Task-State Runtime Source Lock

Area: M07 PreVisit / synthetic task-state runtime foundation

Source artifacts: `AGENTS.md`, `aura.m07_visit_prep_task`, M07 frontend screen catalog, M07 synthetic fixtures, `SPEC_GAP-0990`.

Missing or conflicting detail: Prior work allowed browser-local synthetic task state but did not authorize a server-side process-local runtime foundation.

Safe fallback: Option 1. Lock the source artifacts and implement import-only synthetic task-state metadata and handlers only.

Status: Resolved with Option 1. No database, API listener, auth enforcement, audit persistence, event, workflow, writeback, or product behavior is authorized.
