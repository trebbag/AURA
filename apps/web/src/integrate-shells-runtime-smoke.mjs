import { M25ShellView } from '../app/m25-shell-view.js';
import {
  getIntegrateRouteShellBySlug,
  integrateRuntimeRoutes,
  validateIntegrateShellCatalog
} from './integrate-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M25',
  label: 'Integrate',
  expectedSlugs: Object.freeze([
    "integration-hub",
    "fhir-mapping-viewer",
    "hl7-v2-feed-monitor",
    "x12-transaction-dashboard",
    "rtls-adapter-console"
  ]),
  expectedDisabledText: Object.freeze([
    "call FHIR APIs",
    "use credentials"
  ]),
  getRouteShellBySlug: getIntegrateRouteShellBySlug,
  runtimeRoutes: integrateRuntimeRoutes,
  validateShellCatalog: validateIntegrateShellCatalog,
  ViewComponent: M25ShellView
});
