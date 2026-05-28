import { M28ShellView } from '../app/m28-shell-view.js';
import {
  getRulesStudioRouteShellBySlug,
  rulesStudioRuntimeRoutes,
  validateRulesStudioShellCatalog
} from './rules-studio-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M28',
  label: 'Rules Studio',
  expectedSlugs: Object.freeze([
    "rules-studio",
    "standing-order-builder",
    "payer-rule-editor",
    "stop-logic-matrix",
    "simulation-test-harness"
  ]),
  expectedDisabledText: Object.freeze([
    "execute rule authoring",
    "enforce policies"
  ]),
  getRouteShellBySlug: getRulesStudioRouteShellBySlug,
  runtimeRoutes: rulesStudioRuntimeRoutes,
  validateShellCatalog: validateRulesStudioShellCatalog,
  ViewComponent: M28ShellView
});
