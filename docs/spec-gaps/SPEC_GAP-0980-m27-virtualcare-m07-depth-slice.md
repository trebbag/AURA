# SPEC_GAP-0980: M27 VirtualCare M07-Depth Product Slice

## Title
M27 VirtualCare synthetic synthetic full-module product slice.

## Area / Module
M27 VirtualCare.

## Source Artifact(s)
- `AGENTS.md`
- Frontend screen catalog and route map
- `apps/web/src/remaining-module-m07-depth-slices.mjs`

## Missing Or Conflicting Detail
The specs do not authorize telehealth sessions, device reads, RPM enrollment, escalation routing, patient instructions, messages, or persistence.

## Safe Implementation Fallback
Implement hybrid care, telehealth queue, RPM/RTM signal, escalation, and onboarding surfaces as synthetic review-only UI.

## Recommended Decision
Option 1: synthetic product UI only.

## Status
Resolved with Option 1.
