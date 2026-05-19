import {
  getValueBasedRouteShell,
  getValueBasedRouteShellBySlug,
  getValueBasedScreenShell,
  getValueBasedShellsForState,
  valueBasedRuntimeRoutes,
  valueBasedScreenShells,
  valueBasedShellCatalog,
  valueBasedShellSafety,
  valueBasedStateKeys,
  valueBasedStaticBoundary,
  renderValueBasedShell,
  validateValueBasedShellCatalog
} from './value-based-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M33',
  label: 'Value-Based Contract',
  expectedRoutes: Object.freeze([
    "/app/m33/value-based-contract-cockpit",
    "/app/m33/stars-and-hedis-performance-studio",
    "/app/m33/risk-adjustment-review-board",
    "/app/m33/payer-attribution-explorer",
    "/app/m33/incentive-opportunity-modeler"
  ]),
  expectedOperations: Object.freeze([
    "getApiV61M33Health",
    "getApiV61M33Dashboard",
    "postApiV61M33Search"
  ]),
  expectedEventNames: Object.freeze([
    "m33.value_based_contract.changed",
    "m33.attribution_record.changed",
    "m33.payer_gap_file.changed",
    "m33.contract_measure.changed",
    "m33.risk_evidence.changed"
  ]),
  expectedDbObjects: Object.freeze([
    "aura.m33_value_based_contract",
    "aura.m33_attribution_record",
    "aura.m33_payer_gap_file"
  ]),
  expectedTestRefs: Object.freeze([
  ]),
  expectedBacklogIds: Object.freeze([
    "M33-E1",
    "M33-E2"
  ]),
  expectedRbacGrantCount: 0,
  expectedTestCount: 0,
  requiredSafetyFlags: Object.freeze([
    "importsContracts",
    "updatesAttribution",
    "performsRiskAdjustmentActions",
    "closesQualityGaps",
    "exportsPayerFiles",
    "modelsIncentives"
  ]),
  getRouteShell: getValueBasedRouteShell,
  getRouteShellBySlug: getValueBasedRouteShellBySlug,
  getScreenShell: getValueBasedScreenShell,
  getShellsForState: getValueBasedShellsForState,
  renderShell: renderValueBasedShell,
  runtimeRoutes: valueBasedRuntimeRoutes,
  safety: valueBasedShellSafety,
  screenShells: valueBasedScreenShells,
  shellCatalog: valueBasedShellCatalog,
  stateKeys: valueBasedStateKeys,
  staticBoundary: valueBasedStaticBoundary,
  validateShellCatalog: validateValueBasedShellCatalog
});
