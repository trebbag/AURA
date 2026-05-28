# Current Active Build

Status: Review

## Active phase

Phase 5 - Admin, platform, and enterprise UI

## Current default build unit

One full module per review cycle.

## Current module

M26 - AURA Data Cloud

## Current objective

Build a high-fidelity synthetic product UI for the full M26 Data module.

## Required M26 routes

- /app/m26/data-cloud-console
- /app/m26/knowledge-graph-explorer
- /app/m26/search-vector-admin
- /app/m26/retention-policy-board
- /app/m26/data-quality-monitor

## Required M26 product experience

The user must see:
- synthetic Data package cards;
- green/yellow/red/black Data-readiness status;
- review lanes for Data Cloud review, graph review, search/vector review, retention review, quality review, data-ready, and human-review-needed states;
- owner assignments;
- due windows;
- canonical entity labels;
- graph node labels;
- graph edge labels;
- event-envelope labels;
- lineage labels;
- retention-policy labels;
- search-index labels;
- vector metadata labels;
- warehouse labels;
- data-quality labels;
- route-specific product workbenches for the Data Cloud console, knowledge graph explorer, search/vector admin, retention policy board, and data quality monitor;
- disabled database access, data-quality jobs, graph mutation, search index updates, vector-store queries, retention execution, warehouse loads, warehouse queries, lineage mutation, API, audit, event, workflow, external-integration, patient-message, clinical, billing, infection-control, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter Data review items;
- sort Data review items;
- select synthetic Data review item;
- open Data drawer;
- mark synthetic Data evidence reviewed;
- assign synthetic owner label;
- move synthetic Data lane;
- add synthetic entity note;
- add synthetic graph note;
- add synthetic search note;
- add synthetic retention note;
- add synthetic lineage note;
- add synthetic quality note.

## Forbidden runtime actions

- API calls;
- database reads or writes;
- warehouse loads;
- warehouse queries;
- vector-store queries;
- search index updates;
- graph mutation;
- lineage mutation;
- retention execution;
- data-quality job execution;
- canonical entity mutation;
- event-envelope persistence;
- authentication;
- authorization;
- RBAC enforcement;
- ABAC enforcement;
- audit event logging;
- audit persistence;
- event emission;
- event consumption;
- workflow routing;
- EHR/PM writeback;
- external integration calls;
- patient messaging;
- clinical/billing/coding/claim/order finalization;
- medical necessity decisions;
- infection-control overrides;
- AI behavior.

## Stop condition

M26 is complete as a synthetic full module and is ready for user review.

Do not proceed to M28, M29, or any other module until the user approves or says "Continue with the plan."
