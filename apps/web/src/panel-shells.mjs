import { createStaticModuleShellContract } from './static-module-shells.mjs';

const panelContract = createStaticModuleShellContract({
  moduleId: 'M05',
  moduleLabel: 'Panel',
  sourceStatus: 'source-specified-static-panel-shell',
  screenIds: Object.freeze(['M05-S01', 'M05-S02', 'M05-S03', 'M05-S04', 'M05-S05']),
  tableNamePattern: /^aura\.m05_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    'Panel risk scoring, outreach candidate creation, campaign launch, recall-gap closure, no-show segmentation, patient scheduling, patient communication, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.',
  disabledSafetyFlags: Object.freeze([
    'performsPanelRiskScoring',
    'createsOutreachCandidates',
    'launchesOutreachCampaigns',
    'closesRecallGaps',
    'segmentsNoShowRisk',
    'schedulesPatients'
  ]),
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M05',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M05',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M05',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M05',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M05',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M05',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M05',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M05',
    'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M05',
    'docs/generated/build-ledger.md#Spree-67-86'
  ]),
  guardrails: Object.freeze([
    'Do not calculate panel risk tiers, care gaps, recall readiness, no-show risk, outreach priority, value-based opportunity status, or patient scheduling status from this shell.',
    'Do not create outreach candidates, launch campaigns, complete outreach, schedule patients, update patient panels, persist audit records, emit events, or write back from this shell.',
    'Do not call M05 OpenAPI endpoints, EHR/PM systems, payer systems, SMS systems, patient portals, databases, event buses, workflow engines, model gateways, or external integrations from this shell.',
    'Do not implement RBAC enforcement, ABAC decisions, consent decisions, outreach decisions, scheduling decisions, patient communication behavior, audit behavior, workflow routing, or product behavior in this static shell.',
    'Future Panel runtime work must define source-backed risk logic, outreach safety rules, patient communication rules, RBAC/ABAC, consent, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.'
  ]),
  dataRequirements: Object.freeze([
    'Panel shell metadata is limited to source-backed M05 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.',
    'Future panel-risk, recall-gap, no-show-risk, outreach, scheduling, and value-based opportunity data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.',
    'This shell does not call APIs, score panels, create outreach, launch campaigns, schedule patients, send messages, persist audit records, emit events, route workflows, or write back.'
  ])
});

export const panelShellSafety = panelContract.safety;
export const panelStaticBoundary = panelContract.staticBoundary;
export const panelStateKeys = panelContract.stateKeys;
export const panelScreenShells = panelContract.screenShells;
export const panelShellsByScreenId = panelContract.shellsByScreenId;
export const panelShellsByRoute = panelContract.shellsByRoute;
export const panelRuntimeRoutes = panelContract.runtimeRoutes;
export const panelRuntimeRoutesBySlug = panelContract.runtimeRoutesBySlug;
export const panelShellCatalog = panelContract.shellCatalog;
export const getPanelScreenShell = panelContract.getScreenShell;
export const getPanelRouteShell = panelContract.getRouteShell;
export const getPanelRouteShellBySlug = panelContract.getRouteShellBySlug;
export const getPanelShellsForState = panelContract.getShellsForState;
export const renderPanelShell = panelContract.renderShell;
export const validatePanelShellCatalog = panelContract.validateShellCatalog;

