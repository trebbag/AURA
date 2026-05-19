import { M35ShellView } from '../app/m35-shell-view.js';
import {
  getSecurityOpsRouteShellBySlug,
  securityOpsRuntimeRoutes,
  validateSecurityOpsShellCatalog
} from './security-ops-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M35',
  label: 'Security Operations',
  expectedSlugs: Object.freeze([
    "security-operations-center",
    "incident-response-console",
    "downtime-command-board",
    "business-continuity-runbook-viewer",
    "recovery-drill-simulator"
  ]),
  expectedDisabledText: Object.freeze([
    "create incidents",
    "call SIEM integrations"
  ]),
  getRouteShellBySlug: getSecurityOpsRouteShellBySlug,
  runtimeRoutes: securityOpsRuntimeRoutes,
  validateShellCatalog: validateSecurityOpsShellCatalog,
  ViewComponent: M35ShellView
});
