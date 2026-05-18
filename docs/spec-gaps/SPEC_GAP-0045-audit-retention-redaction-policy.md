# SPEC_GAP-0045 - Audit Retention and Redaction Policy Before Audit Persistence

## Status
Resolved - metadata-only audit retention/redaction policy adopted on 2026-05-17

## Area / module
M01 Trust, M24 Govern, M26 Data, future audit persistence, audit retention, and sensitive payload redaction prerequisites

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0044-audit-storage-envelope-policy.md`
- `packages/runtime-governance/src/index.mjs`

## Missing, ambiguous, or conflicting instruction
The build ledger blocks audit persistence until retention and redaction rules are explicit. `SPEC_GAP-0044` defines audit storage/envelope metadata but does not define retention classes, redaction evidence labels, or forbidden sensitive values for future persisted audit evidence.

Missing details include:

- whether retention/redaction policy should be executable now or metadata-only;
- which retention labels are allowed before persistence exists;
- which redaction labels are allowed before persistence exists;
- whether raw PHI, clinical text, billing text, AI output, free text, external IDs, secrets, tokens, or payload snippets may appear in future audit evidence;
- which future implementation decisions must be approved before live redaction or audit retention can run.

## Why Codex cannot decide
Retention and redaction behavior controls regulated records, privacy posture, evidentiary integrity, and future deletion or masking rules. Implementing live retention or redaction would invent persistence behavior and sensitive-data handling rules not yet authorized by source artifacts.

## Safety/compliance/product impact
Incorrect retention or redaction behavior could store or expose PHI, clinical text, billing text, financial text, AI output, RTLS coordinates, authorization numbers, external IDs, secrets, tokens, free-text payloads, or payload snippets. It could also create incomplete audit evidence for clinical, billing, infection-control, privacy, AI, writeback, or authorization workflows.

## Safe implementation fallback
Define retention/redaction policy as static metadata only. The metadata may identify allowed PHI-safe evidence labels, forbidden sensitive values, and activation prerequisites. It must not persist audit records, redact live data, perform database access, call APIs, route workflows, perform writeback, or implement product behavior.

## Decision options
1. Adopt metadata-only audit retention/redaction policy. Mark retention and sensitive-payload redaction readiness gates as source-backed metadata, keep audit persistence and live redaction disabled, and require future implementation decisions before runtime behavior.
2. Implement a side-effect-free redaction planner that returns PHI-safe metadata but modifies no data.
3. Implement executable retention/redaction after storage, tenant isolation, idempotency, replay/dead-letter, and healthcare-safety tests are written and approved.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

The current tranche defines audit retention/redaction policy metadata only.

The metadata policy is:

- Audit retention/redaction policy is not audit persistence.
- Allowed future evidence labels are retention class label, redaction policy label, source artifact reference, policy gate ID, module ID, safety classification label, and audit envelope field name.
- Forbidden sensitive values include raw PHI, raw patient identifiers, clinical text, billing text, financial text, AI output, free-text payloads, external IDs, secrets, tokens, payload snippets, RTLS coordinates, and authorization numbers.
- Future activation requires explicit audit persistence, retention schedule, redaction implementation, tenant isolation, idempotency, and healthcare-safety decisions.
- This metadata does not persist audit records, create audit records, redact live data, perform database access, call external systems, route workflows, perform writeback, or implement product behavior.
