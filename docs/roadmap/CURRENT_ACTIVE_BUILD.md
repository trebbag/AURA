# Current Active Build

Status: Review

## Active phase

Phase 1 - Product UI Recovery

## Current default build unit

One full module per review cycle.

## Current module

M10 - AURA Medication Sentinel

## Current objective

Build a high-fidelity synthetic product UI for the full M10 Medication Sentinel and Pharmacy Intelligence module.

## Required M10 routes

- /app/m10/medication-review-workbench
- /app/m10/fill-history-timeline
- /app/m10/formulary-barrier-queue
- /app/m10/pdmp-workflow-tracker
- /app/m10/refill-synchronization-panel

## Required M10 product experience

The user must see:
- synthetic Medication Sentinel review cards;
- green/yellow/red/black medication-readiness status;
- review lanes for medication review, fill-history review, formulary-barrier review, refill review, source-ready, and human-review-needed states;
- owner assignments;
- due windows;
- medication source labels;
- fill history labels;
- adherence signal labels;
- formulary barrier labels;
- PDMP workflow boundary labels;
- refill synchronization labels;
- pharmacy task labels;
- disabled medication reconciliation, discrepancy creation, adherence-risk detection, formulary check, PDMP query, refill synchronization, pharmacy call, pharmacy message, order, event, audit, workflow, database, writeback, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter Medication Sentinel items;
- sort Medication Sentinel items;
- select synthetic medication-review item;
- open Medication Sentinel drawer;
- mark synthetic medication evidence reviewed;
- assign synthetic owner label;
- move synthetic Medication Sentinel lane;
- add synthetic source note;
- add synthetic fill note;
- add synthetic adherence note;
- add synthetic formulary note;
- add synthetic PDMP note;
- add synthetic refill note;
- add synthetic pharmacy note.

## Forbidden runtime actions

- API calls;
- medication reconciliation;
- medication discrepancy creation;
- adherence-risk detection;
- formulary barrier checks;
- PDMP queries;
- refill synchronization;
- pharmacy calls;
- pharmacy messages;
- order placement;
- event emission;
- event consumption;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- AI execution;
- clinical/billing/coding/claim/order finalization.

## Stop condition

M10 is complete as a synthetic full module and is ready for user review.

Do not proceed to M05 until the user approves or says "Continue with the plan."
