import { M05ShellView } from '../app/m05-shell-view.js';
import {
  getPanelRouteShellBySlug,
  panelRuntimeRoutes,
  validatePanelShellCatalog
} from './panel-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M05',
  label: 'Panel',
  expectedSlugs: Object.freeze([
    'panel-risk-registry',
    'outreach-campaign-builder',
    'recall-gap-board',
    'no-show-risk-segmenter',
    'value-based-opportunity-explorer'
  ]),
  expectedDisabledText: Object.freeze(['panel.refreshed', 'campaign.launched', 'Do not calculate panel risk tiers']),
  getRouteShellBySlug: getPanelRouteShellBySlug,
  runtimeRoutes: panelRuntimeRoutes,
  validateShellCatalog: validatePanelShellCatalog,
  ViewComponent: M05ShellView
});

