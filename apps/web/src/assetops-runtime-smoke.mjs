import { M20ShellView } from '../app/m20-shell-view.js';
import {
  assetOpsRuntimeRoutes,
  getAssetOpsRouteShellBySlug,
  validateAssetOpsShellCatalog
} from './assetops-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M20',
  label: 'AssetOps',
  expectedSlugs: Object.freeze([
    'asset-command-board',
    'supply-par-level-panel',
    'evs-turnover-queue',
    'equipment-cleaning-status',
    'inventory-event-timeline'
  ]),
  expectedDisabledText: Object.freeze(['asset.assigned', 'maintenance.required', 'Do not assign assets']),
  getRouteShellBySlug: getAssetOpsRouteShellBySlug,
  runtimeRoutes: assetOpsRuntimeRoutes,
  validateShellCatalog: validateAssetOpsShellCatalog,
  ViewComponent: M20ShellView
});

