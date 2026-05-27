# SPEC_GAP-1033: M07 Dev Task-State Route Contract

Area: M07 PreVisit / route contract

Source artifacts: Existing dev health/dashboard listener contracts and M07 synthetic task-state runtime.

Missing or conflicting detail: No source-backed public OpenAPI route exists for synthetic task-state review.

Safe fallback: Option 1. Use one internal dev route: `/__aura/dev/m07/synthetic-task-state`.

Status: Resolved with Option 1. The route is dev-only, source-traceable, and not a production API contract.
