# AURA ClinicOS Build Queue

Status: Active

## Rules

Codex must build the next module or checkpoint marked `Next`.

After completing a module/checkpoint:
1. mark it `Review`;
2. update docs/generated/build-ledger.md;
3. run tests;
4. stop.

After the user approves and says “Continue with the plan”:
1. mark the reviewed module/checkpoint `Done` if the evidence exists;
2. mark the earliest queued module/checkpoint `Next`;
3. build that full module/checkpoint;
4. stop again at `Review`.

A module may be marked `Done` only when full synthetic product UI evidence exists: source-backed routes, a product client, synthetic state/fixtures where useful, secondary dev traceability, disabled runtime boundaries, smoke coverage, and ledger evidence.

## Commercial readiness lanes

Current work remains in these lanes only:
- Synthetic UI
- Figma Baseline
- Import-only Synthetic Runtime

Do not move any module into Demo Backend, RBAC/Audit enforcement, executable Workflow Runtime, executable Event Runtime, Integration Runtime, AI Runtime, or Production Hardening without a later explicit decision.

## Queue

| Order | Module | Build unit | Commercial readiness lane | Status |
|---:|---|---|---|---|
| 1 | M07 PreVisit | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 2 | M08 FrontDesk | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 3 | M16 Rooming | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 4 | M17 NP Cockpit | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 5 | M04 Work | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 6 | M03 Readiness Graph | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 7 | M05 Panel | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 8 | M06 Access | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 9 | M09 Records | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 10 | M10 Medication Sentinel | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 11 | M11 RevCycle | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 12 | M12 Auth | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 13 | M13 QualityGuard | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 14 | M15 CareOps | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 15 | M21 Charge Integrity | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 16 | M33 Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 17 | M22 Intelligence | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 18 | M19 Command Center | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 19 | M14 InfectionShield | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 20 | M02 Flow RTLS | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 21 | M20 AssetOps | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 22 | M35 Security Operations, Incident Response, Business Continuity, and Downtime Mode | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 23 | M18 Patient Concierge | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 24 | M27 VirtualCare | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 25 | M23 Copilot | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 26 | M24 Govern | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 27 | M00 Admin Studio | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 28 | M01 Trust | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 29 | M25 Integrate | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 30 | M26 Data | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 31 | M28 Rules Studio | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 32 | M29 Excellence | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 33 | M30 Primary Care Service Playbook Engine | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 34 | M31 Specialty Pack Framework and Enterprise Multispecialty Expansion | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 35 | M32 Supervision, Medical Director, Credentialing, and Chart Review Operations | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 36 | M34 Developer Platform, SDK, Internal Tools, and Codex Build Harness | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |

## Commercial Readiness Checkpoints

These checkpoints are not module builds and do not authorize runtime behavior.

| Order | Checkpoint | Build unit | Commercial readiness lane | Status |
|---:|---|---|---|---|
| 37 | Synthetic product UI queue closure | Roadmap and evidence reconciliation checkpoint | Synthetic UI / Figma Baseline | Done |
| 38 | Level 3 design system and frontend hardening | Non-runtime frontend hardening checkpoint | Design System / Frontend Hardening | Done |
| 39 | Level 3 responsive visual matrix | Representative route and viewport review matrix | Design System / Frontend Hardening | Done |
| 40 | Level 3 responsive screenshot review | Screenshot capture, visual defect fix, and Figma responsive notes | Design System / Frontend Hardening | Done |
| 41 | Level 3 module-family visual QA | Focused module-family screenshot review and route-nav primitive extraction | Design System / Frontend Hardening | Done |
| 42 | Import-only synthetic event and workflow runtime foundation | Process-local event/workflow foundation with no listeners, persistence, workers, buses, external calls, or product behavior | Import-only Synthetic Runtime | Done |
| 43 | M07 DB persistence decision and M04 dev workflow route | Decision-only M07 database-backed synthetic task-state persistence packet plus explicit-start localhost-only M04 synthetic workflow-state route | Import-only Synthetic Runtime / Dev-Only Synthetic API | Review |
