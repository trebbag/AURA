# Current Active Build

Status: Review

## Active phase

Phase 1 - Product UI Recovery

## Current default build unit

One full module per review cycle.

## Current module

M05 - AURA Panel

## Current objective

Build a high-fidelity synthetic product UI for the full M05 Panel Intelligence and Proactive Outreach module.

## Required M05 routes

- /app/m05/panel-risk-registry
- /app/m05/outreach-campaign-builder
- /app/m05/recall-gap-board
- /app/m05/no-show-risk-segmenter
- /app/m05/value-based-opportunity-explorer

## Required M05 product experience

The user must see:
- synthetic Panel review cards;
- green/yellow/red/black panel-readiness status;
- review lanes for panel-risk review, outreach review, recall-gap review, no-show review, opportunity review, panel-ready, and human-review-needed states;
- owner assignments;
- due windows;
- panel risk display labels;
- outreach candidate review labels;
- recall gap review labels;
- no-show risk display labels;
- value-based opportunity labels;
- scheduling status labels;
- consent boundary labels;
- disabled risk scoring, outreach candidate creation, campaign launch, recall closure, no-show segmentation, patient scheduling, patient messaging, payer, event, audit, workflow, database, writeback, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter Panel items;
- sort Panel items;
- select synthetic panel-review item;
- open Panel drawer;
- mark synthetic panel evidence reviewed;
- assign synthetic owner label;
- move synthetic Panel lane;
- add synthetic outreach note;
- add synthetic recall note;
- add synthetic no-show note;
- add synthetic opportunity note;
- add synthetic scheduling note.

## Forbidden runtime actions

- API calls;
- panel risk scoring;
- outreach candidate creation;
- campaign launch;
- recall gap closure;
- no-show risk segmentation;
- patient scheduling;
- patient messaging;
- payer calls;
- event emission;
- event consumption;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- AI execution;
- clinical/billing/coding/claim/order finalization;
- medical necessity decisions.

## Stop condition

M05 is complete as a synthetic full module and is ready for user review.

Do not proceed to M06 until the user approves or says "Continue with the plan."
