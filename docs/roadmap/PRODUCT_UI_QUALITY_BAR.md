# Product UI Quality Bar

Status: Active

## AURA ClinicOS must feel like a clinic operating system

Every main screen should answer:
- What is happening today?
- Which patients need action?
- Who owns the work?
- What is blocking readiness?
- What needs NP decision?
- What is financially, quality, infection, flow, or patient-experience risky?
- What is the next safest action?

## It must not feel like a spec viewer

The main screen must not be dominated by:
- source artifacts;
- generated contract metadata;
- disabled runtime warnings;
- static route information;
- JSON-like dumps;
- implementation disclaimers.

## It must show operational objects

Use rich synthetic representations:
- patient cards;
- visit cards;
- task cards;
- readiness badges;
- quality gap chips;
- payer/auth flags;
- medication risk indicators;
- huddle issue cards;
- handoff sections;
- room/flow status chips;
- care-management opportunity tags.

## It must be useful before backend runtime exists

Synthetic local state is allowed to demonstrate the intended workflows.

## It must preserve safety

No real runtime side effects.
No PHI.
No external calls.
No writeback.
No AI execution.
