# Current Active Build

Status: Review

## Active phase

Phase 5 - Admin, platform, and enterprise UI

## Current default build unit

One full module per review cycle.

## Current module

M29 - AURA Excellence Loop

## Current objective

Build a high-fidelity synthetic product UI for the full M29 Excellence Loop module.

## Required M29 routes

- /app/m29/excellence-loop-board
- /app/m29/defect-log
- /app/m29/training-assignment-tracker
- /app/m29/root-cause-analysis-canvas
- /app/m29/improvement-experiment-tracker

## Required M29 product experience

The user must see:
- synthetic Excellence package cards;
- green/yellow/red/black Excellence-readiness status;
- review lanes for excellence-loop review, defect review, training review, RCA review, experiment review, excellence-ready, and human-review-needed states;
- owner assignments;
- due windows;
- defect labels;
- root-cause labels;
- corrective-action labels;
- training labels;
- playbook labels;
- reliability metric labels;
- review meeting labels;
- experiment labels;
- verification labels;
- no-blame review labels;
- route-specific product workbenches for Excellence Loop board, defect log, training assignment tracker, root cause analysis canvas, and improvement experiment tracker;
- disabled defect creation, root-cause assignment, improvement action creation, training assignment, playbook publishing, excellence workflow routing, API, audit, event, database, workflow, writeback, external-integration, patient-message, clinical, billing, infection-control, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter Excellence review items;
- sort Excellence review items;
- select synthetic Excellence review item;
- open Excellence drawer;
- mark synthetic Excellence evidence reviewed;
- assign synthetic owner label;
- move synthetic Excellence lane;
- add synthetic defect note;
- add synthetic root-cause note;
- add synthetic corrective-action note;
- add synthetic training note;
- add synthetic playbook note;
- add synthetic experiment note.

## Forbidden runtime actions

- API calls;
- defect creation;
- root-cause assignment;
- improvement action creation;
- training assignment;
- playbook publishing;
- excellence workflow routing;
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
- medical necessity decisions;
- infection-control overrides;
- AI behavior.

## Stop condition

M29 is complete as a synthetic full module and is ready for user review.

Do not proceed to M30, M31, or any other module until the user approves or says "Continue with the plan."
