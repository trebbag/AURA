import {
  getSecurityOpsRouteShell,
  getSecurityOpsRouteShellBySlug,
  getSecurityOpsScreenShell,
  getSecurityOpsShellsForState,
  securityOpsRuntimeRoutes,
  securityOpsScreenShells,
  securityOpsShellCatalog,
  securityOpsShellSafety,
  securityOpsStateKeys,
  securityOpsStaticBoundary,
  renderSecurityOpsShell,
  validateSecurityOpsShellCatalog
} from './security-ops-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M35',
  label: 'Security Operations',
  expectedRoutes: Object.freeze([
    "/app/m35/security-operations-center",
    "/app/m35/incident-response-console",
    "/app/m35/downtime-command-board",
    "/app/m35/business-continuity-runbook-viewer",
    "/app/m35/recovery-drill-simulator"
  ]),
  expectedOperations: Object.freeze([
    "getApiV61M35Health",
    "getApiV61M35Dashboard",
    "postApiV61M35Search"
  ]),
  expectedEventNames: Object.freeze([
    "m35.security_incident.changed",
    "m35.downtime_event.changed",
    "m35.backup_job.changed",
    "m35.restore_test.changed",
    "m35.vulnerability_finding.changed"
  ]),
  expectedDbObjects: Object.freeze([
    "aura.m35_security_incident",
    "aura.m35_downtime_event",
    "aura.m35_backup_job"
  ]),
  expectedTestRefs: Object.freeze([
  ]),
  expectedBacklogIds: Object.freeze([
    "M35-E1",
    "M35-E2"
  ]),
  expectedRbacGrantCount: 0,
  expectedTestCount: 0,
  requiredSafetyFlags: Object.freeze([
    "createsIncidents",
    "activatesDowntime",
    "runsBackups",
    "runsRestores",
    "routesVulnerabilities",
    "rotatesSecrets",
    "callsSiem"
  ]),
  getRouteShell: getSecurityOpsRouteShell,
  getRouteShellBySlug: getSecurityOpsRouteShellBySlug,
  getScreenShell: getSecurityOpsScreenShell,
  getShellsForState: getSecurityOpsShellsForState,
  renderShell: renderSecurityOpsShell,
  runtimeRoutes: securityOpsRuntimeRoutes,
  safety: securityOpsShellSafety,
  screenShells: securityOpsScreenShells,
  shellCatalog: securityOpsShellCatalog,
  stateKeys: securityOpsStateKeys,
  staticBoundary: securityOpsStaticBoundary,
  validateShellCatalog: validateSecurityOpsShellCatalog
});
