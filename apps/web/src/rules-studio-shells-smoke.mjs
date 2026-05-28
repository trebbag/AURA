import {
  getRulesStudioRouteShell,
  getRulesStudioRouteShellBySlug,
  getRulesStudioScreenShell,
  getRulesStudioShellsForState,
  rulesStudioRuntimeRoutes,
  rulesStudioScreenShells,
  rulesStudioShellCatalog,
  rulesStudioShellSafety,
  rulesStudioStateKeys,
  rulesStudioStaticBoundary,
  renderRulesStudioShell,
  validateRulesStudioShellCatalog
} from './rules-studio-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M28',
  label: 'Rules Studio',
  expectedRoutes: Object.freeze([
    "/app/m28/rules-studio",
    "/app/m28/standing-order-builder",
    "/app/m28/payer-rule-editor",
    "/app/m28/stop-logic-matrix",
    "/app/m28/simulation-test-harness"
  ]),
  expectedOperations: Object.freeze([
    "getApiV61M28Health",
    "getApiV61M28Dashboard",
    "postApiV61M28Search"
  ]),
  expectedEventNames: Object.freeze([
    "rule.drafted",
    "rule.simulated",
    "rule.approved",
    "rule.published",
    "rule.rollback"
  ]),
  expectedDbObjects: Object.freeze([
    "aura.m28_rule_set",
    "aura.m28_rule",
    "aura.m28_rule_condition"
  ]),
  expectedTestRefs: Object.freeze([
    "M28_unit_core_behavior",
    "M28_api_contract_core_behavior"
  ]),
  expectedBacklogIds: Object.freeze([
    "M28-E1",
    "M28-E2"
  ]),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    "executesRuleAuthoring",
    "runsRuleSimulation",
    "approvesRules",
    "activatesRules",
    "rollsBackRules",
    "enforcesPolicies"
  ]),
  getRouteShell: getRulesStudioRouteShell,
  getRouteShellBySlug: getRulesStudioRouteShellBySlug,
  getScreenShell: getRulesStudioScreenShell,
  getShellsForState: getRulesStudioShellsForState,
  renderShell: renderRulesStudioShell,
  runtimeRoutes: rulesStudioRuntimeRoutes,
  safety: rulesStudioShellSafety,
  screenShells: rulesStudioScreenShells,
  shellCatalog: rulesStudioShellCatalog,
  stateKeys: rulesStudioStateKeys,
  staticBoundary: rulesStudioStaticBoundary,
  validateShellCatalog: validateRulesStudioShellCatalog
});
