# Current Active Build

Status: Review

## Active phase

Phase 4 - Patient, virtual care, and AI UI

## Current default build unit

One full module per review cycle.

## Current module

M27 - AURA Hybrid Care

## Current objective

Build a high-fidelity synthetic product UI for the full M27 VirtualCare, Telehealth, RPM/RTM, Remote Escalation, and Device Onboarding module.

## Required M27 routes

- /app/m27/hybrid-care-board
- /app/m27/telehealth-queue
- /app/m27/rpm-rtm-signal-monitor
- /app/m27/remote-escalation-panel
- /app/m27/device-onboarding-workflow

## Required M27 product experience

The user must see:
- synthetic VirtualCare review cards;
- green/yellow/red/black remote-care readiness status;
- review lanes for hybrid care review, telehealth queue review, RPM/RTM signal review, device onboarding review, ready-for-virtual-review, and human review-needed states;
- owner assignments;
- due windows;
- hybrid modality labels;
- telehealth precheck labels;
- virtual rooming labels;
- remote signal labels;
- remote escalation labels;
- device onboarding labels;
- patient instruction boundary labels;
- source/evidence status labels;
- disabled telehealth launch, virtual rooming completion, remote reading ingestion, device assignment, patient message, remote escalation routing, video session, device platform, modality-change, event, audit, workflow, database, writeback, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter VirtualCare items;
- sort VirtualCare items;
- select synthetic remote-care item;
- open VirtualCare drawer;
- mark synthetic VirtualCare evidence reviewed;
- assign synthetic owner label;
- move synthetic VirtualCare lane;
- add synthetic telehealth note;
- add synthetic virtual-rooming note;
- add synthetic remote-signal note;
- add synthetic escalation note;
- add synthetic device note;
- add synthetic instruction note;
- mark synthetic section reviewed.

## Forbidden runtime actions

- API calls;
- telehealth launch;
- virtual rooming completion;
- remote reading ingestion;
- device assignment;
- patient message sending;
- remote escalation routing;
- video session start;
- device platform calls;
- visit modality changes;
- care-program activation;
- event emission;
- event consumption;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- AI execution;
- clinical/billing/coding/claim/order finalization.

## Stop condition

M27 is complete as a synthetic full module and is ready for user review.

Do not proceed to M23 until the user approves or says "Continue with the plan."
