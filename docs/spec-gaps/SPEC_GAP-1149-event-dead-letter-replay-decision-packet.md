# SPEC_GAP-1149: Event Dead-Letter and Replay Decision Packet

Status: Resolved

## Area

Event dead-letter and replay boundary.

## Source artifacts

- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m25_dead_letter_event`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m34_event_replay_job`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/events/src/index.mjs`

## Gap

Dead-letter and replay are safety-sensitive. The source artifacts do not yet define executable replay, operator authorization, replay scope, payload redaction, audit persistence, or workflow advancement rules.

## Decision

Option 1 is selected: add a metadata-only decision packet. Dead-letter and replay may be previewed as labels only. Creation of dead-letter records and replay jobs remains blocked.

Blocked:

- dead-letter persistence;
- replay execution;
- replay job creation;
- event bus behavior;
- workflow advancement;
- audit persistence;
- integration calls;
- patient messaging;
- writeback;
- AI, clinical, billing, infection-control, or production behavior.

## Safe fallback

Require human review, PHI-safe labels, and future SPEC_GAP decisions before any executable dead-letter or replay behavior.

