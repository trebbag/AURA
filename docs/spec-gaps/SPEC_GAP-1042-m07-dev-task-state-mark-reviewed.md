# SPEC_GAP-1042: M07 Dev Task-State Mark Reviewed

Area: M07 PreVisit / local task state

Source artifacts: M07 process-local idempotent `mark_reviewed` contract.

Missing or conflicting detail: HTTP action mapping for synthetic review marking was not defined.

Safe fallback: Option 1. `POST` can invoke `mark_reviewed` for recognized synthetic task keys only.

Status: Resolved with Option 1. The action is process-local and non-durable.
