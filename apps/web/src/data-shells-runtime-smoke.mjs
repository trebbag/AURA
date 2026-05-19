import { M26ShellView } from '../app/m26-shell-view.js';
import {
  getDataRouteShellBySlug,
  dataRuntimeRoutes,
  validateDataShellCatalog
} from './data-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M26',
  label: 'Data',
  expectedSlugs: Object.freeze([
    "data-cloud-console",
    "knowledge-graph-explorer",
    "search-vector-admin",
    "retention-policy-board",
    "data-quality-monitor"
  ]),
  expectedDisabledText: Object.freeze([
    "access databases",
    "execute retention"
  ]),
  getRouteShellBySlug: getDataRouteShellBySlug,
  runtimeRoutes: dataRuntimeRoutes,
  validateShellCatalog: validateDataShellCatalog,
  ViewComponent: M26ShellView
});
