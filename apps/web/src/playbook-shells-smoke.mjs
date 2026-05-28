import {
  getPlaybookRouteShell,
  getPlaybookRouteShellBySlug,
  getPlaybookScreenShell,
  getPlaybookShellsForState,
  playbookRuntimeRoutes,
  playbookScreenShells,
  playbookShellCatalog,
  playbookShellSafety,
  playbookStateKeys,
  playbookStaticBoundary,
  renderPlaybookShell,
  validatePlaybookShellCatalog
} from './playbook-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M30',
  label: 'Primary Care Service Playbook',
  expectedRoutes: Object.freeze([
    "/app/m30/primary-care-service-playbook-home",
    "/app/m30/awv-ippe-playbook-builder",
    "/app/m30/tcm-playbook-command-view",
    "/app/m30/chronic-disease-follow-up-playbook",
    "/app/m30/procedure-vaccine-lab-service-guardrail-board"
  ]),
  expectedOperations: Object.freeze([
    "getApiV61M30Health",
    "getApiV61M30Dashboard",
    "postApiV61M30Search"
  ]),
  expectedEventNames: Object.freeze([
    "m30.service_playbook.changed",
    "m30.service_checklist.changed",
    "m30.service_state.changed",
    "m30.playbook_version.changed",
    "m30.service_opportunity.changed"
  ]),
  expectedDbObjects: Object.freeze([
    "aura.m30_service_playbook",
    "aura.m30_service_checklist",
    "aura.m30_service_state"
  ]),
  expectedTestRefs: Object.freeze([
  ]),
  expectedBacklogIds: Object.freeze([
    "M30-E1",
    "M30-E2"
  ]),
  expectedRbacGrantCount: 0,
  expectedTestCount: 0,
  requiredSafetyFlags: Object.freeze([
    "executesPlaybooks",
    "marksServiceReady",
    "advancesServiceState",
    "completesChecklists",
    "calculatesBillingReadiness",
    "createsServiceOpportunities"
  ]),
  getRouteShell: getPlaybookRouteShell,
  getRouteShellBySlug: getPlaybookRouteShellBySlug,
  getScreenShell: getPlaybookScreenShell,
  getShellsForState: getPlaybookShellsForState,
  renderShell: renderPlaybookShell,
  runtimeRoutes: playbookRuntimeRoutes,
  safety: playbookShellSafety,
  screenShells: playbookScreenShells,
  shellCatalog: playbookShellCatalog,
  stateKeys: playbookStateKeys,
  staticBoundary: playbookStaticBoundary,
  validateShellCatalog: validatePlaybookShellCatalog
});
