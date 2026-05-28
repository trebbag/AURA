import { M32ShellView } from '../app/m32-shell-view.js';
import {
  getSupervisionRouteShellBySlug,
  supervisionRuntimeRoutes,
  validateSupervisionShellCatalog
} from './supervision-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M32',
  label: 'Supervision',
  expectedSlugs: Object.freeze([
    "supervision-assignment-board",
    "chart-review-queue",
    "medical-director-oversight-console",
    "credentialing-and-payer-enrollment-tracker",
    "scope-policy-matrix"
  ]),
  expectedDisabledText: Object.freeze([
    "make supervision decisions",
    "make legal conclusions"
  ]),
  getRouteShellBySlug: getSupervisionRouteShellBySlug,
  runtimeRoutes: supervisionRuntimeRoutes,
  validateShellCatalog: validateSupervisionShellCatalog,
  ViewComponent: M32ShellView
});
