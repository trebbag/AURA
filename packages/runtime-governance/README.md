# @aura/runtime-governance

Metadata-only runtime-governance readiness contracts for AURA ClinicOS.

This package records the `SPEC_GAP-0042` metadata/test-first continuation decision after the first-build static-shell module set reached deterministic harness coverage.

It is not a runtime framework. It does not implement:

- event producers, consumers, middleware, persistence, dead-letter routing, audit projection, replay, or workflow routing;
- RBAC/ABAC enforcement, denied-action decisions, break-glass execution, or consent decisions;
- API handlers, API clients, request transport, retry, idempotency, or response parsing;
- synthetic patient fixture expansion;
- Azure deployment, identity, or infrastructure resources;
- patient communication, EHR/PM writeback, RTLS updates, infection-control actions, care-management actions, billing actions, clinical actions, or AI tool execution.

Use these exports only to keep future build tranches explicit, traceable, and test-gated.
