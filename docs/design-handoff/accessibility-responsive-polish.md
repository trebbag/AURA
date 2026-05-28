# Accessibility And Responsive Polish Checkpoint

Updated: 2026-05-28

## Purpose

This checkpoint records the first accessibility and responsive polish pass after completion of the 36-module synthetic product UI queue and design-system consolidation.

It is a frontend quality checkpoint only. It does not authorize runtime behavior.

No runtime behavior is enabled by this checkpoint.

## Scope

This pass focuses on shared product UI shell behavior that benefits all synthetic full-module screens:

- keyboard skip navigation;
- stable main landmark target;
- visible focus treatment;
- mobile route-tab overflow behavior;
- mobile product hero sizing;
- stronger text wrapping in product headings;
- max-width constraints for chips, buttons, selects, and cards;
- retained secondary developer traceability.

## Product UI Accessibility Expectations

Every full-module synthetic product route should preserve:

- `header` landmark through `AuraProductShell`;
- `nav` landmark for route/module context;
- `main` landmark with `id="aura-product-main"`;
- page title connected with `aria-labelledby`;
- skip link to main content;
- focus-visible outline for keyboard users;
- source traceability after product content;
- disabled high-risk actions as disabled controls, not hidden active affordances.

## Responsive Expectations

The shared product UI should preserve:

- dense desktop workbench layouts;
- tablet two-column fallback where useful;
- mobile single-column layouts for cards, grids, drawers, and state panels;
- horizontally scrollable route navigation on narrow screens;
- stable product heading size across viewport ranges rather than continuous viewport-scaled type;
- no horizontal page overflow from chips, filters, cards, or route tabs.

## Representative Review Routes

Use these routes for spot-checking accessibility and responsive behavior:

- `/app/m07/pre-visit-command-center`
- `/app/m08/front-desk-cockpit`
- `/app/m16/ma-rooming-cockpit`
- `/app/m17/np-decision-cockpit`
- `/app/m04/work-queue-board`
- `/app/m03/visit-readiness-graph-canvas`
- `/app/m11/revenue-readiness-board`
- `/app/m13/qualityguard-registry`
- `/app/m19/flow-command-center`
- `/app/m23/copilot-panel`
- `/app/m34/developer-portal-home`
- `/app/m35/security-operations-center`

## Runtime Boundary

This checkpoint does not enable:

- API calls;
- event emission or consumption;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- payer calls;
- live RTLS;
- patient messaging;
- AI execution;
- clinical order creation;
- diagnosis finalization;
- coding finalization;
- charge finalization;
- claim submission;
- medical necessity decisions;
- infection-control room release;
- care-program activation;
- billing-readiness runtime behavior;
- production behavior.
