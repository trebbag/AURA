# Expanded End-to-End Narrative of the Unified AURA App

## 1. Demand enters AURA
A new lead, existing patient call, portal message, referral, online booking attempt, or campaign response enters the Patient Concierge/InBox layer. The system identifies the patient or opens identity resolution, classifies intent, detects urgency, and creates a safe next action.

## 2. Scheduling and access choose the right slot
The scheduling layer uses Flow's IncomingSchedule and appointment concepts, then augments them with PrimeCareOS slot value, no-show risk, continuity, patient preference, provider scope, payer requirements, and room/staff capacity.

## 3. Pre-visit readiness starts immediately
Once the patient is scheduled, AURA creates a Visit Readiness record. The readiness score decomposes into clinical prep, financial clearance, operational readiness, patient readiness, revenue readiness, and experience readiness. Missing items become tasks.

## 4. The day-before scrub and huddle prepare the clinic
M07 PreVisit and M19 Command Center generate a huddle board. Staff see tomorrow's unresolved blockers, patients likely to no-show, referral/auth gaps, records missing, high-value care opportunities, and revenue at risk.

## 5. The clinic day begins in the Today Command Center
Flow's existing overview/pipeline becomes the AURA command center. The user still sees real Flow stages, rooms, tasks, and alerts, but each item is enriched with readiness, financial, care-gap, and agent-suggested next action context.

## 6. Check-in clears identity, forms, payer, and patient expectations
The Flow CheckInView keeps its core intake mechanics. AURA adds identity confidence, eligibility detail, forms/consent checklist, estimate explanation, service recovery, no-show rescue, and Patient360 drawer.

## 7. Lobby and room flow remain Flow-first
Flow's stage timers, room pre-check, safety assist, and MA board remain the live day-of flow. AURA adds guardrails, room readiness scoring, room/supply/infection/RTLS overlays, and bottleneck recommendations.

## 8. MA rooming becomes a top-of-license cockpit
The MA uses the Flow MA board and encounter detail, now enriched with vitals protocol, repeat BP, med rec, screenings, vaccine/specimen readiness, care-gap chips, and handoff completion.

## 9. The NP receives a prepared brief
The Clinician Board and Encounter Detail show a source-linked SBAR, patient agenda, MA-completed tasks, unresolved blockers, care gaps, patient experience notes, and documentation integrity reminders. The NP remains the clinical decision-maker.

## 10. Checkout closes the operational, financial, and care loop
Flow checkout templates remain in use, but AURA adds closure-loop tracking for follow-up, labs, imaging, referrals, care-management consent, patient instructions, payments, surveys, and unresolved post-visit tasks.

## 11. Revenue readiness prevents downstream leakage
Flow RevenueCase becomes the runtime base. AURA/PrimeCareOS add claim readiness score, payer-specific blockers, denial risk, underpayment detection, payer burden, and human-reviewed appeal draft workflows.

## 12. Post-visit analytics improve the next day
Events from access, scheduling, readiness, rooming, checkout, tasks, revenue, and agents feed analytics. Managers see root causes, revenue leakage, staff burden, patient friction, quality gaps, and experiments.

## 13. AURA learns without silently taking over
Agents generate drafts, recommendations, scores, and tasks. High-risk actions require human review. The Agent Console captures confidence, source data, user decisions, override reasons, and outcomes.
