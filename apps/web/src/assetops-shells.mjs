import { createStaticModuleShellContract } from './static-module-shells.mjs';

const assetOpsContract = createStaticModuleShellContract({
  moduleId: 'M20',
  moduleLabel: 'AssetOps',
  sourceStatus: 'source-specified-static-assetops-shell',
  screenIds: Object.freeze(['M20-S01', 'M20-S02', 'M20-S03', 'M20-S04', 'M20-S05']),
  tableNamePattern: /^aura\.m20_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    'Asset assignment, par-level updates, EVS turnover routing, equipment cleaning status changes, inventory events, maintenance tasks, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.',
  disabledSafetyFlags: Object.freeze([
    'assignsAssets',
    'updatesParLevels',
    'routesEvsTurnover',
    'updatesCleaningStatus',
    'createsMaintenanceTasks',
    'updatesInventoryLevels'
  ]),
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M20',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M20',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M20',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M20',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M20',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M20',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M20',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M20',
    'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M20',
    'docs/generated/build-ledger.md#Spree-87-106'
  ]),
  guardrails: Object.freeze([
    'Do not assign assets, update par levels, route EVS turnover, verify cleaning status, create maintenance tasks, update room capability, or update inventory from this shell.',
    'Do not update rooms, assets, supply items, inventory levels, maintenance tasks, equipment use events, audit records, events, workflow state, or writeback targets from this shell.',
    'Do not call M20 OpenAPI endpoints, RTLS systems, supply systems, EHR/PM systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.',
    'Do not implement RBAC enforcement, ABAC decisions, asset operations, infection-control release behavior, audit behavior, workflow routing, or product behavior in this static shell.',
    'Future AssetOps runtime work must define source-backed inventory rules, EVS safety rules, infection-control boundaries, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.'
  ]),
  dataRequirements: Object.freeze([
    'AssetOps shell metadata is limited to source-backed M20 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.',
    'Future room, asset, supply, inventory, maintenance, EVS, and cleaning data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.',
    'This shell does not call APIs, assign assets, update supplies, release rooms, persist audit records, emit events, route workflows, or write back.'
  ])
});

export const assetOpsShellSafety = assetOpsContract.safety;
export const assetOpsStaticBoundary = assetOpsContract.staticBoundary;
export const assetOpsStateKeys = assetOpsContract.stateKeys;
export const assetOpsScreenShells = assetOpsContract.screenShells;
export const assetOpsShellsByScreenId = assetOpsContract.shellsByScreenId;
export const assetOpsShellsByRoute = assetOpsContract.shellsByRoute;
export const assetOpsRuntimeRoutes = assetOpsContract.runtimeRoutes;
export const assetOpsRuntimeRoutesBySlug = assetOpsContract.runtimeRoutesBySlug;
export const assetOpsShellCatalog = assetOpsContract.shellCatalog;
export const getAssetOpsScreenShell = assetOpsContract.getScreenShell;
export const getAssetOpsRouteShell = assetOpsContract.getRouteShell;
export const getAssetOpsRouteShellBySlug = assetOpsContract.getRouteShellBySlug;
export const getAssetOpsShellsForState = assetOpsContract.getShellsForState;
export const renderAssetOpsShell = assetOpsContract.renderShell;
export const validateAssetOpsShellCatalog = assetOpsContract.validateShellCatalog;

