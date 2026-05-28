# Current Active Build

Status: Review

## Active phase

Phase 5 - Admin, platform, and enterprise UI

## Current default build unit

One full module per review cycle.

## Current module

M31 - AURA Specialty Pack

## Current objective

Build a high-fidelity synthetic product UI for the full M31 Specialty Pack module.

## Required M31 routes

- /app/m31/specialty-pack-catalog
- /app/m31/specialty-workflow-composer
- /app/m31/specialty-ui-pack-previewer
- /app/m31/specialty-metric-and-rcm-mapper
- /app/m31/specialty-deployment-simulator

## Required M31 product experience

The user must see:
- synthetic Specialty Pack package cards;
- green/yellow/red/black Specialty-readiness status;
- review lanes for specialty catalog review, workflow composer review, UI pack review, metric and RCM review, deployment simulation review, specialty-ready, and human-review-needed states;
- owner assignments;
- due windows;
- specialty pack labels;
- workflow labels;
- UI pack labels;
- metric labels;
- RCM mapping labels;
- rule-bundle labels;
- fixture labels;
- configuration labels;
- deployment labels;
- version labels;
- SME review labels;
- route-specific product workbenches for Specialty Pack catalog, Specialty Workflow Composer, Specialty UI Pack Previewer, Specialty Metric and RCM Mapper, and Specialty Deployment Simulator;
- disabled specialty pack install, specialty pack enablement, specialty workflow creation, fixture execution, rule bundle activation, deployment, API, audit, event, database, workflow, writeback, external-integration, patient-message, clinical, billing, infection-control, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter Specialty Pack review items;
- sort Specialty Pack review items;
- select synthetic Specialty Pack review item;
- open Specialty drawer;
- mark synthetic Specialty evidence reviewed;
- assign synthetic owner label;
- move synthetic Specialty lane;
- add synthetic pack note;
- add synthetic workflow note;
- add synthetic UI pack note;
- add synthetic metric note;
- add synthetic RCM note;
- add synthetic deployment note.

## Forbidden runtime actions

- API calls;
- specialty pack installation;
- specialty pack enablement;
- specialty workflow creation;
- specialty fixture execution;
- rule bundle activation;
- specialty pack deployment;
- payer calls;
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
- model gateway calls;
- external integration calls;
- patient messaging;
- clinical/billing/coding/claim/order finalization;
- medical necessity decisions;
- infection-control overrides;
- AI behavior.

## Stop condition

M31 is complete as a synthetic full module and is ready for user review.

Do not proceed to M32, M34, or any other module until the user approves or says "Continue with the plan."
