import { M19ShellView } from '../app/m19-shell-view.js';
import {
  commandCenterRuntimeRoutes,
  getCommandCenterRouteShellBySlug,
  validateCommandCenterShellCatalog
} from './command-center-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M19',
  label: 'Command Center',
  expectedSlugs: Object.freeze([
    'flow-command-center',
    'dynamic-sequence-optimizer',
    'staff-load-map',
    'bottleneck-root-cause-card',
    'autopilot-recommendation-queue'
  ]),
  expectedDisabledText: Object.freeze(['flow.snapshot.updated', 'optimization.recommended', 'Do not predict delays']),
  getRouteShellBySlug: getCommandCenterRouteShellBySlug,
  runtimeRoutes: commandCenterRuntimeRoutes,
  validateShellCatalog: validateCommandCenterShellCatalog,
  ViewComponent: M19ShellView
});

