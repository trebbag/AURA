import { M24ShellView } from '../app/m24-shell-view.js';
import {
  getGovernRouteShellBySlug,
  governRuntimeRoutes,
  validateGovernShellCatalog
} from './govern-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M24',
  label: 'Govern',
  expectedSlugs: Object.freeze([
    "ai-governance-console",
    "model-registry",
    "bias-drift-monitor",
    "human-override-audit",
    "regulatory-boundary-board"
  ]),
  expectedDisabledText: Object.freeze([
    "execute model governance",
    "make regulatory conclusions"
  ]),
  getRouteShellBySlug: getGovernRouteShellBySlug,
  runtimeRoutes: governRuntimeRoutes,
  validateShellCatalog: validateGovernShellCatalog,
  ViewComponent: M24ShellView
});
