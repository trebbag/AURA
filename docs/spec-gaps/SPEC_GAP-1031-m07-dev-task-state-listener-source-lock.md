# SPEC_GAP-1031: M07 Dev Task-State Listener Source Lock

Area: M07 PreVisit / dev-only synthetic task-state listener

Source artifacts: `AGENTS.md`, `apps/api/src/m07-synthetic-task-state-runtime.mjs`, M07 synthetic task-state fixtures, and Spree 991-1030.

Missing or conflicting detail: The prior process-local runtime was import-only and did not authorize HTTP exposure.

Safe fallback: Option 1. Lock the source artifacts and expose only one explicitly started localhost dev route for synthetic task-state review.

Status: Resolved with Option 1. No production route, database persistence, auth enforcement, audit persistence, event emission, workflow routing, writeback, messaging, clinical, billing, infection-control, AI, or product behavior is authorized.
