# SPEC_GAP-0046 - Audit Tenant Isolation and Idempotency Policy Before Audit Persistence

## Status
Resolved - metadata-only audit tenant isolation/idempotency policy adopted on 2026-05-17

## Area / module
M01 Trust, M26 Data, future audit persistence, tenant isolation, idempotency, replay safety, and duplicate prevention prerequisites

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0044-audit-storage-envelope-policy.md`
- `packages/runtime-governance/src/index.mjs`

## Missing, ambiguous, or conflicting instruction
The build ledger blocks audit persistence until tenant isolation and idempotency rules are explicit. Existing metadata does not define allowed future tenant scope labels, correlation labels, replay-safe labels, idempotency key labels, or duplicate-prevention labels.

Missing details include:

- whether tenant isolation/idempotency policy should be executable now or metadata-only;
- whether future audit records are partitioned by tenant label, storage partition, or another model;
- whether idempotency keys are stored, hashed, derived, or externally supplied;
- how replay-safe labels should relate to future replay/dead-letter evidence;
- how duplicate audit evidence should be prevented without hiding legitimate repeated regulated actions.

## Why Codex cannot decide
Tenant isolation and idempotency behavior affects privacy, audit evidence integrity, replay safety, and regulated workflow traceability. Implementing tenant partitions, idempotency stores, or runtime deduplication would invent database and runtime behavior not yet authorized by source artifacts.

## Safety/compliance/product impact
Incorrect tenant isolation could cross-contaminate tenant audit evidence. Incorrect idempotency behavior could suppress required audit records or duplicate regulated evidence. Sensitive tenant, patient, clinical, billing, AI, external ID, token, or authorization values must not be stored as raw evidence labels.

## Safe implementation fallback
Define tenant isolation/idempotency policy as static metadata only. The metadata may identify allowed PHI-safe evidence labels, forbidden sensitive values, and activation prerequisites. It must not create tenant partitions, create idempotency stores, deduplicate runtime requests, write audit storage, create audit records, perform database access, call APIs, route workflows, perform writeback, or implement product behavior.

## Decision options
1. Adopt metadata-only audit tenant isolation/idempotency policy. Mark tenant isolation and idempotency readiness gates as source-backed metadata, keep storage and runtime deduplication disabled, and require future implementation decisions before runtime behavior.
2. Implement a side-effect-free idempotency metadata planner that returns PHI-safe labels but stores nothing.
3. Implement executable tenant partitioning and idempotency storage after database/storage, replay/dead-letter, and healthcare-safety tests are written and approved.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

The current tranche defines audit tenant isolation/idempotency policy metadata only.

The metadata policy is:

- Tenant isolation/idempotency policy is not tenant partitioning, storage, or runtime deduplication.
- Allowed future evidence labels are tenant scope label, correlation label, replay-safe label, idempotency key label, duplicate-prevention label, source artifact reference, policy gate ID, and module ID.
- Forbidden sensitive values include tenant secrets, raw tenant identifiers, raw patient identifiers, clinical text, billing text, financial text, AI output, external IDs, tokens, payload snippets, and authorization numbers.
- Future activation requires explicit audit persistence, tenant partition/storage, idempotency storage, duplicate-prevention algorithm, replay/dead-letter, and healthcare-safety decisions.
- This metadata does not create tenant partitions, create idempotency stores, deduplicate runtime requests, write audit storage, create audit records, perform database access, call external systems, route workflows, perform writeback, or implement product behavior.
