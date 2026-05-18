# SPEC_GAP-0043 - Denied-Action Audit Policy Before RBAC Enforcement

## Status
Resolved - metadata-only denied-action audit policy adopted on 2026-05-17

## Area / module
M01 Trust, RBAC/ABAC enforcement, denied-action audit policy, and future audit persistence prerequisites

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0042-next-build-tranche-metadata-test-first.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `packages/runtime-governance/src/index.mjs`

## Missing, ambiguous, or conflicting instruction
The build ledger blocks RBAC enforcement until denied-action audit behavior is explicit. The RBAC matrix states `deny-by-default; high-risk clinical/billing/infection/AI/writeback actions require explicit permission and audit reason`, but the repository does not yet define how denied actions should be represented before RBAC/ABAC enforcement and audit persistence exist.

Missing details include:

- whether denied-action decisions should be executable now or metadata-only;
- whether denied actions should be persisted, returned as PHI-safe metadata, or both;
- how denied-action evidence should avoid PHI, clinical text, billing text, AI output, RTLS coordinates, authorization numbers, or sensitive payload snippets;
- whether UI-hidden actions, API-requested actions, workflow-routed actions, event-triggered actions, writeback attempts, and AI tool attempts share the same denied-action policy;
- which future storage and audit-envelope rules must exist before denied-action audit records are persisted;
- which tests prove RBAC/ABAC enforcement is still disabled while denied-action audit policy metadata is defined.

## Why Codex cannot decide
Denied-action audit behavior controls authorization evidence, privacy, safety review, and regulated workflow traceability. Implementing an evaluator, denial response, or audit write path would invent runtime authorization and audit behavior not yet authorized by source-of-truth artifacts.

## Safety/compliance/product impact
Incorrect denied-action behavior could silently allow or deny clinical, billing, infection-control, AI, writeback, or privacy-sensitive actions. Incorrect audit behavior could omit required evidence, persist sensitive values, or imply an authorization decision that was never actually enforced.

## Safe implementation fallback
Define denied-action audit policy as static metadata only. The metadata may state deny-by-default requirements, future evidence categories, PHI-safe constraints, blocked sensitive values, and activation prerequisites. It must not authorize, deny, enforce RBAC/ABAC, persist audit records, create denial records, route workflows, call APIs, write to databases, send patient communications, or perform product behavior.

## Decision options
1. Adopt metadata-only denied-action audit policy. Mark the denied-action audit policy gate as source-backed metadata, keep RBAC/ABAC enforcement disabled, and require future audit storage/envelope decisions before persistence.
2. Implement a side-effect-free denied-action decision helper that returns PHI-safe denial metadata but performs no RBAC/ABAC enforcement and persists nothing.
3. Implement executable RBAC/ABAC enforcement with denied-action audit persistence after audit storage/envelope rules, consent rules, break-glass rules, and healthcare-safety tests are written.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

The current tranche defines denied-action audit policy metadata only.

The metadata policy is:

- RBAC remains deny-by-default per the RBAC matrix.
- High-risk clinical, billing, infection-control, AI, writeback, privacy, and workflow actions require explicit permission and an audit reason before future execution.
- Denied-action evidence must be PHI-safe. Allowed evidence categories are field names, module IDs, permission names, role names, source artifact references, reason-code labels, and policy gate IDs.
- Denied-action evidence must not include raw patient identifiers, clinical text, billing text, financial text, AI output, RTLS coordinates, authorization numbers, secrets, or payload snippets.
- UI visibility is not authorization.
- Future denied-action audit records may not be persisted until audit storage/envelope rules, retention/redaction rules, and healthcare-safety tests are explicitly approved.
- Future RBAC/ABAC enforcement still requires a dedicated implementation tranche. This metadata does not evaluate permissions, authorize actions, deny actions at runtime, persist audit records, call APIs, write to databases, route workflows, or implement product behavior.
