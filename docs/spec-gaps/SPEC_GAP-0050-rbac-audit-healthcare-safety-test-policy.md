# SPEC_GAP-0050 - Healthcare Safety Test Policy Before RBAC or Audit Runtime Activation

## Status
Resolved - metadata-only RBAC/audit healthcare safety test policy adopted on 2026-05-17

## Area / module
M01 Trust, M04 Work, M14 InfectionShield, M15 CareOps, M21 Charge Integrity, M23 Copilot, M24 Govern, M26 Data, future RBAC/ABAC enforcement, audit persistence, and healthcare safety prerequisites

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0043-denied-action-audit-policy.md`
- `docs/spec-gaps/SPEC_GAP-0044-audit-storage-envelope-policy.md`
- `docs/spec-gaps/SPEC_GAP-0045-audit-retention-redaction-policy.md`
- `docs/spec-gaps/SPEC_GAP-0046-audit-tenant-isolation-idempotency-policy.md`
- `docs/spec-gaps/SPEC_GAP-0047-audit-replay-dead-letter-policy.md`
- `docs/spec-gaps/SPEC_GAP-0048-break-glass-audit-policy.md`
- `docs/spec-gaps/SPEC_GAP-0049-consent-decision-policy.md`
- `packages/runtime-governance/src/index.mjs`

## Missing, ambiguous, or conflicting instruction
The build ledger blocks RBAC/ABAC enforcement and audit persistence until healthcare safety tests are explicit. Existing metadata does not define the acceptance categories required before future runtime work for clinical safety, billing safety, infection-control safety, AI safety, privacy, writeback, break-glass, consent, denied-action, and audit-retention behavior.

Missing details include:

- whether healthcare safety tests should be executable now or metadata-only;
- which safety categories are prerequisites before RBAC/audit runtime activation;
- whether safety tests may execute clinical, billing, infection-control, AI, RBAC, audit, API, event, workflow, database, or writeback behavior;
- which PHI-safe evidence labels are allowed in future safety evidence.

## Why Codex cannot decide
Healthcare safety tests can authorize or block future runtime behavior. Defining executable acceptance tests too early could invent workflow expectations, clinical/billing/infection-control/AI behavior, writeback behavior, or audit persistence requirements not yet present in source artifacts.

## Safety/compliance/product impact
Incorrect safety-test policy could permit RBAC or audit runtime work before safety categories are covered, or it could imply clinical, billing, infection-control, AI, consent, break-glass, denied-action, writeback, privacy, or audit behavior that has not been implemented or approved.

## Safe implementation fallback
Define healthcare safety test policy as static metadata only. The metadata may identify required future acceptance categories, allowed PHI-safe evidence labels, forbidden sensitive values, and activation prerequisites. It must not execute healthcare safety tests, implement runtime behavior, enforce RBAC/ABAC, persist audit records, perform database access, call APIs, route workflows, perform writeback, or implement product behavior.

## Decision options
1. Adopt metadata-only healthcare safety test policy. Mark the healthcare safety readiness gate as source-backed metadata, keep executable safety tests and runtime behavior disabled, and require future implementation decisions before RBAC/audit activation.
2. Implement side-effect-free safety-test manifest generation that returns PHI-safe planned test metadata but executes no runtime behavior.
3. Implement executable healthcare safety tests after RBAC/audit runtime scope, scenarios, fixtures, and acceptance criteria are written and approved.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

The current tranche defines RBAC/audit healthcare safety test policy metadata only.

The metadata policy is:

- Healthcare safety test policy is not executable clinical, billing, infection-control, AI, RBAC, audit, API, event, workflow, database, or writeback behavior.
- Required future acceptance categories are clinical safety, billing safety, infection-control safety, AI safety, privacy, writeback, break-glass, consent, denied-action, and audit-retention tests.
- Allowed future evidence labels are acceptance category label, module ID, policy gate ID, source artifact reference, test reference ID, safety classification label, and forbidden behavior label.
- Forbidden sensitive values include raw patient identifiers, clinical text, billing text, financial text, AI output, RTLS coordinates, authorization numbers, external IDs, secrets, tokens, and payload snippets.
- Future activation requires explicit RBAC/ABAC enforcement, audit persistence, executable healthcare safety test harness, runtime-specific acceptance criteria, and human-review decisions.
- This metadata does not execute healthcare safety tests, implement runtime behavior, enforce RBAC/ABAC, persist audit records, perform database access, call external systems, route workflows, perform writeback, or implement product behavior.
