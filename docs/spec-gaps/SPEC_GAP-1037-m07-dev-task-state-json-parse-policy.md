# SPEC_GAP-1037: M07 Dev Task-State JSON Parse Policy

Area: M07 PreVisit / JSON parsing

Source artifacts: M07 synthetic task-state runtime and API error envelope contract.

Missing or conflicting detail: Invalid JSON handling was not specified for dev-only task-state review.

Safe fallback: Option 1. Return canonical PHI-safe errors for invalid JSON.

Status: Resolved with Option 1. Invalid bodies never echo raw payload text.
