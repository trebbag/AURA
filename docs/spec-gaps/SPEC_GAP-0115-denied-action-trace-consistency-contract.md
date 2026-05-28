# SPEC_GAP-0115 - Denied-Action Trace Consistency Contract

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M01 Trust, future RBAC/ABAC enforcement, future denied-action audit evidence, static shell traceability, and runtime-governance readiness

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `packages/contracts/src/generated/spec-contracts.json`
- `docs/spec-gaps/SPEC_GAP-0043-denied-action-audit-policy.md`
- `docs/spec-gaps/SPEC_GAP-0051-rbac-abac-side-effect-free-evaluation-contract.md`
- `docs/spec-gaps/SPEC_GAP-0052-audit-envelope-side-effect-free-preview-contract.md`
- `packages/runtime-governance/src/index.mjs`

## Missing, ambiguous, or conflicting instruction
The repository has source-backed RBAC permission metadata, a side-effect-free RBAC/ABAC preview helper, audit-envelope preview metadata, and a growing static shell catalog. It does not yet define a consistency contract proving that a future denied-action trace can connect these source artifacts without implementing runtime enforcement or audit persistence.

Missing details include:

- whether denied-action trace checks may authorize or deny real actions;
- whether denied-action trace checks may create denied-action audit records;
- whether module, screen, route, role, permission, policy gate, and audit-envelope labels must be checked together before future runtime enforcement;
- whether unknown or sensitive input values may be echoed in validation output;
- whether consistency checks may access databases, call APIs, route workflows, emit events, send patient messages, write back, or implement clinical/billing/product behavior.

## Why Codex cannot decide
Denied-action traceability is regulated access-control and audit evidence. Implementing enforcement, runtime denial, or audit persistence before the policy is explicitly selected would invent security and compliance behavior. The safe scope is a side-effect-free metadata consistency preview only.

## Safety/compliance/product impact
Incorrect denied-action trace behavior could expose PHI, clinical text, billing text, financial text, AI output, RTLS coordinates, authorization numbers, secrets, tokens, external IDs, payload snippets, or free-text values. It could also imply real authorization denial or audit persistence that has not been approved.

## Safe implementation fallback
Define a side-effect-free `previewDeniedActionTraceConsistency` helper in `@aura/runtime-governance`. It must compose existing static RBAC preview and audit-envelope preview metadata, check source-backed module/screen/route references from generated contracts, and return PHI-safe labels only.

The helper must not enforce RBAC/ABAC, authorize actions, deny real actions, create denied-action audit records, create audit records, persist audit records, write audit storage, access databases, call identity systems, call APIs, route workflows, emit events, consume events, replay events, create dead letters, write back, send patient communications, perform clinical decisioning, perform billing/coding/claim actions, perform infection-control decisioning, perform AI behavior, or implement product behavior.

## Decision options
1. Add a side-effect-free denied-action trace consistency contract and readiness gate. The helper returns PHI-safe metadata only and leaves all runtime behavior disabled.
2. Keep denied-action trace consistency as documentation only until executable RBAC/ABAC enforcement is selected.
3. Implement real denied-action runtime audit behavior now.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

The current tranche adds `deniedActionTraceConsistencyContract` and `previewDeniedActionTraceConsistency` to `@aura/runtime-governance`.

The helper contract is:

- It checks module ID, screen ID, route path, role label, permission label, RBAC decision preview, policy gate ID, audit event type label, action category label, and safety classification label.
- It uses generated contract metadata for source-backed module/screen/route references.
- It composes the existing side-effect-free `previewRbacAbacEvaluation` and `buildAuditEnvelopePreview` helpers.
- It returns only PHI-safe labels, field names, known source IDs, reason-code labels, and counts.
- Unknown raw inputs are converted to `unknown_*` labels and are not echoed.
- Missing trace inputs are reported as field-name-only metadata.
- It adds the `DENIED_ACTION_TRACE_CONSISTENCY_CONTRACT` readiness gate as `passing_side_effect_free_contract`.
- It creates no denied-action audit record, audit record, persisted envelope, database row, event, workflow task, patient message, writeback, authorization decision, denial decision, clinical action, billing action, infection-control action, AI action, or product behavior.
