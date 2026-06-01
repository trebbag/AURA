# AURA ClinicOS Figma Design Brief

## Goal

Create a commercial-grade, healthcare-grade, modern SaaS interface for AURA ClinicOS.

The design must feel like a world-class outpatient clinic operating system, not a route catalog or developer scaffold.

## Product personality

- calm
- premium
- clinically trustworthy
- operationally powerful
- low cognitive load
- high-density but readable
- decisive
- human-centered
- staff-assisting, not staff-punishing
- patient-dignity preserving
- revenue-integrity first, not coercive

## Primary product surfaces

- AURA App Shell
- Executive Command Center
- PreVisit Command Center
- Day-Before Scrub Board
- Huddle Board
- Readiness Lock Console
- NP Handoff Builder
- FrontDesk Cockpit
- Rooming Cockpit
- NP Decision Cockpit
- Work Queue Board
- Revenue Readiness Board
- Auth Workbench
- QualityGuard Workbench
- CareOps Workbench
- InfectionShield Room Board
- Flow Command Center
- Patient Concierge
- Copilot Sidecar
- AI Governance Console
- Rules Studio
- Admin Studio

## Design challenge

The app must show complex clinic operations without overwhelming staff.

Every screen should answer:
- What is happening?
- Which patients need action?
- Who owns the work?
- What is blocking readiness?
- What needs NP decision?
- What is financially, quality, infection, flow, or patient-experience risky?
- What is the next safest action?

## Safety design requirement

The UI must distinguish:
- synthetic/local/demo state
- staff-prepared content
- AI draft content
- staff-verified content
- NP-authored content
- human-review-required actions
- disabled real runtime actions
- future integration surfaces

## Figma deliverables needed

- design tokens
- app shell
- left navigation
- top context bar
- product dashboard cards
- patient/visit cards
- responsive desktop/tablet/mobile frames using `FIGMA_RESPONSIVE_ROUTE_MATRIX.csv`
- responsive component notes from `FIGMA_RESPONSIVE_REVIEW_NOTES.md`
- readiness badges
- task drawer
- evidence drawer
- detail drawer
- huddle issue cards
- handoff preview
- work queues
- kanban boards
- data tables
- charts
- side panels
- modals
- disabled-runtime controls
- AI/copilot sidecar
- patient-facing web flows
- empty/loading/error/permission states
- responsive layouts
- accessibility annotations

## Runtime boundary

This brief does not authorize runtime behavior. Figma should design the states and controls, but backend behavior, permissions, audit persistence, integration contracts, AI execution, clinical decisions, billing behavior, patient messaging, and writeback remain engineering/governance decisions.
