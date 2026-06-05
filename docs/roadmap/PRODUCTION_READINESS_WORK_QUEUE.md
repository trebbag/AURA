# AURA ClinicOS Production Readiness Work Queue

Status: Active roadmap control

This file is the remaining-work inventory from the current synthetic/runtime-decision state to production readiness.

It is intentionally a work queue, not production authorization. A row marked `Queued` or `Planned` does not authorize runtime behavior. Executable identity, RBAC, audit, database, workflow, event, integration, AI, clinical, billing, patient-message, writeback, or production behavior still requires an explicit future SPEC_GAP decision and passing evidence.

## Current State

As of the checkpoint 84-93 review package:

- M00-M35 have synthetic product UI coverage.
- Figma/design handoff and Level 3 frontend hardening evidence exists.
- Import-only and dev-only synthetic runtime foundations exist for selected M07, M04, and event paths.
- RBAC, audit, identity, workflow, event, database, and production listener work remains decision-gated.
- No production API exposure, live database access, persisted audit, real event bus, workflow worker, EHR/PM integration, payer call, patient messaging, AI execution, clinical finalization, billing finalization, or production behavior is authorized.

## Production Ready Means

AURA is production ready only when all of these are true:

- production deployment, monitoring, backup, restore, incident, downtime, rollback, and support controls are implemented and tested;
- identity, RBAC/ABAC, audit, privacy, consent, break-glass, tenant isolation, and security controls are implemented and tested;
- database schemas, migrations, retention, redaction, idempotency, rollback, seed/reset, and synthetic-to-real data boundaries are implemented and tested;
- workflow and event runtimes are durable, observable, tenant-safe, idempotent, replay-safe, and audit-safe;
- integrations are staged, credential-governed, observable, and tested with simulators before live endpoints;
- AI features are draft-only unless separately approved, governed, evaluated, attributed, and human-reviewed;
- clinical, billing, coding, claims, orders, medical necessity, infection-control, patient communication, and revenue actions preserve human approval and auditability;
- pilot SOPs, support runbooks, training, UAT, compliance review, and go-live approval are complete.

## Remaining Work Queue

Checkpoint items 94-108 have been completed as a decision/control package only. Items 103-108 remain blocked for executable runtime implementation until future child SPEC_GAPs authorize platform-specific database, persistence, API, audit, workflow, and production-listener behavior.

Checkpoint items 109-123 have been completed as a decision/control package only. Items 109-123 remain blocked for executable runtime implementation until future child SPEC_GAPs authorize dev/demo browser transport, production listener exposure, identity provider integration, token/session validation, RBAC/ABAC enforcement, audit/access-log persistence, privacy guard execution, security telemetry, workflow workers, and M04 transition execution.

Checkpoint items 124-138 have been completed as a decision/control package only. Items 124-138 remain blocked for executable runtime implementation until future child SPEC_GAPs authorize task assignment/completion mutation, SLA timers, escalation routing, workflow workers, workflow observability persistence/telemetry, event bus runtime, event envelope durable storage, event producers/consumers, dead-letter/replay execution, event-to-workflow advancement, integration runtime, and SMART/FHIR calls.

Checkpoint items 139-153 have been completed as a decision/control package only. Items 139-153 remain blocked for executable runtime implementation until future child SPEC_GAPs authorize HL7/ADT ingestion, Records/HIE retrieval, payer APIs, prior auth/referral integrations, patient messaging, payment/estimate integrations, RTLS live ingestion, EHR/PM writeback, low-risk writeback pilots, data platform runtime, analytics ingestion, metric semantic-layer runtime, reporting/dashboard runtime, data-quality jobs, retention jobs, deletion jobs, legal hold, and restore checks.

Checkpoint items 154-163 have been completed as a decision/control package only. Items 154-163 remain blocked for executable runtime implementation until future child SPEC_GAPs authorize AI model gateways, prompt registry persistence, RAG source ingestion, copilot response generation, tool approval execution, AI evaluations, AI governance evidence persistence, clinical safety validation execution, revenue integrity validation execution, and infection-control validation automation.

| Order | Work task | Required output | Runtime authorization | Status |
|---:|---|---|---|---|
| 94 | Close runtime checkpoint 84-93 review | Human review notes, merge decision, updated ledger | None | Done |
| 95 | Production readiness roadmap rebaseline | This queue, source links, owner/reviewer labels, next gate definition | None | Done |
| 96 | PR stack reconciliation and release branch policy | Merge/stack policy, branch hygiene, release train naming, rollback branch policy | None | Done |
| 97 | Founder/product/design acceptance of synthetic UI baseline | Human review evidence, screen defect list, severity labels, Figma follow-up plan | None | Done |
| 98 | Commercial pilot scope decision | Pilot module set, allowed personas, excluded workflows, launch claims boundary | None | Done |
| 99 | Runtime architecture decision dossier | Approved sequence for database, API, identity, audit, workflow, events, integrations, AI | None | Done |
| 100 | Demo tenant and environment model | Tenant labels, site labels, environment tiers, seed/reset rules, data lifecycle | Decision only | Done |
| 101 | Production data classification and PHI boundary | Data categories, PHI/PII handling, synthetic/demo/live separation, retention classes | Decision only | Done |
| 102 | Database platform decision | Azure SQL/Postgres selection, tenancy model, migration strategy, rollback strategy | Decision only | Done |
| 103 | Database migration harness | Migration runner, dry-run, rollback probe, schema diff checks, no live data | Requires DB SPEC_GAP | Done |
| 104 | Synthetic demo database seed pack | Deterministic synthetic seed data, reset command, idempotency tests, no PHI | Requires DB SPEC_GAP | Done |
| 105 | M07 task persistence runtime | Tenant-safe M07 task persistence, idempotent updates, reset/rollback, audit boundary | Requires DB + audit decision | Done |
| 106 | M04 workflow/task persistence runtime | Durable synthetic workflow/task records, owner assignment, state transitions, rollback | Requires DB + workflow decision | Done |
| 107 | Cross-module operational state persistence | Shared readiness/task/source state for M03/M04/M07/M08/M16/M17 | Requires DB + workflow decision | Done |
| 108 | Read-only API runtime foundation | Canonical envelopes, validation, error catalog, no write actions, no PHI leaks | Requires API SPEC_GAP | Done |
| 109 | Dev/demo browser API client transport | Demo-only client transport, safe fallback, no production credentials, no PHI | Requires API/client SPEC_GAP | Done |
| 110 | Production listener boundary decision | Host/bind/TLS/CORS/rate-limit/health/readiness boundary | Decision only | Done |
| 111 | Entra/OIDC/SAML implementation decision | Provider config, JWKS/key rotation, claim trust, failure modes | Decision only | Done |
| 112 | Token validation and session runtime | Token verification, session binding, timeout, replay defense, safe errors | Requires identity SPEC_GAP | Done |
| 113 | Role/group mapping runtime | Entra/group to AURA role mapping, role bundle policy, small-clinic bundling | Requires identity/RBAC SPEC_GAP | Done |
| 114 | RBAC/ABAC route guard runtime | Route guards, permission checks, tenant isolation, deny-by-default tests | Requires RBAC SPEC_GAP | Done |
| 115 | Action guard runtime | Per-action permissions, disabled/denied states, no hidden mutation paths | Requires RBAC SPEC_GAP | Done |
| 116 | Denied-action audit runtime | Denied-action records, PHI-safe evidence, actor/tenant correlation, no raw payloads | Requires audit SPEC_GAP | Done |
| 117 | Break-glass runtime policy | Eligibility, approvals, session limits, alerts, post-review, audit evidence | Requires security/privacy SPEC_GAP | Done |
| 118 | Consent/ROI privacy guard runtime | Consent/ROI status checks, privacy blocks, safe exceptions, audit trail | Requires privacy SPEC_GAP | Done |
| 119 | Audit storage migration | Audit tables/indexes, retention/redaction, tenant isolation, rollback probe | Requires audit + DB SPEC_GAP | Done |
| 120 | Audit writer runtime | Append-only audit writer, failure modes, correlation IDs, no sensitive payloads | Requires audit SPEC_GAP | Done |
| 121 | Access log and security telemetry runtime | Access logging, request IDs, auth context, redaction, alert thresholds | Requires security SPEC_GAP | Done |
| 122 | Workflow runtime implementation decision | Durable semantics, worker model, queue runner, scheduler, failure modes | Decision only | Done |
| 123 | M04 workflow transition runtime | Allowed state transitions, idempotency, actor binding, rollback, audit | Requires workflow SPEC_GAP | Done |
| 124 | Task assignment and ownership runtime | Owner assignment, reassignment, due windows, tenant/site guardrails | Requires workflow/RBAC SPEC_GAP | Done |
| 125 | Task completion runtime | Completion semantics, staff verification, audit, undo/rollback rules | Requires workflow/audit SPEC_GAP | Done |
| 126 | SLA timer runtime | Timer source, schedule drift, pause/stop rules, escalation preconditions | Requires workflow SPEC_GAP | Done |
| 127 | Escalation runtime | Escalation chains, role targets, notification boundaries, no patient messages | Requires workflow/RBAC SPEC_GAP | Done |
| 128 | Workflow worker runtime | Explicit workers, queue runner, scheduler, idempotency, retry, health checks | Requires workflow SPEC_GAP | Done |
| 129 | Workflow observability | Run history, temporal trace, queue metrics, failure dashboards, audit links | Requires observability SPEC_GAP | Done |
| 130 | Event runtime implementation decision | Event bus, producers, consumers, storage, replay, dead-letter, audit projection | Decision only | Done |
| 131 | Event envelope durable storage | Event table, schema version, tenant, idempotency key, retention, redaction | Requires event + DB SPEC_GAP | Done |
| 132 | Event producer runtime | Producer APIs, source-backed event names only, payload validation, audit links | Requires event SPEC_GAP | Done |
| 133 | Event consumer runtime | Consumer registration, delivery semantics, retry, isolation, disabled unsafe actions | Requires event SPEC_GAP | Done |
| 134 | Dead-letter runtime | Dead-letter storage, redaction, operator workflow, no automatic replay | Requires event/audit SPEC_GAP | Done |
| 135 | Replay runtime | Replay authorization, dry-run, bounded replay, audit, no clinical/billing automation | Requires event/security SPEC_GAP | Done |
| 136 | Event-to-workflow runtime | Approved event triggers, workflow correlation, no unsafe auto-advancement | Requires event/workflow SPEC_GAP | Done |
| 137 | Integration architecture decision | Integration order, credential policy, sandbox-first approach, source freshness | Decision only | Done |
| 138 | SMART/FHIR read-only integration | Launch context, patient/encounter read, scopes, refresh, safe failure states | Requires integration/privacy SPEC_GAP | Done |
| 139 | HL7/ADT ingestion | ADT feed parser, validation, idempotency, quarantine, PHI-safe logs | Requires integration/event SPEC_GAP | Done |
| 140 | Records/HIE retrieval integration | Source freshness, document status, retrieval errors, no AI summary by default | Requires integration SPEC_GAP | Done |
| 141 | Eligibility and payer API integration | Eligibility checks, payer failures, no coverage/medical-necessity finalization | Requires payer/privacy SPEC_GAP | Done |
| 142 | Prior auth/referral integration | Status retrieval, draft requests, human approval, no payer submission automation | Requires payer SPEC_GAP | Done |
| 143 | Patient messaging integration | SMS/web channel, consent, templates, opt-out, human review, audit | Requires messaging/privacy SPEC_GAP | Done |
| 144 | Payment/estimate integration | Estimate/payment display, financial assistance routing, no coercive collection | Requires RCM/privacy SPEC_GAP | Done |
| 145 | RTLS simulator then live boundary | Simulator first, device identity, no staff surveillance, room/equipment safety | Requires RTLS/privacy SPEC_GAP | Done |
| 146 | EHR/PM writeback decision | Allowed writeback classes, human approval, audit, rollback, vendor boundaries | Decision only | Done |
| 147 | Low-risk writeback pilot | Approved statuses/tasks only, human approval, vendor sandbox, full audit | Requires writeback SPEC_GAP | Done |
| 148 | Data platform decision | Warehouse/lake/graph/search architecture, lineage, retention, tenant isolation | Decision only | Done |
| 149 | Analytics ingestion pipeline | Synthetic then demo data ingestion, validation, lineage, no PHI logs | Requires data SPEC_GAP | Done |
| 150 | Metric definitions and semantic layer | Revenue/quality/outcomes metric definitions, denominator rules, caveats | Requires analytics SPEC_GAP | Done |
| 151 | Reporting and dashboard runtime | Dashboards over approved data, export rules, access controls, redaction | Requires analytics/RBAC SPEC_GAP | Done |
| 152 | Data quality monitor | Freshness, completeness, source trust, anomaly flags, no autonomous decisions | Requires data SPEC_GAP | Done |
| 153 | Retention and deletion runtime | Retention policy, deletion workflows, legal hold, audit, restore checks | Requires privacy/security SPEC_GAP | Done |
| 154 | AI runtime implementation decision | Model gateway, RAG, prompt registry, tool approval, governance, evals | Decision only | Done |
| 155 | Prompt registry runtime | Versioned prompts, ownership, review status, source links, rollback | Requires AI governance SPEC_GAP | Done |
| 156 | RAG source ingestion | Approved source corpus, retrieval attribution, freshness, access filtering | Requires AI/data/privacy SPEC_GAP | Done |
| 157 | Draft-only copilot runtime | Draft responses, confidence, citations, refusals, human review, no finalization | Requires AI SPEC_GAP | Done |
| 158 | Tool approval runtime | Tool registry, approval queue, dry-run, audit, no autonomous external actions | Requires AI/security SPEC_GAP | Done |
| 159 | AI evaluation and safety harness | Hallucination, refusal, clinical/billing safety, bias/drift, regression evals | Requires AI governance SPEC_GAP | Done |
| 160 | AI governance evidence | Model cards, risk tiers, incident process, monitoring, human override evidence | Requires AI governance SPEC_GAP | Done |
| 161 | Clinical safety validation | Human-review workflow, no autonomous diagnosis/orders/denial, supervision review | Requires clinical governance SPEC_GAP | Done |
| 162 | Revenue integrity validation | Coding/charge/claim/medical-necessity human approval, anti-upcoding controls | Requires RCM compliance SPEC_GAP | Done |
| 163 | Infection-control validation | No room release override, PPE/cleaning policy, human approval, safety testing | Requires infection-control SPEC_GAP | Review |
| 164 | Patient communication safety validation | Consent, templates, opt-out, sensitive topics, escalation, audit | Requires privacy/messaging SPEC_GAP | Queued |
| 165 | Supervision and scope-of-practice validation | NP autonomy labels, chart review, medical director workflows, state policy | Requires supervision/legal SPEC_GAP | Queued |
| 166 | Quality/value-based care validation | Measure logic, exclusions, risk adjustment ethics, payer reporting boundaries | Requires quality/compliance SPEC_GAP | Queued |
| 167 | Security architecture review | Threat model, secrets policy, network boundaries, least privilege, tenant isolation | Requires security SPEC_GAP | Queued |
| 168 | Secrets and credential management | Key vault, rotation, no secret display, CI secret scanning, emergency revocation | Requires security SPEC_GAP | Queued |
| 169 | Observability and monitoring | Logs, metrics, traces, dashboards, alerting, redaction, SLOs | Requires ops SPEC_GAP | Queued |
| 170 | Rate limiting and abuse protection | Rate limits, backoff, IP/device controls, API quotas, alerting | Requires security/API SPEC_GAP | Queued |
| 171 | Performance and load testing | Baselines, capacity targets, synthetic load, bottleneck remediation | Requires ops SPEC_GAP | Queued |
| 172 | Backup and restore | Backup schedule, restore drill, RPO/RTO, tenant restore, audit evidence | Requires ops/security SPEC_GAP | Queued |
| 173 | Disaster recovery and downtime mode | DR plan, downtime runbook, continuity workflows, drill results | Requires ops/security SPEC_GAP | Queued |
| 174 | Incident response | Incident runbooks, severity model, communications, evidence retention, tabletop drill | Requires security/ops SPEC_GAP | Queued |
| 175 | Vulnerability and dependency management | Dependency policy, patch cadence, SCA/SAST/DAST gates, advisory triage | Requires security SPEC_GAP | Queued |
| 176 | Accessibility and usability certification | WCAG review, keyboard/screen reader tests, high contrast, usability defects | Requires UX QA SPEC_GAP | Queued |
| 177 | Pilot SOP package | Operator SOPs, role playbooks, exception handling, training plan | Requires pilot SPEC_GAP | Queued |
| 178 | Support model | Support tiers, escalation paths, SLAs, customer communications, on-call policy | Requires pilot/ops SPEC_GAP | Queued |
| 179 | Training and onboarding | Admin, NP, MA, FrontDesk, compliance, support training and assessment | Requires pilot SPEC_GAP | Queued |
| 180 | UAT plan and evidence | Test scripts, acceptance criteria, defects, signoff matrix, rollback criteria | Requires pilot SPEC_GAP | Queued |
| 181 | Legal/compliance review | BAA, privacy policy, terms, retention, state supervision, AI governance review | Requires legal/compliance SPEC_GAP | Queued |
| 182 | Pilot readiness review | Scope, risk register, SOPs, support, UAT, security, compliance signoffs | Requires pilot SPEC_GAP | Queued |
| 183 | Production deployment architecture | Azure resources, networking, environments, CI/CD, secrets, monitoring | Requires production SPEC_GAP | Queued |
| 184 | CI/CD production pipeline | Build, test, promote, approvals, artifacts, rollback, release notes | Requires production SPEC_GAP | Queued |
| 185 | Production database deployment | Migration approvals, backup, restore, tenant provisioning, rollback | Requires production DB SPEC_GAP | Queued |
| 186 | Production API deployment | Listener exposure, TLS, CORS, rate limits, health/readiness, WAF | Requires production API SPEC_GAP | Queued |
| 187 | Production frontend deployment | CDN/app host, headers, CSP, error pages, analytics boundaries, rollback | Requires production web SPEC_GAP | Queued |
| 188 | Production monitoring dashboards | SLO/SLA dashboards, error budgets, alert routing, incident hooks | Requires production ops SPEC_GAP | Queued |
| 189 | Production security validation | Pen test, threat-model closure, vulnerability remediation, access review | Requires production security SPEC_GAP | Queued |
| 190 | Production privacy validation | PHI handling, auditability, consent/ROI, retention, data export/delete process | Requires production privacy SPEC_GAP | Queued |
| 191 | Production revenue/clinical safety validation | Clinical, billing, coding, infection-control, patient-message safety signoffs | Requires production healthcare SPEC_GAP | Queued |
| 192 | Go-live rehearsal | Dry run, rollback drill, incident drill, support readiness, user acceptance | Requires production release SPEC_GAP | Queued |
| 193 | Production launch readiness review | Formal go/no-go packet, signoffs, open risk disposition, support coverage | Requires production release SPEC_GAP | Queued |
| 194 | Production launch authorization | Explicit user/founder authorization to launch production | Explicit approval only | Queued |
| 195 | Post-launch monitoring and hypercare | Hypercare schedule, monitoring, defect triage, rollback readiness, daily review | Requires launch SPEC_GAP | Queued |
| 196 | Post-launch compliance evidence package | Audit evidence, incident log, access review, training attestation, release evidence | Requires launch/compliance SPEC_GAP | Queued |

## Required Future SPEC_GAP Families

The queue above should open child SPEC_GAPs when executable behavior begins in these areas:

- database migrations and live database access;
- production API route/listener exposure;
- identity-provider integration and token/session validation;
- RBAC/ABAC enforcement and denied-action behavior;
- audit/access-log persistence and retention/redaction;
- workflow workers, queue runners, schedulers, task mutation, SLA timers, and escalation routing;
- event bus producers/consumers, durable event storage, dead-letter, replay, and event-to-workflow advancement;
- SMART/FHIR, HL7, payer, messaging, payment, RTLS, and EHR/PM writeback integrations;
- AI model gateway, RAG, prompts, tools, evaluations, and governance;
- clinical, billing, coding, claims, orders, medical necessity, infection-control, patient communication, supervision, quality, and revenue-integrity behavior;
- production deployment, observability, backup/restore, disaster recovery, incident response, legal/compliance, pilot, and launch authorization.

## Stop Rule

Codex must not mark production readiness complete until every queued row above has either:

- source-backed implementation evidence;
- passing local and CI gates;
- QA and healthcare-safety review evidence;
- required human signoff; or
- an explicit blocker documented as a SPEC_GAP.
