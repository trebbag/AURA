# SPEC_GAP-0039: API Runtime Behavior Boundary

Status: resolved

Area/module: Cross-module API runtime foundation

Source artifacts:

- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `docs/generated/build-ledger.md`
- `apps/api/src/index.mjs`

Missing or conflicting detail:

- `AGENTS.md` specifies TypeScript API services and says to prefer NestJS-style modularity if a backend framework is introduced.
- The QA-controlled technical specification allows `NestJS or FastAPI` service layers in one architecture table, while `AGENTS.md` ranks higher and points to TypeScript.
- API rules require request validation, consistent response envelopes, RBAC/ABAC enforcement, audit events for state changes, idempotency where specified or where repeated writes are likely, and contract tests.
- The repository now has source-derived operation stubs and a resolved response envelope, but it does not yet specify the executable runtime server package, bootstrap shape, validation library, validation-error envelope mapping, denied-authorization status/envelope/audit behavior, generated-client toolchain, audit-persistence storage object, audit failure behavior, or idempotency behavior by operation family.

Why Codex cannot decide:

Implementing runtime endpoint handlers would require choosing framework dependencies, request-validation semantics, authorization-denial behavior, audit persistence and failure behavior, generated-client tooling, and idempotency rules. Those decisions affect security, privacy, auditability, client compatibility, and healthcare compliance surfaces across all modules. Choosing them without an explicit source-backed boundary would invent behavior.

Safety/compliance/product impact:

Incorrect runtime behavior could weaken tenant isolation, return misleading permission metadata, omit required audit events, mishandle denied actions, serialize errors inconsistently, duplicate state-changing requests, or create false confidence that API handlers are safe for clinical, billing, infection-control, AI, patient-communication, or EHR/PM writeback workflows.

Safe implementation fallback:

Keep API work metadata-only. It is safe to maintain source-derived operation-stub registries, response-envelope metadata, runtime-readiness reports, and tests that confirm runtime handlers, request validation, response serialization, generated clients, RBAC enforcement, audit persistence, database access, event emission, workflow routing, writeback, and product behavior remain disabled.

Recommended decision options:

1. Approve a disabled TypeScript API runtime shell using NestJS-style modularity, with no executable product handlers, and define the runtime server package, bootstrap shape, validation library, response-envelope helper contract, denied-authorization envelope and audit behavior, generated-client toolchain, audit-persistence storage object, and idempotency policy before any handler work.
2. Keep the API layer metadata-only until a full API architecture decision record is written.
3. Override the TypeScript backend direction and adopt a FastAPI service layer, with an explicit architecture decision explaining why it supersedes the higher-priority TypeScript stack expectation.

Recommended option:

Option 1, because `AGENTS.md` is the highest-priority local source and already specifies TypeScript API services with NestJS-style modularity as the preferred backend-framework direction. The missing runtime behavior rules should still be resolved before executable handlers are implemented.

Resolution:

Resolved on 2026-05-16 with option 1 by explicit user instruction.

Selected boundary:

- Runtime direction: disabled TypeScript API runtime shell with NestJS-style modularity.
- Runtime server package decision: `@nestjs/core` with `@nestjs/common`, `@nestjs/platform-express`, `reflect-metadata`, and `rxjs` as the future companion package set.
- Bootstrap shape: future `NestFactory.create(AuraApiRuntimeModule)` shell; no listener or executable product handlers in this tranche.
- Validation decision: future `class-validator` and `class-transformer` integration through NestJS `ValidationPipe`, with validation failures serialized only into the canonical response-envelope `errors` field.
- Response envelope helper decision: future helper serializes `requestId`, `tenantId`, `data`, `warnings`, `errors`, `auditRef`, and `permissions`; no runtime serialization is implemented here.
- Denied-authorization decision: future denied requests use HTTP `403`, error code `AURA_PERMISSION_DENIED`, descriptive permission metadata, and the source-backed `access.denied` event name for audit behavior.
- Generated-client decision: future OpenAPI type generation uses `openapi-typescript` from `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml` to `packages/api-client/src/generated/aura-openapi.d.ts`.
- Audit-persistence decision: future state-changing handlers use `aura.audit_log`; if audit persistence cannot be guaranteed, handler work must fail closed or open a new `SPEC_GAP`.
- Idempotency decision: future state-changing handlers use `Idempotency-Key` and the source-backed workflow-state unique tenant/idempotency-key constraint where repeated writes are likely.

Current safe implementation fallback remains in force:

- `apps/api` may export disabled shell metadata, source-derived operation stubs, and tests.
- It must not start a server, register runtime handlers, validate requests at runtime, serialize live responses, generate API clients, enforce authorization/RBAC, persist audit logs, access databases, emit events, route workflows, call external systems, perform writeback, or implement product behavior until a later controlled task explicitly does so.
