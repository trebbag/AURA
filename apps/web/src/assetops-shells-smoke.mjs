import {
  assetOpsRuntimeRoutes,
  assetOpsScreenShells,
  assetOpsShellCatalog,
  assetOpsShellSafety,
  assetOpsStateKeys,
  assetOpsStaticBoundary,
  getAssetOpsRouteShell,
  getAssetOpsRouteShellBySlug,
  getAssetOpsScreenShell,
  getAssetOpsShellsForState,
  renderAssetOpsShell,
  validateAssetOpsShellCatalog
} from './assetops-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M20',
  label: 'AssetOps',
  expectedRoutes: Object.freeze([
    '/app/m20/asset-command-board',
    '/app/m20/supply-par-level-panel',
    '/app/m20/evs-turnover-queue',
    '/app/m20/equipment-cleaning-status',
    '/app/m20/inventory-event-timeline'
  ]),
  expectedOperations: Object.freeze(['getApiV61M20Health', 'postApiV61M20ActionsValidate', 'postApiV61M20ActionsApprove']),
  expectedEventNames: Object.freeze([
    'asset.assigned',
    'supply.low',
    'equipment.used',
    'maintenance.required',
    'room.capability.updated'
  ]),
  expectedDbObjects: Object.freeze(['aura.m20_room', 'aura.m20_asset', 'aura.m20_inventory_level']),
  expectedTestRefs: Object.freeze(['M20_ui_core_behavior', 'M20_event_contract_core_behavior']),
  expectedBacklogIds: Object.freeze(['M20-E1', 'M20-E5']),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    'assignsAssets',
    'updatesParLevels',
    'routesEvsTurnover',
    'updatesCleaningStatus',
    'createsMaintenanceTasks',
    'updatesInventoryLevels'
  ]),
  getRouteShell: getAssetOpsRouteShell,
  getRouteShellBySlug: getAssetOpsRouteShellBySlug,
  getScreenShell: getAssetOpsScreenShell,
  getShellsForState: getAssetOpsShellsForState,
  renderShell: renderAssetOpsShell,
  runtimeRoutes: assetOpsRuntimeRoutes,
  safety: assetOpsShellSafety,
  screenShells: assetOpsScreenShells,
  shellCatalog: assetOpsShellCatalog,
  stateKeys: assetOpsStateKeys,
  staticBoundary: assetOpsStaticBoundary,
  validateShellCatalog: validateAssetOpsShellCatalog
});

