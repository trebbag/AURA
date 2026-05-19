import {
  getSupervisionRouteShell,
  getSupervisionRouteShellBySlug,
  getSupervisionScreenShell,
  getSupervisionShellsForState,
  supervisionRuntimeRoutes,
  supervisionScreenShells,
  supervisionShellCatalog,
  supervisionShellSafety,
  supervisionStateKeys,
  supervisionStaticBoundary,
  renderSupervisionShell,
  validateSupervisionShellCatalog
} from './supervision-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M32',
  label: 'Supervision',
  expectedRoutes: Object.freeze([
    "/app/m32/supervision-assignment-board",
    "/app/m32/chart-review-queue",
    "/app/m32/medical-director-oversight-console",
    "/app/m32/credentialing-and-payer-enrollment-tracker",
    "/app/m32/scope-policy-matrix"
  ]),
  expectedOperations: Object.freeze([
    "getApiV61M32Health",
    "getApiV61M32Dashboard",
    "postApiV61M32Search"
  ]),
  expectedEventNames: Object.freeze([
    "m32.supervision_relationship.changed",
    "m32.chart_review_queue.changed",
    "m32.chart_review.changed",
    "m32.credential_record.changed",
    "m32.collaboration_agreement.changed"
  ]),
  expectedDbObjects: Object.freeze([
    "aura.m32_supervision_relationship",
    "aura.m32_chart_review_queue",
    "aura.m32_chart_review"
  ]),
  expectedTestRefs: Object.freeze([
  ]),
  expectedBacklogIds: Object.freeze([
    "M32-E1",
    "M32-E2"
  ]),
  expectedRbacGrantCount: 0,
  expectedTestCount: 0,
  requiredSafetyFlags: Object.freeze([
    "makesSupervisionDecisions",
    "routesChartReview",
    "updatesCredentialing",
    "updatesPayerEnrollment",
    "enforcesScopePolicy",
    "makesLegalConclusions"
  ]),
  getRouteShell: getSupervisionRouteShell,
  getRouteShellBySlug: getSupervisionRouteShellBySlug,
  getScreenShell: getSupervisionScreenShell,
  getShellsForState: getSupervisionShellsForState,
  renderShell: renderSupervisionShell,
  runtimeRoutes: supervisionRuntimeRoutes,
  safety: supervisionShellSafety,
  screenShells: supervisionScreenShells,
  shellCatalog: supervisionShellCatalog,
  stateKeys: supervisionStateKeys,
  staticBoundary: supervisionStaticBoundary,
  validateShellCatalog: validateSupervisionShellCatalog
});
