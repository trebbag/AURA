# AURA ClinicOS Commercial Readiness Master Plan

Status: Active roadmap control

Commercial readiness does not mean production launch. Commercial readiness means the product is structurally ready for serious demo, design, engineering hardening, pilot planning, and staged runtime implementation.

## Commercial Readiness Level 0 — Scaffold Foundation

- Goal: Static specs, generated contracts, route metadata, side-effect-free validation, and safety gates are present enough to guide the build.
- Allowed work: Maintain generated controls, traceability, static shells, and validation reports.
- Forbidden work: Do not claim product UI, runtime behavior, production readiness, or integration readiness from scaffold evidence alone.
- Definition of done: Spec index, route map, module registry, disabled runtime reports, and source traceability are current.
- Required tests: spec:index, contracts:check, lint/typecheck/test for affected packages.
- Required human review: Human confirms the scaffold is a reliable control layer.
- Artifacts to create: Generated docs, SPEC_GAP logs, build ledger, route/screen indexes.
- Next-level gate: Move to Level 1 only when product UI modules can be built from source-backed routes.

## Commercial Readiness Level 1 — Synthetic Product UI Complete

- Goal: All M00-M35 have high-fidelity synthetic product UI modules with local in-memory state where useful and no runtime side effects.
- Allowed work: Synthetic patient/visit/task state, local filters, local drawers, product-first screens, smoke tests, screenshots, design handoff updates.
- Forbidden work: No APIs, persistence, auth enforcement, audit persistence, events, writeback, AI execution, patient messaging, clinical/billing finalization, or production integrations.
- Definition of done: All modules have source-backed routes, product clients, synthetic stores/fixtures where useful, secondary dev trace, smoke coverage, and ledger evidence.
- Required tests: web lint/typecheck/test/build, product module smokes, PHI/safety scans, browser verification.
- Required human review: Founder/product/design review of visual and workflow fidelity.
- Artifacts to create: BUILD_QUEUE, MODULE_COMPLETION_MATRIX, screenshots, design handoff docs.
- Next-level gate: Move to Level 2 after Figma inventory covers screens, components, states, workflows, tokens, and route frames.

## Commercial Readiness Level 2 — Figma Design Baseline Complete

- Goal: The codebase exports a complete UI inventory for Figma covering screens, routes, components, tokens, states, workflows, personas, responsive and accessibility requirements.
- Allowed work: Create and maintain Figma brief, screen inventory, component inventory, route frame map, state catalog, data display patterns, frontend gap list, and token JSON.
- Forbidden work: Do not treat Figma artifacts as implementation, runtime authorization, final brand approval, or clinical/billing rules.
- Definition of done: All route frames and component patterns are inventoried and parseable; gaps are explicit.
- Required tests: Figma handoff smoke, JSON parse checks, route count checks, component inventory checks.
- Required human review: Design lead/founder review before design production starts.
- Artifacts to create: docs/design/figma/*, PRODUCT_UI_QUALITY_BAR, design handoff pack.
- Next-level gate: Move to Level 3 after the design baseline is accepted.

## Commercial Readiness Level 3 — Design System + Frontend Hardening

- Goal: The product UI has consolidated components, consistent tokens, responsive layout, accessibility pass, visual regression coverage, and Figma-mapped components.
- Allowed work: Extract reusable components, map Figma components, improve responsive behavior, add accessibility and visual regression coverage.
- Forbidden work: Do not change regulated workflow semantics or enable runtime behavior while hardening UI.
- Definition of done: Shared component system, token mapping, accessibility checks, screenshot matrix, visual regression gates.
- Required tests: web build, accessibility checks, Playwright/visual checks, component smoke tests.
- Required human review: Product/design/engineering review of visual system consistency.
- Artifacts to create: Design system docs, component props, screenshot matrix, Figma mapping notes.
- Next-level gate: Move to Level 4 after UI hardening no longer blocks demo backend design.

## Commercial Readiness Level 4 — Demo Backend Readiness

- Goal: Synthetic/demo tenant database, read-only APIs, seeded demo data, no real PHI, and no writeback.
- Allowed work: Design demo data model, seed synthetic data, implement read-only demo APIs behind explicit safety controls.
- Forbidden work: No real PHI, live EHR/PM, payer calls, writeback, real audit workflows, production data, or clinical/billing finalization.
- Definition of done: Demo backend can serve synthetic read-only state with safe envelopes and reset behavior.
- Required tests: API contract tests, seed tests, PHI scans, integration-free E2E checks.
- Required human review: Architecture/security review before exposing any demo backend.
- Artifacts to create: Demo backend decision packet, seed data docs, reset policy.
- Next-level gate: Move to Level 5 only with identity and audit foundation approved.

## Commercial Readiness Level 5 — Auth/RBAC/Audit Foundation

- Goal: Entra sign-in, AURA RBAC/ABAC, route guards, action guards, audit persistence, denial metadata, break-glass policy, and privacy controls.
- Allowed work: Implement identity scaffolding, role mapping, route/action guards, audit persistence for approved state changes.
- Forbidden work: No bypass of human review, no unlogged regulated actions, no PHI exposure, no break-glass without policy.
- Definition of done: Auth works for demo tenants, denied actions are safe, audit records persist for approved actions.
- Required tests: RBAC tests, audit tests, privacy tests, denied-action tests, security scans.
- Required human review: Security/privacy/compliance review.
- Artifacts to create: RBAC/audit design, break-glass policy, audit schema, access review docs.
- Next-level gate: Move to Level 6 after task/workflow state can be safely persisted.

## Commercial Readiness Level 6 — Workflow Runtime

- Goal: M04 WorkOS task persistence, owner assignment, workflow transitions, SLA timers, escalation, and audit.
- Allowed work: Persist synthetic tasks, owners, transitions, SLA labels, and escalations behind approved guards.
- Forbidden work: No clinical/billing/infection finalization, EHR writeback, patient messaging, or autonomous routing beyond approved workflow semantics.
- Definition of done: Tasks persist with tenant isolation, audit, idempotency, and rollback-aware behavior.
- Required tests: Workflow tests, idempotency tests, audit tests, E2E checks.
- Required human review: Operations/safety review of workflow behavior.
- Artifacts to create: Workflow runtime spec, task schema, SLA policy, escalation rules.
- Next-level gate: Move to Level 7 after event runtime policy is approved.

## Commercial Readiness Level 7 — Event Runtime

- Goal: Event producer/consumer middleware, envelope storage, idempotency, dead-letter, audit projection, replay tooling, and event-to-workflow routing after approval.
- Allowed work: Implement event envelopes, safe producers/consumers, replay tooling, and dead-letter handling.
- Forbidden work: No uncontrolled replay, no PHI in logs, no unapproved event-to-workflow automation.
- Definition of done: Events are traceable, idempotent, tenant-safe, auditable, and replay-safe.
- Required tests: Event schema tests, replay tests, dead-letter tests, audit projection tests.
- Required human review: Architecture/security review.
- Artifacts to create: Event runtime decision packet, event storage docs, replay/dead-letter SOP.
- Next-level gate: Move to Level 8 after integration boundaries are approved.

## Commercial Readiness Level 8 — Integrations

- Goal: SMART/FHIR read-only, HL7/ADT, eligibility, payer/auth, messaging, payment, RTLS simulator, then controlled EHR/PM writeback.
- Allowed work: Add staged, simulator-first integrations with strict source status and freshness labels.
- Forbidden work: No live production credentials, uncontrolled writeback, autonomous patient messaging, payer decisions, or RTLS staff tracking without approval.
- Definition of done: Integration adapters are staged, testable, observable, and disabled by default where risky.
- Required tests: Contract tests, adapter tests, mock integration tests, security scans.
- Required human review: Integration/privacy/security review.
- Artifacts to create: Integration runbooks, credential policy, source freshness policy.
- Next-level gate: Move to Level 9 after AI governance and runtime controls are ready.

## Commercial Readiness Level 9 — AI Runtime

- Goal: Copilot model gateway, RAG, prompt registry, human review workflow, AI governance, evals, drift, safety block, tool approval, and limited low-risk drafting.
- Allowed work: Implement draft-only AI surfaces with source attribution, evals, confidence, refusal, human review, and tool approval.
- Forbidden work: No autonomous diagnosis, orders, coding, charges, claims, medical necessity, denial of care, patient messaging, or unapproved tool execution.
- Definition of done: AI outputs are draft-only, attributed, reviewable, governed, and blocked for high-risk actions.
- Required tests: AI safety evals, prompt tests, tool approval tests, hallucination/refusal tests.
- Required human review: AI governance, clinical, revenue-integrity, and privacy review.
- Artifacts to create: Prompt registry, model cards, eval reports, AI governance evidence.
- Next-level gate: Move to Level 10 after pilot readiness controls are complete.

## Commercial Readiness Level 10 — Pilot Readiness

- Goal: Security, privacy, compliance, revenue-integrity, clinical, infection-control, payer-rule, state scope-of-practice, training, support, downtime, and SOP review.
- Allowed work: Create pilot SOPs, support playbooks, training, compliance review, security controls, downtime procedures.
- Forbidden work: No production go-live, real PHI pilot, or contractual claims without signoff.
- Definition of done: Pilot package is reviewable with roles, risks, SOPs, support and training plan.
- Required tests: Pilot readiness checklist, security tests, privacy review, UAT, SOP dry run.
- Required human review: Founder, clinical, compliance, security, support, and pilot sponsor review.
- Artifacts to create: Pilot plan, SOPs, training, support, incident, downtime docs.
- Next-level gate: Move to Level 11 after pilot scope is approved.

## Commercial Readiness Level 11 — Production Readiness

- Goal: Deployment, observability, monitoring, incident response, backups, disaster recovery, performance, security review, compliance signoff, and go-live controls.
- Allowed work: Harden deployment, monitoring, backups, DR, incident response, performance, security, compliance, release management.
- Forbidden work: No go-live without formal signoffs, rollback, support, monitoring, and compliance controls.
- Definition of done: Production launch checklist is complete and signed off.
- Required tests: Full CI/CD, performance, security, DR, backup restore, incident drills, go-live rehearsal.
- Required human review: Formal go-live readiness review.
- Artifacts to create: Production runbook, release checklist, DR plan, monitoring dashboards, compliance signoff.
- Next-level gate: Production launch only after explicit authorization.
