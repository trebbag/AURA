# SPEC_GAP-1202: Production Listener Boundary Decision

Status: Resolved

## Area

Production readiness queue item 110.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `apps/api/src/index.mjs`

## Gap

Production listener activation requires host, bind address, TLS, CORS, rate limits, health/readiness behavior, WAF/ingress policy, rollback, monitoring, authentication, audit, tenant, and PHI boundaries. These details are not authorized for execution in the current tranche.

## Decision

Option 1 is selected: production listener boundary decision metadata only.

The work may define listener prerequisites and blocked controls, but it must not start, register, bind, or expose a production listener.

## Safe Fallback

Keep all production listener behavior disabled. Existing explicit-start localhost-only dev listeners remain separate and do not become production routes.

## Blocked Runtime Behavior

No production host binding, TLS/CORS/rate-limit configuration, public route exposure, request handling, production health/readiness endpoint, WAF/ingress configuration, auth enforcement, audit persistence, database access, integration call, or production behavior is authorized.
