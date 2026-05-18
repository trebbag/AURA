# SPEC_GAP-0051 - Side-Effect-Free RBAC/ABAC Policy Evaluation Contract

## Status
Resolved - side-effect-free RBAC/ABAC evaluation contract adopted on 2026-05-17

## Area / module
M01 Trust, future RBAC/ABAC enforcement, denied-action handling, break-glass prerequisites, consent prerequisites, and audit prerequisites

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `docs/spec-gaps/SPEC_GAP-0043-denied-action-audit-policy.md`
- `docs/spec-gaps/SPEC_GAP-0048-break-glass-audit-policy.md`
- `docs/spec-gaps/SPEC_GAP-0049-consent-decision-policy.md`
- `docs/spec-gaps/SPEC_GAP-0050-rbac-audit-healthcare-safety-test-policy.md`
- `packages/contracts/src/index.mjs`
- `packages/runtime-governance/src/index.mjs`

## Missing, ambiguous, or conflicting instruction
The build ledger now allows the next controlled tranche to define a side-effect-free RBAC/ABAC evaluation contract. Existing runtime-governance metadata defines prerequisite audit, break-glass, consent, and healthcare-safety policies, but the repository does not yet define the safe shape for a non-authoritative RBAC/ABAC decision preview helper.

Missing details include:

- whether RBAC/ABAC evaluation may enforce authorization;
- whether a helper may deny or authorize real actions;
- whether unknown roles, unknown permissions, missing module IDs, missing context labels, break-glass-required cases, consent-required cases, and high-risk action labels may be returned as PHI-safe metadata;
- whether denied-action audit records may be created;
- whether break-glass, consent, identity, API, database, event, workflow, writeback, clinical, billing, infection-control, AI, or product behavior may run.

## Why Codex cannot decide
RBAC/ABAC behavior controls access, privacy, audit evidence, and regulated workflow boundaries. Implementing live authorization enforcement, real denial, audit persistence, break-glass execution, consent evaluation, or identity integration would invent product and compliance behavior not yet authorized by source artifacts.

## Safety/compliance/product impact
Incorrect RBAC/ABAC behavior could authorize access, deny care, expose PHI, skip consent review, create incomplete audit evidence, bypass break-glass governance, or imply clinical/billing/infection-control/AI behavior that has not been specified or approved.

## Safe implementation fallback
Define a side-effect-free helper contract that returns PHI-safe structured metadata only. The helper may compare static input labels against generated RBAC permission metadata and return non-authoritative decision previews. It must not enforce authorization, authorize actions, deny real actions, open or close break-glass sessions, evaluate real consent, grant caregiver access, persist audit records, create denied-action audit records, write to a database, call identity systems, call APIs, route workflows, emit/consume/replay/dead-letter events, perform EHR/PM writeback, send patient communications, or implement clinical, billing, infection-control, AI, or product behavior.

## Decision options
1. Adopt a side-effect-free RBAC/ABAC evaluation contract helper. Mark the RBAC/ABAC evaluation readiness gate as a passing side-effect-free contract, keep live enforcement disabled, and require future implementation decisions before authorization behavior.
2. Keep RBAC/ABAC evaluation metadata-only with no helper until a future executable enforcement task.
3. Implement executable RBAC/ABAC enforcement after audit persistence, break-glass execution, consent evaluation, identity integration, and healthcare-safety tests are written and approved.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

The current tranche defines `previewRbacAbacEvaluation` as a side-effect-free contract helper in `@aura/runtime-governance`.

The helper contract is:

- The helper returns a non-authoritative `decisionPreview` only.
- Allowed decision previews are `allowed`, `denied`, `missing_permission`, `missing_context`, `break_glass_required`, `consent_required`, and `future_policy_required`.
- The helper may use generated static RBAC metadata from `contracts.rbacPermissions`.
- Output evidence is limited to PHI-safe labels: role label, module ID, permission label, decision preview, reason code, required context label, missing context label, policy gate ID, and source artifact reference.
- Unknown role, permission, module, and context inputs are not echoed as raw values.
- Forbidden sensitive values include raw PHI, raw patient identifiers, clinical text, billing text, financial text, AI output, RTLS coordinates, authorization numbers, external IDs, secrets, tokens, payload snippets, and free-text values.
- This helper does not enforce RBAC or ABAC, authorize actions, deny real actions, open or close break-glass sessions, evaluate real consent, grant caregiver access, persist audit records, create denied-action audit records, write to a database, call identity systems, call APIs, route workflows, emit events, consume events, replay events, create dead letters, perform writeback, send patient communications, or implement clinical, billing, infection-control, AI, or product behavior.
