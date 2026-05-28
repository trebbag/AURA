import {
  getIntegrateRouteShell,
  getIntegrateRouteShellBySlug,
  getIntegrateScreenShell,
  getIntegrateShellsForState,
  integrateRuntimeRoutes,
  integrateScreenShells,
  integrateShellCatalog,
  integrateShellSafety,
  integrateStateKeys,
  integrateStaticBoundary,
  renderIntegrateShell,
  validateIntegrateShellCatalog
} from './integrate-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M25',
  label: 'Integrate',
  expectedRoutes: Object.freeze([
    "/app/m25/integration-hub",
    "/app/m25/fhir-mapping-viewer",
    "/app/m25/hl7-v2-feed-monitor",
    "/app/m25/x12-transaction-dashboard",
    "/app/m25/rtls-adapter-console"
  ]),
  expectedOperations: Object.freeze([
    "getApiV61M25Health",
    "getApiV61M25Dashboard",
    "postApiV61M25Search"
  ]),
  expectedEventNames: Object.freeze([
    "integration.connected",
    "sync.started",
    "sync.completed",
    "integration.error",
    "deadletter.replayed"
  ]),
  expectedDbObjects: Object.freeze([
    "aura.m25_integration_connection",
    "aura.m25_adapter",
    "aura.m25_mapping_profile"
  ]),
  expectedTestRefs: Object.freeze([
    "M25_unit_core_behavior",
    "M25_api_contract_core_behavior"
  ]),
  expectedBacklogIds: Object.freeze([
    "M25-E1",
    "M25-E2"
  ]),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    "callsFhirApis",
    "processesHl7Messages",
    "processesX12Transactions",
    "callsRtlsAdapters",
    "replaysDeadLetters",
    "performsEhrWriteback",
    "usesCredentials"
  ]),
  getRouteShell: getIntegrateRouteShell,
  getRouteShellBySlug: getIntegrateRouteShellBySlug,
  getScreenShell: getIntegrateScreenShell,
  getShellsForState: getIntegrateShellsForState,
  renderShell: renderIntegrateShell,
  runtimeRoutes: integrateRuntimeRoutes,
  safety: integrateShellSafety,
  screenShells: integrateScreenShells,
  shellCatalog: integrateShellCatalog,
  stateKeys: integrateStateKeys,
  staticBoundary: integrateStaticBoundary,
  validateShellCatalog: validateIntegrateShellCatalog
});
