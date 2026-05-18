# SPEC_GAP-0053 - Audit Persistence Activation Plan Before Storage Implementation

## Status
Resolved - metadata-only audit persistence activation plan adopted on 2026-05-18

## Area / module
M01 Trust, M04 Work, M24 Govern, M26 Data, future audit persistence, storage activation, migrations, retention, redaction, tenant isolation, idempotency, and audit access

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0044-audit-storage-envelope-policy.md`
- `docs/spec-gaps/SPEC_GAP-0045-audit-retention-redaction-policy.md`
- `docs/spec-gaps/SPEC_GAP-0046-audit-tenant-isolation-idempotency-policy.md`
- `docs/spec-gaps/SPEC_GAP-0047-audit-replay-dead-letter-policy.md`
- `docs/spec-gaps/SPEC_GAP-0050-rbac-audit-healthcare-safety-test-policy.md`
- `docs/spec-gaps/SPEC_GAP-0052-audit-envelope-side-effect-free-preview-contract.md`
- `packages/runtime-governance/src/index.mjs`

## Missing, ambiguous, or conflicting instruction
The prerequisite audit policies are now defined, but source artifacts still do not select storage technology, migrations, tenant partition implementation, idempotency storage, retention execution, redaction execution, replay/dead-letter storage, audit query access policy, or executable healthcare-safety tests for audit persistence.

Missing details include:

- which storage technology future audit records use;
- whether database migrations are allowed;
- how tenant partitioning and idempotency records are implemented;
- how retention and redaction are executed;
- how audit evidence is queried and access-controlled;
- how replay/dead-letter evidence shares or separates storage;
- which executable healthcare-safety tests must pass before persistence.

## Why Codex cannot decide
Audit persistence creates regulated records and durable evidence. Choosing storage technology, migrations, record schemas, retention execution, redaction execution, or audit query access would invent architecture and compliance behavior not yet approved.

## Safety/compliance/product impact
Incorrect audit persistence could store PHI, clinical text, billing text, AI output, RTLS coordinates, authorization numbers, secrets, tokens, or raw payloads. It could also create incomplete, misleading, or cross-tenant audit evidence for clinical, billing, privacy, infection-control, AI, writeback, or authorization workflows.

## Safe implementation fallback
Define an audit persistence activation plan as static metadata only. It may list required future decisions, allowed PHI-safe evidence labels, forbidden sensitive values, and activation prerequisites. It must not create audit records, persist audit records, write storage, create database migrations, access databases, call APIs, implement audit queries, route workflows, emit events, perform writeback, or implement product behavior.

## Decision options
1. Adopt a metadata-only audit persistence activation plan. Mark the audit-persistence activation gate as current metadata, keep persistence disabled, and require a future storage implementation decision.
2. Implement a side-effect-free audit persistence planner that returns PHI-safe planned schema metadata but creates no migrations and writes nothing.
3. Implement executable audit persistence after storage, migrations, tenant isolation, idempotency, retention/redaction, audit query access, replay/dead-letter, and healthcare-safety tests are written and approved.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

The current tranche defines audit persistence activation planning metadata only.

The metadata policy is:

- Audit persistence remains blocked pending future storage decisions.
- Required future decisions include storage technology selection, tenant partitioning implementation, idempotency storage implementation, retention schedule implementation, redaction implementation, replay/dead-letter storage implementation, audit query access policy, and healthcare safety test execution.
- Allowed evidence labels are future decision label, module ID, policy gate ID, source artifact reference, storage boundary label, retention class label, redaction policy label, and tenant scope label.
- Forbidden sensitive values match the audit-envelope preview contract.
- This metadata does not create audit records, persist audit records, write audit storage, create database migrations, access databases, call APIs, implement audit queries, route workflows, emit events, perform writeback, or implement product behavior.
