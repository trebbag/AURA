# AURA PreVisit Scaffold Contracts

`@aura/previsit-scaffold` exports metadata-only implementation scaffold contracts for M07 PreVisit. It is a controlled build artifact for future API, event, RBAC, audit, and UI work.

This package does not implement:

- API endpoint handlers;
- request validation or response envelope logic;
- authorization or RBAC evaluation;
- event producers, consumers, bus wiring, retries, or payload validators;
- audit logging or persistence;
- database access;
- workflow routing;
- clinical, billing, coding, medical-necessity, infection-control, supervision, AI, writeback, patient-message, or payer decisions.

The exported metadata is derived from `@aura/contracts` and exists so future implementation can cite exact operation IDs, event names, RBAC roles, database objects, test references, and backlog IDs before behavior is added.

Run local checks from the repository root:

```bash
pnpm --filter @aura/previsit-scaffold test
pnpm --filter @aura/previsit-scaffold build
```
