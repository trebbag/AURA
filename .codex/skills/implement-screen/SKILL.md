---
name: implement-screen
description: Use when implementing AURA ClinicOS front-end screens, routes, UI states, and Playwright tests.
---

# Implement Screen Skill

1. Read root `AGENTS.md`.
2. Find the screen ID in `AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`.
3. Find the route in `AURA_ClinicOS_Frontend_Route_Map_v6_1.json`.
4. Find components in `AURA_ClinicOS_Frontend_Component_Registry_v6_1.json`.
5. Find related module in the module registry.
6. Use generated API client types where available.
7. Enforce RBAC rendering from the RBAC matrix.
8. Implement loading, empty, error, permission-denied, degraded-mode, audit-visible, keyboard, and screen-reader states.
9. Display module ID and screen ID in dev mode.
10. Add Playwright and accessibility coverage.
11. Create a SPEC_GAP if behavior is missing.
