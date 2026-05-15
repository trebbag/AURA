---
name: implement-api-endpoint
description: Use when implementing AURA ClinicOS backend endpoints from OpenAPI.
---

# Implement API Endpoint Skill

1. Read root `AGENTS.md`.
2. Locate the operation ID in `AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`.
3. Locate relevant module, schemas, database objects, events, RBAC permissions, and tests.
4. Implement the endpoint exactly as contract-first behavior.
5. Add request validation, response envelope, authorization, audit logging, idempotency where required, and event emission where specified.
6. Add contract tests and negative tests.
7. Do not create new endpoint behavior outside the OpenAPI artifact without SPEC_GAP.
