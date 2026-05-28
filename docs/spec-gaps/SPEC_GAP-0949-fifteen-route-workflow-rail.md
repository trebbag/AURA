# SPEC_GAP-0949 - Fifteen-Route Workflow Rail

## Status
Resolved with Option 1.

## Area / Module
M07, M16, and M17 browser-visible workflow shell.

## Source Artifacts
- `apps/web/app/m07-operational-slice-client.js`
- `apps/web/app/m16-rooming-workbench-client.js`
- `apps/web/app/m17-np-cockpit-client.js`
- `apps/web/app/synthetic-handoff-bridge-client.js`

## Safe Implementation Fallback
Add a shared workflow rail that lists the fifteen existing routes and the three founder milestones.

## Recommended Decision Options
1. Option 1: Render a shared workflow rail as synthetic review context.
2. Option 2: Add new workflow routes, task routing, or executable transitions. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
The rail is a design and review aid only. It does not register routes, persist selections, enforce permissions, perform workflow routing, or activate any clinical, billing, audit, AI, or integration behavior.
