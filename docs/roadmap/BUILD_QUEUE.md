# AURA ClinicOS Build Queue

Status: Active

## Rules

Codex must build the next module marked `Next`.

After completing a module:
1. mark it `Review`;
2. update docs/generated/build-ledger.md;
3. run tests;
4. stop.

After the user approves and says “Continue with the plan”:
1. mark the reviewed module `Done`;
2. mark the earliest queued module `Next`;
3. build that full module;
4. stop again at `Review`.

Reconciliation note: modules inserted into earlier phases after prior review cycles remain `Queued` until their full synthetic product UI modules are actually built and tested. Do not mark M05, M06, M09, M10, or M22 as `Done` based on static shell coverage alone.

## Queue

| Order | Module | Build unit | Status |
|---:|---|---|---|
| 1 | M07 PreVisit | Full synthetic product UI module | Done |
| 2 | M08 FrontDesk | Full synthetic product UI module | Done |
| 3 | M16 Rooming | Full synthetic product UI module | Done |
| 4 | M09 Records | Full synthetic product UI module | Queued |
| 5 | M10 Medication Sentinel | Full synthetic product UI module | Queued |
| 6 | M17 NP Cockpit | Full synthetic product UI module | Done |
| 7 | M04 Work Queues | Full synthetic product UI module | Done |
| 8 | M03 Readiness Graph | Full synthetic product UI module | Done |
| 9 | M05 Panel | Full synthetic product UI module | Queued |
| 10 | M06 Access | Full synthetic product UI module | Queued |
| 11 | M11 RevCycle | Full synthetic product UI module | Done |
| 12 | M12 Auth | Full synthetic product UI module | Done |
| 13 | M13 QualityGuard | Full synthetic product UI module | Done |
| 14 | M15 CareOps | Full synthetic product UI module | Done |
| 15 | M21 Charge Integrity | Full synthetic product UI module | Done |
| 16 | M33 Value Studio | Full synthetic product UI module | Done |
| 17 | M22 Intelligence | Full synthetic product UI module | Queued |
| 18 | M19 Command Center | Full synthetic product UI module | Done |
| 19 | M14 InfectionShield | Full synthetic product UI module | Done |
| 20 | M02 Flow RTLS | Full synthetic product UI module | Done |
| 21 | M20 AssetOps | Full synthetic product UI module | Done |
| 22 | M35 Resilience | Full synthetic product UI module | Done |
| 23 | M18 Patient Concierge | Full synthetic product UI module | Done |
| 24 | M27 Hybrid Care | Full synthetic product UI module | Review |
| 25 | M23 Copilot UI | Full synthetic product UI module | Queued |
| 26 | M24 AI Governance | Full synthetic product UI module | Queued |
| 27 | M00 Admin Studio | Full synthetic product UI module | Queued |
| 28 | M01 Trust | Full synthetic product UI module | Queued |
| 29 | M25 Integration Hub | Full synthetic product UI module | Queued |
| 30 | M26 Data Cloud | Full synthetic product UI module | Queued |
| 31 | M28 Rules Studio | Full synthetic product UI module | Queued |
| 32 | M29 Excellence Loop | Full synthetic product UI module | Queued |
| 33 | M30 Service Playbooks | Full synthetic product UI module | Queued |
| 34 | M31 Specialty Packs | Full synthetic product UI module | Queued |
| 35 | M32 Supervision | Full synthetic product UI module | Queued |
| 36 | M34 Developer Platform | Full synthetic product UI module | Queued |
