import { M17ShellView } from '../app/m17-shell-view.js';
import {
  getNpCockpitRouteShellBySlug,
  npCockpitRuntimeRoutes,
  validateNpCockpitShellCatalog
} from './np-cockpit-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M17',
  label: 'NP Cockpit',
  expectedSlugs: Object.freeze([
    'np-decision-cockpit',
    'clinical-agenda-panel',
    'decision-required-list',
    'source-linked-handoff-viewer',
    'supervision-review-queue'
  ]),
  expectedDisabledText: Object.freeze(['np.cockpit.opened', 'chartreview.required', 'Do not diagnose']),
  getRouteShellBySlug: getNpCockpitRouteShellBySlug,
  runtimeRoutes: npCockpitRuntimeRoutes,
  validateShellCatalog: validateNpCockpitShellCatalog,
  ViewComponent: M17ShellView
});

