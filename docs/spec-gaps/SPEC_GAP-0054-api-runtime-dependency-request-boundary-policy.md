# SPEC_GAP-0054 - API Runtime Dependency and Request Boundary Policy

## Status
Resolved - metadata-only API runtime dependency/request boundary policy adopted on 2026-05-18

## Area / module
M34 Developer Platform, API runtime shell prerequisites, OpenAPI request/response boundaries, authorization/audit/idempotency prerequisites, and future endpoint runtime behavior

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/spec-gaps/SPEC_GAP-0039-api-runtime-behavior-boundary.md`
- `packages/runtime-governance/src/index.mjs`

## Missing, ambiguous, or conflicting instruction
The build ledger allows a controlled API runtime-shell tranche only after dependency, request validation, response envelope, authorization, audit, and idempotency boundaries are explicit. The repository still lacks a safe boundary policy proving that no API server, endpoint handler, live validation, runtime serialization, authorization enforcement, audit persistence, database access, or product behavior is enabled in this phase.

Missing details include:

- whether runtime API dependencies should be installed now;
- whether an API server may start;
- whether endpoint handlers may be registered;
- whether live request validation or response serialization may run;
- whether authorization, audit, idempotency, database access, external calls, events, workflows, or writeback may run;
- which PHI-safe evidence labels future API runtime tests may use.

## Why Codex cannot decide
API runtime behavior is the entry point to live product behavior. Installing runtime dependencies or registering handlers could accidentally imply request handling, authorization, audit, persistence, external integration, or workflow behavior not yet authorized by source artifacts.

## Safety/compliance/product impact
Incorrect API runtime scaffolding could accept requests, process PHI, enforce or bypass permissions, create audit records, perform writeback, call external services, route workflows, or expose clinical/billing/infection-control/AI behavior before safety policies and tests are executable.

## Safe implementation fallback
Define API runtime dependency/request boundary policy as static metadata only. It may mark dependency, request validation, response envelope, and auth/audit/idempotency readiness as metadata gates. It must not install runtime dependencies, start API servers, register endpoint handlers, validate live requests, serialize runtime responses, enforce authorization, create audit records, deduplicate idempotency keys, access databases, call external systems, emit events, route workflows, perform writeback, or implement product behavior.

## Decision options
1. Adopt a metadata-only API runtime dependency/request boundary policy. Mark prerequisite gates as current metadata and keep executable API runtime disabled.
2. Install runtime dependencies and add a disabled API server shell with no handlers, no listeners, and no request processing.
3. Implement executable API runtime after request validation, response serialization, authorization, audit, idempotency, database, and healthcare-safety rules are written and approved.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

The current tranche defines API runtime dependency/request boundary metadata only.

The metadata policy is:

- No runtime API dependencies are installed in this tranche.
- Request validation, response envelope, and auth/audit/idempotency policies are metadata-only prerequisites.
- Allowed evidence labels are operation ID, HTTP method label, route path template, module ID, request validation policy label, response envelope policy label, auth audit idempotency policy label, and source artifact reference.
- Forbidden sensitive values include request bodies, response bodies, raw patient identifiers, clinical text, billing text, financial text, AI output, authorization headers, cookies, secrets, tokens, and payload snippets.
- This metadata does not install runtime dependencies, start API servers, register endpoint handlers, validate live requests, serialize runtime responses, enforce authorization, create audit records, perform idempotency deduplication, access databases, call external systems, emit events, route workflows, perform writeback, or implement product behavior.
