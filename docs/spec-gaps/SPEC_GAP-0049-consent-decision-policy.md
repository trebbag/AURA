# SPEC_GAP-0049 - Consent Decision Policy Before RBAC or Privacy Runtime

## Status
Resolved - metadata-only consent decision policy adopted on 2026-05-17

## Area / module
M01 Trust, consent-dependent access, privacy workflows, caregiver access, future RBAC/ABAC enforcement, and audit prerequisites

## Source artifacts reviewed
- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `docs/spec-gaps/SPEC_GAP-0043-denied-action-audit-policy.md`
- `packages/runtime-governance/src/index.mjs`

## Missing, ambiguous, or conflicting instruction
The build ledger blocks RBAC/ABAC enforcement until consent decision policy is explicit. Existing metadata does not define future consent evidence labels for consent source, consent state, module ID, policy gate ID, review requirement, and forbidden sensitive values.

Missing details include:

- whether consent policy should be executable now or metadata-only;
- whether consent can be evaluated;
- whether caregiver access can be granted;
- whether care can be blocked based on consent metadata;
- whether consent records can be persisted;
- whether APIs or authorization evaluators can be called.

## Why Codex cannot decide
Consent behavior affects privacy, caregiver access, patient communication, care access, audit evidence, and regulated workflows. Implementing consent evaluation, caregiver-access grants, care blocking, consent persistence, API calls, or authorization enforcement would invent behavior not yet authorized by source artifacts.

## Safety/compliance/product impact
Incorrect consent behavior could reveal information to unauthorized caregivers, block care incorrectly, miss required consent review, or expose sensitive values such as patient identifiers, caregiver identifiers, clinical text, billing text, AI output, external IDs, secrets, tokens, payload snippets, or free-text consent notes.

## Safe implementation fallback
Define consent decision policy as static metadata only. The metadata may identify allowed PHI-safe evidence labels, forbidden sensitive values, and activation prerequisites. It must not evaluate consent, grant caregiver access, block care, persist consent records, call APIs, enforce authorization, perform database access, route workflows, perform writeback, or implement product behavior.

## Decision options
1. Adopt metadata-only consent decision policy. Mark the consent decision readiness gate as source-backed metadata, keep consent runtime behavior disabled, and require future implementation decisions before consent-dependent access behavior.
2. Implement a side-effect-free consent evidence classifier that returns PHI-safe metadata but grants no access and blocks no care.
3. Implement executable consent evaluation after RBAC/ABAC, audit persistence, caregiver-access, privacy workflow, and healthcare-safety tests are written and approved.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

The current tranche defines consent decision policy metadata only.

The metadata policy is:

- Consent decision policy is not consent evaluation, caregiver-access authorization, care blocking, consent persistence, or privacy workflow execution.
- Allowed future evidence labels are consent source label, consent state label, module ID, policy gate ID, review requirement label, source artifact reference, and privacy workflow label.
- Forbidden sensitive values include raw patient identifiers, caregiver identifiers, clinical text, billing text, financial text, AI output, external IDs, secrets, tokens, payload snippets, and free-text consent notes.
- Future activation requires explicit RBAC/ABAC enforcement, consent evaluation implementation, caregiver-access workflow, audit persistence, and healthcare-safety decisions.
- This metadata does not evaluate consent, grant caregiver access, block care, persist consent records, call APIs, enforce authorization, perform database access, route workflows, perform writeback, or implement product behavior.
