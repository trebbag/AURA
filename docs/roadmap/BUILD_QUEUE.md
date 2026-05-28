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
2. mark the next queued module `Next`;
3. build that full module;
4. stop again at `Review`.

## Queue

| Order | Module | Build unit | Status |
|---:|---|---|---|
| 1 | M07 PreVisit | Full synthetic product UI module | Done |
| 2 | M08 FrontDesk | Full synthetic product UI module | Done |
| 3 | M16 Rooming | Full synthetic product UI module | Done |
| 4 | M17 NP Cockpit | Full synthetic product UI module | Done |
| 5 | M04 Work Queues | Full synthetic product UI module | Done |
| 6 | M03 Readiness Graph | Full synthetic product UI module | Done |
| 7 | M11 RevCycle | Full synthetic product UI module | Done |
| 8 | M12 Auth | Full synthetic product UI module | Done |
| 9 | M13 QualityGuard | Full synthetic product UI module | Done |
| 10 | M15 CareOps | Full synthetic product UI module | Done |
| 11 | M21 Charge Integrity | Full synthetic product UI module | Done |
| 12 | M33 Value Studio | Full synthetic product UI module | Done |
| 13 | M19 Command Center | Full synthetic product UI module | Done |
| 14 | M14 InfectionShield | Full synthetic product UI module | Done |
| 15 | M02 Flow RTLS | Full synthetic product UI module | Done |
| 16 | M20 AssetOps | Full synthetic product UI module | Done |
| 17 | M35 Resilience | Full synthetic product UI module | Done |
| 18 | M18 Patient Concierge | Full synthetic product UI module | Done |
| 19 | M27 Hybrid Care | Full synthetic product UI module | Review |
| 20 | M23 Copilot UI | Full synthetic product UI module | Queued |
| 21 | M24 AI Governance | Full synthetic product UI module | Queued |
| 22 | M00 Admin Studio | Full synthetic product UI module | Queued |
| 23 | M01 Trust | Full synthetic product UI module | Queued |
| 24 | M25 Integration Hub | Full synthetic product UI module | Queued |
| 25 | M26 Data Cloud | Full synthetic product UI module | Queued |
| 26 | M28 Rules Studio | Full synthetic product UI module | Queued |
| 27 | M29 Excellence Loop | Full synthetic product UI module | Queued |
| 28 | M30 Service Playbooks | Full synthetic product UI module | Queued |
| 29 | M31 Specialty Packs | Full synthetic product UI module | Queued |
| 30 | M32 Supervision | Full synthetic product UI module | Queued |
| 31 | M34 Developer Platform | Full synthetic product UI module | Queued |
