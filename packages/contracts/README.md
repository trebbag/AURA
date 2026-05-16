# @aura/contracts

Shared source-of-truth contract metadata for AURA ClinicOS.

This package contains generated contract artifacts only. It does not implement product functionality, endpoints, screens, database migrations, clinical decisions, billing actions, AI behavior, writeback behavior, or live integrations.

Generate from the repository root:

```bash
pnpm contracts:generate
```

Validate generated artifacts:

```bash
pnpm contracts:check
```

Run the import/source-count smoke test:

```bash
pnpm --filter @aura/contracts test
```

## Public contract interface

`@aura/contracts` exports generated metadata arrays, maps, literal TypeScript unions, and safe lookup helpers for implementation traceability:

- `modules`, `screens`, `routes`, `operations`, `events`, `rbacGrants`, `databaseObjects`, `testReferences`, `backlogItems`
- `modulesById`, `screensById`, `routesByPath`, `operationsById`, `eventsByName`, `rbacGrantsByModule`, `testsByModule`, `databaseTablesByName`
- `getModule`, `getScreen`, `getRoute`, `getOperation`, `getEvent`, `getRbacGrantsForModule`, `getTestsForModule`
- `ModuleId`, `ScreenId`, `RoutePath`, `OperationId`, `EventName`, `RbacPermissionName`, `DatabaseTableName`, `TestRef`, `BacklogId`

These helpers return metadata only. They must not be used as authorization evaluators, request validators, workflow routers, database clients, EHR/payer/writeback clients, billing logic, clinical logic, or AI automation.

Future implementation work should cite IDs from these exports in PR summaries and tests. If a required ID or mapping is missing, open a SPEC_GAP instead of inventing behavior.
