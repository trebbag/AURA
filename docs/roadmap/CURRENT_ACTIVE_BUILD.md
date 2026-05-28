# Current Active Build

Status: Review

## Active phase

Phase 1 - Product UI Recovery

## Current default build unit

One full module per review cycle.

## Current module

M06 - AURA Access

## Current objective

Build a high-fidelity synthetic product UI for the full M06 Scheduling, Access, Visit-Type Optimization, and Capacity Design module.

## Required M06 routes

- /app/m06/smart-schedule-board
- /app/m06/capacity-simulator
- /app/m06/visit-type-classifier
- /app/m06/slot-template-studio
- /app/m06/provider-ma-continuity-map

## Required M06 product experience

The user must see:
- synthetic Access review cards;
- green/yellow/red/black access-readiness status;
- review lanes for schedule review, capacity review, classification review, template review, continuity review, access-ready, and human-review-needed states;
- owner assignments;
- due windows;
- appointment request labels;
- schedule board labels;
- capacity pressure labels;
- visit type decision labels;
- slot template labels;
- provider/MA continuity labels;
- schedule risk labels;
- disabled visit-type classification, capacity simulation, schedule-risk scoring, slot reservation, appointment booking, template publishing, patient messaging, scheduling-system, event, audit, workflow, database, writeback, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter Access items;
- sort Access items;
- select synthetic access-review item;
- open Access drawer;
- mark synthetic access evidence reviewed;
- assign synthetic owner label;
- move synthetic Access lane;
- add synthetic schedule note;
- add synthetic capacity note;
- add synthetic classification note;
- add synthetic template note;
- add synthetic continuity note.

## Forbidden runtime actions

- API calls;
- visit type classification;
- capacity simulation;
- schedule risk scoring;
- slot reservation;
- appointment booking;
- slot template publishing;
- patient messaging;
- scheduling system calls;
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

M06 is complete as a synthetic full module and is ready for user review.

Do not proceed to M22, M23, or any other module until the user approves or says "Continue with the plan."
