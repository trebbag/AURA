# Current Active Build

Status: Review

## Active phase

Phase 5 - Admin, platform, and enterprise UI

## Current default build unit

One full module per review cycle.

## Current module

M28 - AURA Rules Studio

## Current objective

Build a high-fidelity synthetic product UI for the full M28 Rules Studio module.

## Required M28 routes

- /app/m28/rules-studio
- /app/m28/standing-order-builder
- /app/m28/payer-rule-editor
- /app/m28/stop-logic-matrix
- /app/m28/simulation-test-harness

## Required M28 product experience

The user must see:
- synthetic Rules package cards;
- green/yellow/red/black Rules-readiness status;
- review lanes for rules review, standing-order review, payer-rule review, stop-logic review, simulation review, rules-ready, and human-review-needed states;
- owner assignments;
- due windows;
- rule-set labels;
- condition labels;
- action labels;
- standing-order labels;
- payer-rule labels;
- stop-logic labels;
- simulation labels;
- approval labels;
- rollback labels;
- decision-trace labels;
- route-specific product workbenches for Rules Studio, standing order builder, payer rule editor, stop logic matrix, and simulation test harness;
- disabled rule authoring execution, rule simulation, rule approval, rule activation, rule rollback, policy enforcement, standing-order activation, payer-rule evaluation, medical-necessity decisions, API, audit, event, database, workflow, writeback, external-integration, patient-message, clinical, billing, infection-control, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter Rules review items;
- sort Rules review items;
- select synthetic Rules review item;
- open Rules drawer;
- mark synthetic Rules evidence reviewed;
- assign synthetic owner label;
- move synthetic Rules lane;
- add synthetic rule-set note;
- add synthetic condition note;
- add synthetic action note;
- add synthetic payer-rule note;
- add synthetic stop-logic note;
- add synthetic simulation note.

## Forbidden runtime actions

- API calls;
- rule authoring execution;
- rule simulation execution;
- rule approval;
- rule activation;
- rule rollback;
- policy enforcement;
- standing-order activation;
- payer-rule evaluation;
- medical necessity decisions;
- authentication;
- authorization;
- RBAC enforcement;
- ABAC enforcement;
- audit event logging;
- audit persistence;
- event emission;
- event consumption;
- database writes;
- workflow routing;
- EHR/PM writeback;
- payer calls;
- model gateway calls;
- external integration calls;
- patient messaging;
- clinical/billing/coding/claim/order finalization;
- infection-control overrides;
- AI behavior.

## Stop condition

M28 is complete as a synthetic full module and is ready for user review.

Do not proceed to M29, M30, or any other module until the user approves or says "Continue with the plan."
