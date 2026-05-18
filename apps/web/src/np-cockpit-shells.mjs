import { createStaticModuleShellContract } from './static-module-shells.mjs';

const npCockpitContract = createStaticModuleShellContract({
  moduleId: 'M17',
  moduleLabel: 'NP Cockpit',
  sourceStatus: 'source-specified-static-np-cockpit-shell',
  screenIds: Object.freeze(['M17-S01', 'M17-S02', 'M17-S03', 'M17-S04', 'M17-S05']),
  tableNamePattern: /^aura\.m17_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    'NP decision support, clinical agenda action, decision-prompt acknowledgement, encounter support completion, supervision review, medical-director review, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.',
  disabledSafetyFlags: Object.freeze([
    'performsNpDecisionSupport',
    'acknowledgesDecisionPrompts',
    'completesEncounterSupport',
    'routesSupervisionReviews',
    'completesChartReviews',
    'performsMedicalDirectorReview'
  ]),
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M17',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M17',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M17',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M17',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M17',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M17',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M17',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M17',
    'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M17',
    'docs/generated/build-ledger.md#Spree-87-106'
  ]),
  guardrails: Object.freeze([
    'Do not diagnose, decide clinical plans, finalize orders, acknowledge prompts, complete encounter support, route supervision review, complete chart review, or perform medical director review from this shell.',
    'Do not update NP decision views, encounter support prompts, supervision policies, chart review cases, decision traces, audit records, events, workflow state, patient messages, or writeback targets from this shell.',
    'Do not call M17 OpenAPI endpoints, EHR/PM systems, identity systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.',
    'Do not implement RBAC enforcement, ABAC decisions, clinical decisioning, supervision decisions, audit behavior, workflow routing, or product behavior in this static shell.',
    'Future NP Cockpit runtime work must define source-backed clinical safety rules, human review, supervision policy, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.'
  ]),
  dataRequirements: Object.freeze([
    'NP Cockpit shell metadata is limited to source-backed M17 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.',
    'Future clinical agenda, decision-required, handoff, supervision, chart-review, and decision-trace data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.',
    'This shell does not call APIs, provide clinical decision support, acknowledge prompts, complete reviews, persist audit records, emit events, route workflows, or write back.'
  ])
});

export const npCockpitShellSafety = npCockpitContract.safety;
export const npCockpitStaticBoundary = npCockpitContract.staticBoundary;
export const npCockpitStateKeys = npCockpitContract.stateKeys;
export const npCockpitScreenShells = npCockpitContract.screenShells;
export const npCockpitShellsByScreenId = npCockpitContract.shellsByScreenId;
export const npCockpitShellsByRoute = npCockpitContract.shellsByRoute;
export const npCockpitRuntimeRoutes = npCockpitContract.runtimeRoutes;
export const npCockpitRuntimeRoutesBySlug = npCockpitContract.runtimeRoutesBySlug;
export const npCockpitShellCatalog = npCockpitContract.shellCatalog;
export const getNpCockpitScreenShell = npCockpitContract.getScreenShell;
export const getNpCockpitRouteShell = npCockpitContract.getRouteShell;
export const getNpCockpitRouteShellBySlug = npCockpitContract.getRouteShellBySlug;
export const getNpCockpitShellsForState = npCockpitContract.getShellsForState;
export const renderNpCockpitShell = npCockpitContract.renderShell;
export const validateNpCockpitShellCatalog = npCockpitContract.validateShellCatalog;

