# SPEC_GAP-1048: M07 Dev Task-State Explicit Start

Area: M07 PreVisit / lifecycle

Source artifacts: Existing API dev listener lifecycle patterns.

Missing or conflicting detail: Start lifecycle for the new dev listener was not specified.

Safe fallback: Option 1. The listener starts only when `start()` is explicitly called.

Status: Resolved with Option 1. Importing the package starts no server and exposes no route.
