import { createStaticModuleShellContract } from './static-module-shells.mjs';

const commandCenterContract = createStaticModuleShellContract({
  moduleId: 'M19',
  moduleLabel: 'Command Center',
  sourceStatus: 'source-specified-static-command-center-shell',
  screenIds: Object.freeze(['M19-S01', 'M19-S02', 'M19-S03', 'M19-S04', 'M19-S05']),
  tableNamePattern: /^aura\.m19_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    'Flow optimization, delay prediction, intervention approval, staff-load decisions, capacity simulation, autopilot recommendations, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.',
  disabledSafetyFlags: Object.freeze([
    'predictsDelays',
    'recommendsOptimization',
    'approvesInterventions',
    'changesFlowSequences',
    'updatesStaffLoad',
    'runsAutopilotRecommendations'
  ]),
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M19',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M19',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M19',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M19',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M19',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M19',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M19',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M19',
    'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M19',
    'docs/generated/build-ledger.md#Spree-87-106'
  ]),
  guardrails: Object.freeze([
    'Do not predict delays, optimize sequences, approve interventions, change rooming flow, update staff load, recover flow, or run autopilot recommendations from this shell.',
    'Do not update flow snapshots, delay predictions, optimization recommendations, interventions, staff load, capacity simulations, audit records, events, workflow state, or writeback targets from this shell.',
    'Do not call M19 OpenAPI endpoints, scheduling systems, RTLS systems, EHR/PM systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.',
    'Do not implement RBAC enforcement, ABAC decisions, operational optimization, intervention approval, autopilot behavior, audit behavior, workflow routing, or product behavior in this static shell.',
    'Future Command Center runtime work must define source-backed optimization rules, human approval, safety limits, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.'
  ]),
  dataRequirements: Object.freeze([
    'Command Center shell metadata is limited to source-backed M19 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.',
    'Future flow, delay, optimization, intervention, staff-load, capacity, and autopilot data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.',
    'This shell does not call APIs, optimize flow, approve interventions, run autopilot, persist audit records, emit events, route workflows, or write back.'
  ])
});

export const commandCenterShellSafety = commandCenterContract.safety;
export const commandCenterStaticBoundary = commandCenterContract.staticBoundary;
export const commandCenterStateKeys = commandCenterContract.stateKeys;
export const commandCenterScreenShells = commandCenterContract.screenShells;
export const commandCenterShellsByScreenId = commandCenterContract.shellsByScreenId;
export const commandCenterShellsByRoute = commandCenterContract.shellsByRoute;
export const commandCenterRuntimeRoutes = commandCenterContract.runtimeRoutes;
export const commandCenterRuntimeRoutesBySlug = commandCenterContract.runtimeRoutesBySlug;
export const commandCenterShellCatalog = commandCenterContract.shellCatalog;
export const getCommandCenterScreenShell = commandCenterContract.getScreenShell;
export const getCommandCenterRouteShell = commandCenterContract.getRouteShell;
export const getCommandCenterRouteShellBySlug = commandCenterContract.getRouteShellBySlug;
export const getCommandCenterShellsForState = commandCenterContract.getShellsForState;
export const renderCommandCenterShell = commandCenterContract.renderShell;
export const validateCommandCenterShellCatalog = commandCenterContract.validateShellCatalog;

