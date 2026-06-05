# SPEC_GAP-1252: AI Governance Evidence Decision

Status: Resolved

## Area

Production readiness queue item 160.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_AI_Agent_Registry_v6_1.json`

## Gap

AI governance evidence requires model cards, risk tiers, incident process, monitoring, human override evidence, audit policy, and regulatory boundary signoff. Current source artifacts do not authorize evidence publication or governance runtime.

## Decision

Option 1 is selected: AI governance evidence decision metadata only.

The work may define prerequisites and future gates, but it must not publish model cards, evaluate models, open incidents, or create governance records.

## Safe Fallback

Keep AI governance evidence as blocked governance readiness metadata.

## Blocked Runtime Behavior

No model-card publication, risk-tier assignment runtime, incident opening, monitoring runtime, human override record persistence, model call, database write, audit write, event emission, workflow routing, AI output, clinical/billing action, or production behavior is authorized.
