# SPEC_GAP-0048 - Break-Glass Audit Policy Before RBAC or Audit Runtime

## Status
Resolved - metadata-only break-glass audit policy adopted on 2026-05-17

## Area / module
M01 Trust, future RBAC/ABAC enforcement, break-glass access, audit evidence, and healthcare safety prerequisites

## Source artifacts reviewed
- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `docs/spec-gaps/SPEC_GAP-0043-denied-action-audit-policy.md`
- `packages/runtime-governance/src/index.mjs`

## Missing, ambiguous, or conflicting instruction
The build ledger blocks RBAC/ABAC enforcement until break-glass audit policy is explicit. Existing metadata does not define future evidence requirements for role label, policy gate ID, reason-code label, module ID, safety classification, review requirement, and closure requirement.

Missing details include:

- whether break-glass policy should be executable now or metadata-only;
- whether break-glass sessions can be opened or closed;
- whether access evaluation or authorization can run;
- whether identity systems can be called;
- what PHI-safe evidence labels are allowed before audit persistence exists.

## Why Codex cannot decide
Break-glass access is high risk because it can override normal access boundaries in clinical, privacy, billing, infection-control, writeback, and AI-adjacent workflows. Implementing sessions, authorization, identity calls, or audit persistence would invent regulated behavior not yet authorized by source artifacts.

## Safety/compliance/product impact
Incorrect break-glass behavior could grant inappropriate access, hide unauthorized access, omit required review/closure evidence, or expose sensitive values such as patient identifiers, clinical text, billing text, financial text, AI output, external IDs, secrets, tokens, payload snippets, or free-text reason details.

## Safe implementation fallback
Define break-glass audit policy as static metadata only. The metadata may identify allowed PHI-safe evidence labels, forbidden sensitive values, and activation prerequisites. It must not open or close break-glass sessions, evaluate access, authorize actions, persist audit records, call identity systems, perform database access, route workflows, perform writeback, or implement product behavior.

## Decision options
1. Adopt metadata-only break-glass audit policy. Mark the break-glass audit readiness gate as source-backed metadata, keep break-glass runtime behavior disabled, and require future implementation decisions before access behavior.
2. Implement a side-effect-free break-glass evidence classifier that returns PHI-safe metadata but performs no access evaluation.
3. Implement executable break-glass access after RBAC/ABAC, audit persistence, consent, identity, and healthcare-safety tests are written and approved.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

The current tranche defines break-glass audit policy metadata only.

The metadata policy is:

- Break-glass audit policy is not break-glass runtime behavior, access evaluation, authorization, or identity integration.
- Allowed future evidence labels are role label, policy gate ID, reason-code label, module ID, safety classification label, review requirement label, closure requirement label, and source artifact reference.
- Forbidden sensitive values include raw patient identifiers, clinical text, billing text, financial text, AI output, external IDs, secrets, tokens, payload snippets, and free-text reason details.
- Future activation requires explicit RBAC/ABAC enforcement, break-glass workflow, audit persistence, consent decision, and healthcare-safety decisions.
- This metadata does not open or close break-glass sessions, evaluate access, authorize actions, persist audit records, call identity systems, perform database access, route workflows, perform writeback, or implement product behavior.
