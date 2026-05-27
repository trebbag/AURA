# SPEC_GAP-1047: M07 Dev Task-State Localhost Binding

Area: M07 PreVisit / host binding

Source artifacts: Existing API dev listener host policies.

Missing or conflicting detail: Allowed host binding for the M07 task-state listener was not specified.

Safe fallback: Option 1. Normalize all unsupported hosts to `127.0.0.1`.

Status: Resolved with Option 1. No public interface or cloud exposure is authorized.
