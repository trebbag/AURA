import { createStaticModuleShellContract } from './static-module-shells.mjs';

const accessContract = createStaticModuleShellContract({
  moduleId: 'M06',
  moduleLabel: 'Access',
  sourceStatus: 'source-specified-static-access-shell',
  screenIds: Object.freeze(['M06-S01', 'M06-S02', 'M06-S03', 'M06-S04', 'M06-S05']),
  tableNamePattern: /^aura\.m06_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    'Visit-type classification, capacity simulation, schedule-risk scoring, slot reservation, appointment booking, template publishing, continuity decisions, patient communication, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.',
  disabledSafetyFlags: Object.freeze([
    'classifiesVisitTypes',
    'runsCapacitySimulation',
    'scoresScheduleRisk',
    'reservesSlots',
    'booksAppointments',
    'publishesSlotTemplates'
  ]),
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M06',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M06',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M06',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M06',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M06',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M06',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M06',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M06',
    'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M06',
    'docs/generated/build-ledger.md#Spree-67-86'
  ]),
  guardrails: Object.freeze([
    'Do not classify visit types, calculate capacity, score schedule risk, reserve slots, book appointments, publish templates, or decide provider/MA continuity from this shell.',
    'Do not update appointment requests, schedule templates, slots, continuity rules, audit records, events, workflow state, patient messages, or writeback targets from this shell.',
    'Do not call M06 OpenAPI endpoints, scheduling systems, EHR/PM systems, patient communication services, databases, event buses, workflow engines, model gateways, or external integrations from this shell.',
    'Do not implement RBAC enforcement, ABAC decisions, scheduling decisions, patient access decisions, audit behavior, workflow routing, or product behavior in this static shell.',
    'Future Access runtime work must define source-backed scheduling rules, safety boundaries, patient communication rules, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.'
  ]),
  dataRequirements: Object.freeze([
    'Access shell metadata is limited to source-backed M06 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.',
    'Future appointment, slot, capacity, classification, schedule-risk, and continuity data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.',
    'This shell does not call APIs, classify visits, optimize schedules, reserve slots, book appointments, send messages, persist audit records, emit events, route workflows, or write back.'
  ])
});

export const accessShellSafety = accessContract.safety;
export const accessStaticBoundary = accessContract.staticBoundary;
export const accessStateKeys = accessContract.stateKeys;
export const accessScreenShells = accessContract.screenShells;
export const accessShellsByScreenId = accessContract.shellsByScreenId;
export const accessShellsByRoute = accessContract.shellsByRoute;
export const accessRuntimeRoutes = accessContract.runtimeRoutes;
export const accessRuntimeRoutesBySlug = accessContract.runtimeRoutesBySlug;
export const accessShellCatalog = accessContract.shellCatalog;
export const getAccessScreenShell = accessContract.getScreenShell;
export const getAccessRouteShell = accessContract.getRouteShell;
export const getAccessRouteShellBySlug = accessContract.getRouteShellBySlug;
export const getAccessShellsForState = accessContract.getShellsForState;
export const renderAccessShell = accessContract.renderShell;
export const validateAccessShellCatalog = accessContract.validateShellCatalog;

