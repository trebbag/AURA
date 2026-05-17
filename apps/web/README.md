# AURA Staff Web App

`@aura/web` is still a controlled scaffold. It now includes a static Next.js runtime shell for source-trace review, but it does not add route handlers, API calls, database access, workflow behavior, live integration reads/writes, PHI, or product functionality.

Current implemented scope:

- source-traceable M02 Flow RTLS route/screen shell contracts;
- source-traceable M07 PreVisit route/screen shell contracts;
- source-traceable M08 FrontDesk route/screen shell contracts;
- source-traceable M11 RevCycle route/screen shell contracts;
- source-traceable M13 QualityGuard route/screen shell contracts;
- source-traceable M14 InfectionShield route/screen shell contracts;
- source-traceable M15 CareOps route/screen shell contracts;
- source-traceable M16 Rooming route/screen shell contracts;
- source-traceable M23 Copilot draft-only route/screen shell contracts;
- shell metadata for `M02-S01` through `M02-S05`;
- shell metadata for `M07-S01` through `M07-S05`;
- shell metadata for `M08-S01` through `M08-S05`;
- shell metadata for `M11-S01` through `M11-S05`;
- shell metadata for `M13-S01` through `M13-S05`;
- shell metadata for `M14-S01` through `M14-S05`;
- shell metadata for `M15-S01` through `M15-S05`;
- shell metadata for `M16-S01` through `M16-S05`;
- shell metadata for `M23-S01` through `M23-S05`;
- static Next.js pages for the five source-cataloged `/app/m02/*` route shells;
- static Next.js pages for the five source-cataloged `/app/m07/*` route shells;
- static Next.js pages for the five source-cataloged `/app/m08/*` route shells;
- static Next.js pages for the five source-cataloged `/app/m11/*` route shells;
- static Next.js pages for the five source-cataloged `/app/m13/*` route shells;
- static Next.js pages for the five source-cataloged `/app/m14/*` route shells;
- static Next.js pages for the five source-cataloged `/app/m15/*` route shells;
- static Next.js pages for the five source-cataloged `/app/m16/*` route shells;
- static Next.js pages for the five source-cataloged `/app/m23/*` route shells;
- source-specified static detail blueprints for `M02-S01` through `M02-S05` covering required layout zones, view-model fields, guardrails, data requirements, disabled mock-adapter boundary, and state behavior references;
- source-specified static detail blueprints for `M07-S01` through `M07-S05` covering required layout zones, view-model fields, guardrails, and state behavior references;
- source-specified static detail blueprints for `M08-S01` through `M08-S05` covering required layout zones, view-model fields, guardrails, and state behavior references;
- source-specified static detail blueprints for `M11-S01` through `M11-S05` covering required layout zones, view-model fields, guardrails, and state behavior references;
- source-specified static detail blueprints for `M13-S01` through `M13-S05` covering required layout zones, view-model fields, guardrails, and state behavior references;
- source-specified static detail blueprints for `M14-S01` through `M14-S05` covering required layout zones, view-model fields, guardrails, and state behavior references;
- source-specified static detail blueprints for `M15-S01` through `M15-S05` covering required layout zones, view-model fields, guardrails, data requirements, and state behavior references;
- source-specified static detail blueprints for `M16-S01` through `M16-S05` covering required layout zones, view-model fields, guardrails, and state behavior references;
- source-specified static detail blueprints for `M23-S01` through `M23-S05` covering required layout zones, view-model fields, guardrails, disabled draft-only AI boundary, and state behavior references;
- static render contracts for loading, empty, ready, needs-review, human-review-required, integration-stale, offline-degraded, permission-denied, and error states;
- action surfaces explicitly marked disabled until future source-backed implementation includes RBAC enforcement, audit logging, healthcare-safety tests, privacy controls, and approved behavior.

The M02 Flow RTLS shells do not ingest RTLS pings, call vendor RTLS adapters, call Azure IoT Hub, read edge gateways, buffer or replay events, normalize location pings, compute semantic location, compute room or asset state, calculate dwell intervals, infer patient-flow milestones, assign rooms, expose individual staff location, score staff productivity, publish events, run AI, or write back to EHR/PM systems. The mock-adapter boundary is metadata-only and disabled by default.

The M08 FrontDesk shells do not verify identity, perform eligibility checks, collect financial information, capture consent, send patient messages, publish events, or write back to EHR/PM systems.

The M11 RevCycle shells do not run eligibility, generate estimates or GFEs, collect payments, create payment plans, route financial assistance, decide payer notices, finalize codes/charges/claims, submit claims, apply collections pressure, deny care, send patient messages, publish events, or write back to EHR/PM systems.

The M13 QualityGuard shells do not evaluate measures, classify or close care gaps, record exclusions or declinations, create quality tasks, publish measure versions, calculate outcomes, export registry reports, submit quality reports, send quality outreach, determine clinical appropriateness, send patient messages, publish events, or write back to EHR/PM systems.

The M14 InfectionShield shells do not screen infection risk, determine direct-rooming, assign or release rooms, create cleaning tasks, verify cleaning, start or complete contact-time timers, confirm PPE readiness, update inventory, record equipment cleaning, reconstruct exposure windows, publish events, send patient instructions, use staff-location analytics, override infection-control policy, or write back to EHR/PM systems.

The M15 CareOps shells do not detect care-management eligibility, determine clinical appropriateness, determine payer coverage, activate care programs, capture consent, create or approve care plans, open monthly service periods, track monthly time/activity, calculate billing readiness, decide duplicate-billing risk, start TCM workflows, assign RPM devices, route care-management tasks, send patient outreach, publish events, run AI, or write back to EHR/PM systems.

The M16 Rooming shells do not record vitals, complete screenings, execute standing orders, verify telehealth identity/location, triage red flags, complete rooming, finalize handoffs, publish events, or write back to EHR/PM systems.

The M23 Copilot shells do not call model gateways or Azure OpenAI, retrieve RAG sources, execute prompts, execute tools, run agents, generate AI output, classify risk, calculate confidence, perform source attribution, approve/reject outputs, evaluate models, detect hallucinations or drift, persist audit logs, publish events, send patient messages, make clinical/billing/coding/medical-necessity/legal/financial decisions, place orders, deny care, override infection-control policy, or write back to EHR/PM systems.

Run local checks from the repository root:

```bash
pnpm --filter @aura/web test
pnpm --filter @aura/web build
```

Future UI work must keep using the front-end screen catalog, route map, component registry, RBAC matrix, module registry, test plan, and AGENTS.md. If a screen behavior is missing or contradictory, create a `SPEC_GAP` rather than inventing functionality.
