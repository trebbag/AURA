# SPEC_GAP-1150: Import-Only Dead-Letter and Replay Preview

Status: Resolved

## Area

Import-only dead-letter/replay preview helpers.

## Source artifacts

- `docs/spec-gaps/SPEC_GAP-1149-event-dead-letter-replay-decision-packet.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m25_dead_letter_event`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m34_event_replay_job`
- `packages/events/src/index.mjs`

## Gap

The next safe step after a decision packet is a preview helper over synthetic event state. Executable replay and dead-letter storage remain unauthorized.

## Decision

Option 1 is selected: add import-only PHI-safe preview helpers that can summarize synthetic event records and proposed dead-letter/replay labels without creating records, replaying events, routing workflows, or persisting state.

Blocked:

- dead-letter record creation;
- replay job creation;
- replay execution;
- event emission or consumption;
- workflow advancement;
- durable persistence;
- audit persistence;
- product behavior.

## Safe fallback

Preview helpers return only source-backed event labels, schema labels, reason labels, review requirements, disabled flags, and redacted unknown inputs.

