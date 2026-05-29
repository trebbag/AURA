# Current Active Build

Status: Review

## Active phase

Phase 5 - Admin, platform, and enterprise UI

## Current default build unit

One full module per review cycle.

## Current module

M30 - AURA Primary Care Service Playbook

## Current objective

Build a high-fidelity synthetic product UI for the full M30 Primary Care Service Playbook module.

## Required M30 routes

- /app/m30/primary-care-service-playbook-home
- /app/m30/awv-ippe-playbook-builder
- /app/m30/tcm-playbook-command-view
- /app/m30/chronic-disease-follow-up-playbook
- /app/m30/procedure-vaccine-lab-service-guardrail-board

## Required M30 product experience

The user must see:
- synthetic Service Playbook package cards;
- green/yellow/red/black Playbook-readiness status;
- review lanes for service playbook review, AWV/IPPE review, TCM review, chronic follow-up review, service guardrail review, playbook-ready, and human-review-needed states;
- owner assignments;
- due windows;
- service-line labels;
- visit-type labels;
- checklist labels;
- service-state labels;
- opportunity labels;
- guardrail labels;
- billing-readiness labels;
- clinical-readiness labels;
- payer-rule labels;
- version labels;
- human-review labels;
- route-specific product workbenches for Primary Care Service Playbook home, AWV/IPPE playbook builder, TCM playbook command view, chronic disease follow-up playbook, and procedure/vaccine/lab service guardrail board;
- disabled playbook execution, service readiness marking, service-state transition, checklist completion, billing-readiness calculation, service opportunity creation, API, audit, event, database, workflow, writeback, external-integration, patient-message, clinical, billing, infection-control, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter Service Playbook review items;
- sort Service Playbook review items;
- select synthetic Service Playbook review item;
- open Playbook drawer;
- mark synthetic Playbook evidence reviewed;
- assign synthetic owner label;
- move synthetic Playbook lane;
- add synthetic service-line note;
- add synthetic checklist note;
- add synthetic guardrail note;
- add synthetic billing-readiness note;
- add synthetic clinical-readiness note;
- add synthetic version note.

## Forbidden runtime actions

- API calls;
- playbook execution;
- service readiness marking;
- service-state transition;
- checklist completion;
- billing-readiness calculation;
- service opportunity creation;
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

M30 is complete as a synthetic full module and is ready for user review.

Do not proceed to M31, M32, or any other module until the user approves or says "Continue with the plan."
