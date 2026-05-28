import { M33ShellView } from '../app/m33-shell-view.js';
import {
  getValueBasedRouteShellBySlug,
  valueBasedRuntimeRoutes,
  validateValueBasedShellCatalog
} from './value-based-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M33',
  label: 'Value-Based Contract',
  expectedSlugs: Object.freeze([
    "value-based-contract-cockpit",
    "stars-and-hedis-performance-studio",
    "risk-adjustment-review-board",
    "payer-attribution-explorer",
    "incentive-opportunity-modeler"
  ]),
  expectedDisabledText: Object.freeze([
    "import contracts",
    "risk adjustment actions"
  ]),
  getRouteShellBySlug: getValueBasedRouteShellBySlug,
  runtimeRoutes: valueBasedRuntimeRoutes,
  validateShellCatalog: validateValueBasedShellCatalog,
  ViewComponent: M33ShellView
});
