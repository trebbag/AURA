# SPEC_GAP-0052 - Side-Effect-Free Audit Envelope Preview Contract

## Status
Resolved - side-effect-free audit envelope preview contract adopted on 2026-05-18

## Area / module
M01 Trust, M04 Work, M24 Govern, M26 Data, future audit persistence, and future audit evidence envelope handling

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0044-audit-storage-envelope-policy.md`
- `docs/spec-gaps/SPEC_GAP-0045-audit-retention-redaction-policy.md`
- `docs/spec-gaps/SPEC_GAP-0046-audit-tenant-isolation-idempotency-policy.md`
- `docs/spec-gaps/SPEC_GAP-0047-audit-replay-dead-letter-policy.md`
- `docs/spec-gaps/SPEC_GAP-0051-rbac-abac-side-effect-free-evaluation-contract.md`
- `packages/runtime-governance/src/index.mjs`

## Missing, ambiguous, or conflicting instruction
The build ledger identifies side-effect-free audit-envelope building as the next safe runtime-governance tranche, but the repository does not yet define a PHI-safe preview contract for audit envelopes.

Missing details include:

- whether audit-envelope construction may create audit records;
- whether previewed audit evidence can persist, write storage, create event envelopes, or create dead-letter records;
- which audit event type labels, action category labels, decision code labels, and evidence labels are safe to return;
- whether unknown role, permission, source artifact, module, policy gate, or reason-code inputs may be echoed;
- whether an envelope preview may call APIs, access databases, emit events, route workflows, or implement writeback.

## Why Codex cannot decide
Audit envelopes are regulated evidence. Creating records, persisting envelopes, or echoing raw values before storage, retention, redaction, tenant isolation, idempotency, replay/dead-letter, and healthcare safety rules are executable would invent compliance behavior.

## Safety/compliance/product impact
Incorrect audit-envelope behavior could persist or expose PHI, clinical text, billing text, financial text, AI output, RTLS coordinates, authorization numbers, external IDs, secrets, tokens, free text, or payload snippets. It could also imply audit persistence or workflow behavior that has not been approved.

## Safe implementation fallback
Define `buildAuditEnvelopePreview` as a side-effect-free helper that returns PHI-safe labels only. It must not create audit records, persist audit records, write audit storage, create event envelopes, create dead letters, access databases, call APIs, call external systems, route workflows, emit or consume events, replay events, perform writeback, or implement product behavior.

## Decision options
1. Adopt a side-effect-free audit-envelope preview contract. Mark the audit-envelope preview readiness gate as a passing side-effect-free contract, keep persistence disabled, and require a future audit persistence implementation decision.
2. Keep audit-envelope behavior metadata-only with no helper until persistence scope is selected.
3. Implement executable audit-envelope creation after storage, retention/redaction, tenant isolation, idempotency, replay/dead-letter, and healthcare-safety tests are written and approved.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

The current tranche defines `buildAuditEnvelopePreview` as a side-effect-free contract helper in `@aura/runtime-governance`.

The helper contract is:

- The helper returns a non-persistent envelope preview only.
- Allowed evidence is limited to PHI-safe labels: audit event type label, module ID, source artifact reference, policy gate ID, role label, permission label, action category label, decision code label, reason code label, correlation label, tenant scope label, and safety classification label.
- Unknown raw inputs are converted to `unknown_*` labels and are not echoed.
- Missing required labels are reported as field-name-only metadata.
- Forbidden sensitive values include raw PHI, raw patient identifiers, clinical text, billing text, financial text, AI output, RTLS coordinates, authorization numbers, external IDs, secrets, tokens, payload snippets, and free-text values.
- This helper does not create audit records, persist audit records, write audit storage, create event envelopes, create dead-letter records, access databases, call APIs, call external systems, route workflows, emit events, consume events, replay events, perform writeback, or implement product behavior.
