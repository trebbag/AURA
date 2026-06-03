# SPEC_GAP-1138: M07 Dev-Only Task-State API Route Implementation

Status: Resolved

## Area

M07 AURA PreVisit synthetic task-state runtime.

## Source artifacts

- `docs/spec-gaps/SPEC_GAP-1137-m07-dev-task-state-api-route-decision.md`
- `apps/api/src/m07-synthetic-task-state-db-repository.mjs`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task`

## Gap

The route decision needs implementation evidence and regression coverage proving that the route remains dev-only, localhost-only, synthetic-only, and non-production.

## Decision

Option 1 is selected: implement the route as an importable dev listener factory and HTTP response builder. It may start a local Node HTTP server only when explicitly called by tests or developer review tools.

The implementation must not start a server on import, register with a production router, expose cloud routes, call a live database, write audit records, emit events, route workflows, call external systems, write back, send messages, run AI, or perform regulated product behavior.

## Safe fallback

Unknown routes, unsupported methods, query strings, unsupported fields, invalid bodies, unsupported actions, and unknown task keys return PHI-safe errors and never echo raw input.

