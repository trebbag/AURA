# Current Active Build

Status: Review

## Active phase

Phase 2 - Revenue, quality, and care-management UI

## Current default build unit

One full module per review cycle.

## Current module

M22 - AURA Intelligence

## Current objective

Build a high-fidelity synthetic product UI for the full M22 Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence module.

## Required M22 routes

- /app/m22/executive-intelligence-dashboard
- /app/m22/quality-revenue-outcomes-cockpit
- /app/m22/equity-stratification-explorer
- /app/m22/forecasting-studio
- /app/m22/metric-drilldown-workbench

## Required M22 product experience

The user must see:
- synthetic Intelligence review cards;
- green/yellow/red/black intelligence-readiness status;
- review lanes for executive review, metric review, equity review, forecasting review, drilldown review, intelligence-ready, and human-review-needed states;
- owner assignments;
- due windows;
- metric snapshot labels;
- quality, revenue, and outcomes trend labels;
- equity stratification labels;
- forecast scenario labels;
- metric drilldown labels;
- route-specific product workbenches for executive dashboard, quality/revenue/outcomes cockpit, equity explorer, forecasting studio, and metric drilldown;
- disabled analytics computation, metric refresh, insight generation, forecasting, dashboard export, improvement workflow, warehouse, predictive model, event, audit, database, workflow, writeback, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter Intelligence items;
- sort Intelligence items;
- select synthetic Intelligence review item;
- open Intelligence drawer;
- mark synthetic Intelligence evidence reviewed;
- assign synthetic owner label;
- move synthetic Intelligence lane;
- add synthetic metric note;
- add synthetic quality note;
- add synthetic equity note;
- add synthetic forecast note;
- add synthetic drilldown note.

## Forbidden runtime actions

- API calls;
- analytics computation;
- metric refresh;
- insight generation;
- forecasting;
- dashboard export;
- improvement workflow launch;
- analytics warehouse calls;
- metric snapshot publication;
- predictive model runs;
- event emission;
- event consumption;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- payer calls;
- patient messaging;
- AI execution;
- clinical/billing/coding/claim/order finalization;
- medical necessity decisions.

## Stop condition

M22 is complete as a synthetic full module and is ready for user review.

Do not proceed to M23, M24, or any other module until the user approves or says "Continue with the plan."
