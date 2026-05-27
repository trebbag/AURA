# SPEC_GAP-1032: M07 Dev Task-State Listener Activation

Area: M07 PreVisit / dev-only listener activation

Source artifacts: Spree 991-1030 runtime foundation and existing API dev listener patterns.

Missing or conflicting detail: Whether the M07 synthetic task-state handler may be reached over an explicitly started local HTTP listener.

Safe fallback: Option 1. Allow localhost-only dev listener activation through an explicit `start()` call.

Status: Resolved with Option 1. The listener must not start on import and must not authorize production or cloud exposure.
