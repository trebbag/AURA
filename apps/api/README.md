# AURA API Gateway / API App

This workspace is a source-of-truth-only API scaffold. It exposes a deterministic OpenAPI operation-stub registry derived from `@aura/contracts`, but it does not start a server or implement endpoint behavior.

If the source artifacts do not specify behavior, create a `SPEC_GAP` instead of inventing functionality.

Current safety boundary:

- no runtime endpoint handlers;
- no request validation;
- no response serialization;
- no generated API clients;
- no authorization or RBAC enforcement;
- no audit persistence;
- no database access;
- no event emission;
- no workflow routing;
- no EHR/PM, payer, RTLS, SMS, device, AI, or live integration calls;
- no clinical, billing, coding, infection-control, care-denial, or writeback behavior.

The scaffold may be used by future build tasks to select source-traceable operation IDs and module IDs before implementing a separately approved API slice.

Runtime-readiness status:

- `SPEC_GAP-0038` is resolved; response envelope field names are aligned.
- `SPEC_GAP-0039` is resolved with option 1; the API package now exports disabled runtime-shell metadata for a future TypeScript/NestJS-style modular API boundary.
- The selected future runtime package family is `@nestjs/core`, `@nestjs/common`, `@nestjs/platform-express`, `reflect-metadata`, and `rxjs`.
- The selected future validation boundary is `class-validator` plus `class-transformer` through NestJS `ValidationPipe`.
- The selected future generated-client toolchain is `openapi-typescript`, targeting `packages/api-client/src/generated/aura-openapi.d.ts`.
- The selected future denied-authorization boundary is HTTP `403`, error code `AURA_PERMISSION_DENIED`, and source-backed audit event name `access.denied`.
- The selected future audit storage object is `aura.audit_log`, and future repeated-write idempotency uses `Idempotency-Key`.
- This package intentionally stops before installing a framework, starting a server, creating executable handlers, performing runtime validation, serializing live responses, generating clients, enforcing RBAC, persisting audit logs, or implementing product behavior.
