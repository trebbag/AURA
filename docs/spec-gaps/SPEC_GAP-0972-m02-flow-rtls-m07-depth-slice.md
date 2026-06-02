# SPEC_GAP-0972: M02 Flow RTLS M07-Depth Product Slice

## Title
M02 Flow RTLS synthetic synthetic full-module product slice.

## Area / Module
M02 Flow RTLS.

## Source Artifact(s)
- `AGENTS.md`
- Frontend screen catalog and route map
- Event catalog metadata
- `apps/web/src/remaining-module-m07-depth-slices.mjs`

## Missing Or Conflicting Detail
The specs do not authorize live RTLS ingestion, IoT/edge calls, staff tracking, room assignment, location updates, events, or workflow routing.

## Safe Implementation Fallback
Implement simulated clinic map, anchor health, confidence timeline, asset proximity, and simulation review as synthetic visibility only.

## Recommended Decision
Option 1: synthetic product UI only.

## Status
Resolved with Option 1.
