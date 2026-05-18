# SPEC_GAP-0042 - Next Build Tranche Selection After First-Build Static Shell Coverage

## Status
Resolved - metadata/test-first continuation adopted on 2026-05-17

## Area / module
Repository build orchestration, M01, M04, M25, M26, M34, and future runtime-governance prerequisites

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/build-order.md`
- `docs/generated/SPEC_GAPS.md`
- `docs/spec-gaps/SPEC_GAP-0039-api-runtime-behavior-boundary.md`
- `docs/spec-gaps/SPEC_GAP-0040-event-payload-validation-failure-policy.md`
- `docs/spec-gaps/SPEC_GAP-0041-event-runtime-side-effect-policy.md`
- `packages/events/src/index.mjs`
- User instruction on 2026-05-17: "Continue with your recommendation"

## Missing, ambiguous, or conflicting instruction
The first-build static shell module set has deterministic harness coverage for `M34`, `M00`, `M01`, `M03`, `M04`, `M07`, `M08`, `M16`, `M11`, `M13`, `M14`, `M15`, `M02`, and `M23`.

The next build-ledger items require selecting a controlled build tranche from materially different paths:

- executable event runtime policy;
- RBAC/ABAC enforcement;
- audit persistence;
- executable API runtime shell;
- executable API client behavior;
- synthetic fixture expansion;
- Azure scaffold;
- broader static-shell expansion beyond the first-build set.

Several of those paths affect runtime architecture, permission enforcement, audit behavior, event side effects, deployment boundaries, or regulated healthcare safety boundaries.

## Why Codex cannot decide without a recorded tranche decision
Choosing among runtime event behavior, RBAC enforcement, audit persistence, executable API runtime/client behavior, synthetic fixture expansion, Azure scaffold, or broader static-shell expansion would change the architecture and safety posture of the repository.

Without an explicit controlled decision, Codex could accidentally infer product behavior, clinical workflow behavior, billing behavior, infection-control behavior, authorization behavior, audit persistence behavior, or deployment behavior that is not yet source-backed.

## Safety/compliance/product impact
The wrong next tranche could prematurely enable event side effects, authorization decisions, audit writes, workflow routing, API handlers, client transports, fixture data expansion, cloud identity/deployment behavior, patient communication, EHR/PM writeback, RTLS state updates, clinical actions, billing actions, infection-control actions, or AI tool execution.

## Safe implementation fallback
Continue only with metadata/test-first runtime-governance scaffolding. The scaffold may expose static readiness gates, candidate tranche metadata, blocking prerequisites, and forbidden runtime behavior flags. It must not execute product behavior or enable runtime side effects.

## Decision options
1. Continue with metadata/test-first runtime-governance scaffolding. Record the decision, expose static readiness gates, and add tests that prove runtime behavior remains disabled.
2. Continue with broader static-shell expansion beyond the first-build module set, with product behavior disabled.
3. Begin executable API runtime-shell scaffolding after explicitly selecting runtime dependencies and proving no product handlers are active.
4. Begin executable event runtime scaffolding only after storage, audit, dead-letter, replay, idempotency, and safety rules are written and approved.
5. Begin RBAC/ABAC enforcement only after denied-action audit behavior is explicit.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

The next controlled tranche is metadata/test-first runtime-governance continuation.

The implementation may:

- define static runtime-governance readiness gates;
- list candidate next tranches and their activation prerequisites;
- expose static safety metadata that proves product behavior is not implemented;
- assert that current checks remain source-of-truth and contract based;
- add deterministic smoke tests that fail if runtime behavior exports are added.

The implementation must not:

- implement event producers, event consumers, event-bus middleware, persistence, audit projection, dead-letter routing, replay execution, or workflow routing;
- implement RBAC/ABAC authorization evaluation, denied-action decisions, break-glass execution, or consent decisions;
- implement API handlers, API clients, request transports, retry behavior, idempotency behavior, response parsing, or external calls;
- persist audit records, event envelopes, dead-letter records, workflow tasks, or replay fixtures;
- expand synthetic patient/fixture scenario data beyond source-backed metadata;
- scaffold Azure deployment or identity resources;
- implement patient communication, EHR/PM writeback, RTLS state updates, infection-control actions, care-management actions, billing-readiness actions, claim actions, clinical actions, or AI tool execution.

Future executable runtime work still requires a dedicated SPEC_GAP decision that covers storage, audit, dead-letter, replay, idempotency, denied-action audit behavior, RBAC/ABAC behavior, API runtime/client boundaries, and healthcare safety tests for the selected tranche.
