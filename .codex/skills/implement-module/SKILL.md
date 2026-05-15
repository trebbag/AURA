---
name: implement-module
description: Use when implementing or scaffolding an AURA ClinicOS module from M00-M35.
---

# Implement Module Skill

1. Read root `AGENTS.md`.
2. Locate the module in `docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json`.
3. Locate related screens, routes, endpoints, events, tables, tests, RBAC permissions, and backlog items.
4. Produce a module implementation plan before coding.
5. Implement only the smallest safe slice requested.
6. Include API, UI, event, data, RBAC, audit, and tests only when specified or required by the source artifacts.
7. If any behavior is missing or conflicting, create `docs/spec-gaps/SPEC_GAP-####.md`.
8. Do not invent product behavior.

Required completion summary:
- module code/name;
- artifacts used;
- files changed;
- endpoints/tables/events/screens touched;
- tests run;
- SPEC_GAPs opened/resolved.
