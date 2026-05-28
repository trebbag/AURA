# AURA ClinicOS Review Gate

Status: Active

## Purpose

This file defines when Codex must stop for user review.

## Default review cadence

One full module per review cycle.

Codex must stop when the module status becomes `Review` in BUILD_QUEUE.md.

## Product UI definition of done

A module is not review-ready unless:

- it feels like product UI, not a source-trace shell;
- all major screens for the module exist;
- synthetic data is realistic and non-PHI;
- local synthetic interactions work;
- source traceability exists but is secondary;
- no runtime side effects occur;
- tests pass;
- build ledger is updated.

## Static shell failure rule

If the main UI still primarily displays:
- static source-trace shell;
- productBehaviorImplemented = false;
- route metadata;
- disabled runtime disclaimer;
- generated contract dump;

then the module is not done.

## User approval phrases

If the user says:
- “Continue”
- “Continue with the plan”
- “Looks good, keep going”
- “Proceed”
- “Next module”

Codex should:
1. mark the current module `Done`;
2. mark the next queued module `Next`;
3. build the next full module;
4. stop at `Review`.

## User revision phrases

If the user says:
- “This does not feel right”
- “Revise”
- “Not good”
- “Fix the UI”
- “This is still a shell”

Codex should:
1. keep the current module in `Review`;
2. fix that module only;
3. not move to the next module.
