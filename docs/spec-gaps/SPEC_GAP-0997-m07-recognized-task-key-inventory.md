# SPEC_GAP-0997: M07 Recognized Task-Key Inventory

Area: M07 PreVisit / synthetic task inventory

Source artifacts: M07 synthetic task fixtures and process-local runtime policy.

Missing or conflicting detail: The runtime needed an allowlist for synthetic task keys.

Safe fallback: Option 1. Recognize only the five synthetic M07 task keys already used by the product UI slice.

Status: Resolved with Option 1. Unknown task keys are never inferred into new tasks.
