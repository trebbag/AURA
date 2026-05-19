import {
  getGovernRouteShell,
  getGovernRouteShellBySlug,
  getGovernScreenShell,
  getGovernShellsForState,
  governRuntimeRoutes,
  governScreenShells,
  governShellCatalog,
  governShellSafety,
  governStateKeys,
  governStaticBoundary,
  renderGovernShell,
  validateGovernShellCatalog
} from './govern-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M24',
  label: 'Govern',
  expectedRoutes: Object.freeze([
    "/app/m24/ai-governance-console",
    "/app/m24/model-registry",
    "/app/m24/bias-drift-monitor",
    "/app/m24/human-override-audit",
    "/app/m24/regulatory-boundary-board"
  ]),
  expectedOperations: Object.freeze([
    "getApiV61M24Health",
    "getApiV61M24Dashboard",
    "postApiV61M24Search"
  ]),
  expectedEventNames: Object.freeze([
    "model.registered",
    "ai.risk.assessed",
    "governance.review.completed",
    "evidence.pack.generated",
    "ai.incident.logged"
  ]),
  expectedDbObjects: Object.freeze([
    "aura.m24_model_card",
    "aura.m24_ai_risk_assessment",
    "aura.m24_governance_review"
  ]),
  expectedTestRefs: Object.freeze([
    "M24_unit_core_behavior",
    "M24_api_contract_core_behavior"
  ]),
  expectedBacklogIds: Object.freeze([
    "M24-E1",
    "M24-E2"
  ]),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    "executesModelGovernance",
    "mutatesModelRegistry",
    "evaluatesBiasDrift",
    "generatesEvidencePacks",
    "makesRegulatoryConclusions",
    "logsAiIncidents"
  ]),
  getRouteShell: getGovernRouteShell,
  getRouteShellBySlug: getGovernRouteShellBySlug,
  getScreenShell: getGovernScreenShell,
  getShellsForState: getGovernShellsForState,
  renderShell: renderGovernShell,
  runtimeRoutes: governRuntimeRoutes,
  safety: governShellSafety,
  screenShells: governScreenShells,
  shellCatalog: governShellCatalog,
  stateKeys: governStateKeys,
  staticBoundary: governStaticBoundary,
  validateShellCatalog: validateGovernShellCatalog
});
