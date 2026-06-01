# Figma Frontend Gap List

Status: Active review list

## Missing modules

- None currently identified in the source-backed module queue. M00-M35 are present in BUILD_QUEUE.md and MODULE_COMPLETION_MATRIX.md.

## Modules marked Done but requiring visual review evidence

- All modules are marked Done based on source-backed product clients, synthetic stores/fixtures, smoke tests, disabled-runtime markers, and ledger evidence. Founder/design visual review is still recommended before treating the Figma baseline as accepted.

## Screens still too scaffold-like

- Review all 180 routes visually after Figma token and layout work. The current evidence proves product-first markers and smoke coverage, not final brand quality.

## Components that need extraction/reuse

- DisabledActionRail
- EvidenceDrawer
- DetailDrawer
- RevenueRiskCard
- QualityGapCard
- CareProgramOpportunityCard
- InfectionRoomCard
- CopilotSidecar
- PatientMessagePreviewPanel
- OverrideRequestPanel
- DataGrid
- TrendChart
- ControlLimitChart

## Inconsistent labels

- Historical files and SPEC_GAP file names may still include legacy module-depth filenames. Product-facing markers should use `data-synthetic-full-module-ui` and `synthetic_full_module`.

## Missing state variants

- Patient-facing form states need deeper mobile, error, permission, and stale-source treatment before patient runtime work.
- Integration stale/conflict states need Figma examples before integration runtime.
- AI blocked/tool approval states need Figma annotations before AI runtime.

## Missing mobile/responsive states

- Full route screenshot matrix across desktop, tablet, and mobile remains recommended.

## Missing accessibility annotations

- Figma components need focus order, landmark, aria label, non-color status, reduced motion, and keyboard behavior annotations.

## Missing visual hierarchy guidance

- High-density operations pages need Figma guidance for compact tables, cards, side panels, and executive rollups.

## Missing role-based navigation states

- Role-specific nav visibility and denied-action treatment need design before RBAC runtime.
