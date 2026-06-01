# AURA Synthetic Product UI Design System Consolidation

Updated: 2026-05-28

## Purpose

This file defines the first design-system consolidation checkpoint after completion of the 36-module synthetic product UI queue.

It is a frontend and design review artifact. It does not authorize runtime behavior.

## Current State

AURA ClinicOS now has a complete synthetic product UI surface for:

- 36 modules;
- 180 source-backed routes;
- one product-first synthetic UI module per source-backed module;
- module-specific local synthetic state and smoke tests;
- secondary source trace drawers or review panels;
- disabled runtime action rails;
- no live runtime side effects.

## Consolidation Goal

The next design-system pass should make the completed synthetic UI feel like one coherent product, not 36 independently built slices.

This checkpoint does not restyle the whole app. It records the design-system primitives, page anatomy, marker conventions, and review priorities that should guide the next visual and accessibility pass.

## Canonical Product Page Anatomy

Every full-module product screen should converge toward this anatomy:

1. AURA product shell with module identity, site/context labels, and synthetic-mode status.
2. Route navigation for the five source-backed module routes.
3. Product first viewport with the screen's operational job.
4. Summary metrics or readiness/risk distribution.
5. Synthetic work object cards or table rows.
6. Selected-object drawer or side panel.
7. Route-specific workbench section.
8. State coverage panel for loading, empty, degraded, permission, error, and human-review states.
9. Disabled action rail for high-risk or runtime behavior.
10. Local synthetic action log where the module has local state transitions.
11. Developer/source trace drawer, footer, or hidden review text after product content.

## Canonical Primitive Components

The current implemented primitive layer is:

- `AuraProductShell`
- `ModuleRouteNav`
- `DevTraceDrawer`
- `StatusChip`
- `ReadinessBadge`
- `PatientVisitCard`
- `TaskDrawer`
- `ReadinessBreakdown`
- `HuddleIssueCard`
- `HandoffPreview`

Figma should treat these as implementation anchors, not final visual design. The design-system pass should add variants and visual rules for:

- compact versus full-page shell;
- route tabs versus workflow rail;
- selected card versus unselected card;
- green, yellow, red, and black readiness labels;
- neutral, warning, blocked, and human-review status chips;
- disabled high-risk action buttons;
- synthetic local action log;
- developer trace drawer;
- mobile stacked card/detail pattern.

## Marker Conventions

The preferred synthetic full-module markers are:

- `data-synthetic-full-module-ui="true"`
- `data-product-depth-level="synthetic_full_module"`
- `data-static-shell-primary="false"`
- `data-product-behavior-implemented="false"`
- `data-module-id`
- `data-screen-id`

M07 keeps historical product-recovery markers from the first vertical slice:

- `data-m07-product-module-ui="true"`
- `data-product-ui-recovery="true"`
- `data-m07-task-state-persistence="none_react_memory_only"`

These M07 markers are intentionally preserved for backwards-compatible smoke coverage. Future consolidation can add the preferred markers to M07, but should not remove the historical markers without updating the M07 recovery tests.

## Product UI Quality Checks

A screen is design-system conformant when:

- product work appears before source traceability;
- source traceability is still available;
- the screen has an explicit operational job;
- it uses PHI-safe synthetic labels only;
- local interaction is clearly local and synthetic;
- disabled runtime actions are visible and non-executable;
- product behavior remains disabled unless a future runtime phase authorizes it;
- no page relies on static shell copy as the primary user experience.

## Runtime Boundary

This consolidation checkpoint does not enable:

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

## Next Review Options

After this checkpoint, safe non-runtime next steps are:

- apply the preferred marker conventions to any older first-slice modules that still use historical markers;
- run a responsive and accessibility polish pass across representative routes;
- create a visual screenshot matrix for one route per module;
- build a Figma component inventory from the primitive layer;
- plan a narrow runtime decision packet with explicit authorization before implementation.
