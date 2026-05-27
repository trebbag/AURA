# SPEC_GAP-1045: M07 Dev Task-State Unknown Key Redaction

Area: M07 PreVisit / redaction

Source artifacts: M07 process-local unknown-key handling.

Missing or conflicting detail: Unknown task key output over HTTP was not specified.

Safe fallback: Option 1. Return safe error codes without echoing raw task keys.

Status: Resolved with Option 1. Patient-like values are never echoed.
