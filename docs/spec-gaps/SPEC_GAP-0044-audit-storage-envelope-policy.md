# SPEC_GAP-0044 - Audit Storage Envelope Policy Before Audit Persistence

## Status
Resolved - metadata-only audit storage/envelope policy adopted on 2026-05-17

## Area / module
M01 Trust, M04 Work, M24 Govern, M26 Data, audit persistence prerequisites, and future RBAC/ABAC enforcement

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0042-next-build-tranche-metadata-test-first.md`
- `docs/spec-gaps/SPEC_GAP-0043-denied-action-audit-policy.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `packages/runtime-governance/src/index.mjs`

## Missing, ambiguous, or conflicting instruction
The build ledger blocks audit persistence until storage/envelope rules are explicit. `SPEC_GAP-0043` now defines denied-action audit policy metadata, but the repository still lacks audit storage/envelope rules that would govern future persistence.

Missing details include:

- whether audit storage/envelope policy should be executable now or metadata-only;
- which modules own future audit envelope creation, projection, storage, retention, and developer visibility;
- what envelope fields are allowed before a future persistence implementation;
- what evidence is safe to store in audit records;
- what sensitive values must be excluded from audit envelopes;
- whether denied actions, break-glass, consent, event validation, workflow routing, API requests, and writeback attempts share a common audit envelope;
- whether storage should be database-backed, event-envelope-backed, warehouse-backed, or externalized in a future phase;
- how future audit persistence should prove tenant isolation, retention, redaction, idempotency, and healthcare-safety requirements.

## Why Codex cannot decide
Audit storage behavior controls regulated evidence, privacy, data retention, and compliance posture. Implementing audit record creation, storage, projection, retention, redaction, or database writes would invent persistence behavior and possibly sensitive-data handling rules that are not yet authorized by source-of-truth artifacts.

## Safety/compliance/product impact
Incorrect audit storage/envelope behavior could persist PHI, clinical text, billing text, AI output, RTLS coordinates, authorization numbers, secrets, or payload snippets. It could also create incomplete or misleading audit evidence for clinical, billing, infection-control, privacy, writeback, AI, or authorization workflows.

## Safe implementation fallback
Define audit storage/envelope policy as static metadata only. The metadata may identify future owner modules, allowed envelope field names, PHI-safe evidence categories, forbidden sensitive values, and activation prerequisites. It must not create audit records, persist audit records, write to databases, project audit events, create event envelopes, create dead-letter records, route workflows, call APIs, or implement product behavior.

## Decision options
1. Adopt metadata-only audit storage/envelope policy. Mark the audit storage/envelope readiness gate as source-backed metadata, keep audit persistence disabled, and require future retention/redaction/idempotency/storage implementation decisions before persistence.
2. Implement a side-effect-free audit-envelope builder that returns PHI-safe envelope metadata but persists nothing.
3. Implement executable audit persistence after storage technology, envelope schema, retention/redaction, tenant isolation, idempotency, and healthcare-safety tests are written and approved.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

The current tranche defines audit storage/envelope policy metadata only.

The metadata policy is:

- Audit storage/envelope policy is not audit persistence.
- Future audit envelope ownership is split as static metadata: M01 for identity/RBAC/privacy audit policy, M04 for future workflow/task audit projection, M24 for AI/governance evidence policy, and M26 for future audit/event-envelope storage.
- Allowed future envelope field names are metadata-only labels: `audit_event_type`, `module_id`, `source_artifact`, `policy_gate_id`, `actor_role`, `permission_name`, `action_category`, `decision_code`, `reason_code`, `correlation_id`, `occurred_at`, `tenant_scope_label`, and `safety_classification`.
- Future envelope evidence must be PHI-safe until a persistence tranche explicitly approves storage and redaction rules.
- Forbidden audit envelope values include raw patient identifiers, clinical text, billing text, financial text, AI output, RTLS coordinates, authorization numbers, secrets, access tokens, payload snippets, external IDs, and free-text notes.
- Future persistence requires explicit tenant isolation, retention, redaction, idempotency, replay, dead-letter, break-glass, consent, and healthcare-safety test policies.
- This metadata does not create audit records, persist audit records, write to databases, project audit events, create event envelopes, create dead-letter records, route workflows, call APIs, or implement product behavior.
