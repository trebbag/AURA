# SPEC_GAP-1036: M07 Dev Task-State Body Size Policy

Area: M07 PreVisit / request body safety

Source artifacts: Existing API dev listener safety patterns.

Missing or conflicting detail: No body-size boundary existed for the new dev-only task-state route.

Safe fallback: Option 1. Limit JSON request bodies to small label-only payloads.

Status: Resolved with Option 1. Oversized bodies fail safely and are not echoed.
