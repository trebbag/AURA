import {
  getIntelligenceRouteShell,
  getIntelligenceRouteShellBySlug,
  getIntelligenceScreenShell,
  getIntelligenceShellsForState,
  intelligenceRuntimeRoutes,
  intelligenceScreenShells,
  intelligenceShellCatalog,
  intelligenceShellSafety,
  intelligenceStateKeys,
  intelligenceStaticBoundary,
  renderIntelligenceShell,
  validateIntelligenceShellCatalog
} from './intelligence-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M22',
  label: 'Intelligence',
  expectedRoutes: Object.freeze([
    "/app/m22/executive-intelligence-dashboard",
    "/app/m22/quality-revenue-outcomes-cockpit",
    "/app/m22/equity-stratification-explorer",
    "/app/m22/forecasting-studio",
    "/app/m22/metric-drilldown-workbench"
  ]),
  expectedOperations: Object.freeze([
    "getApiV61M22Health",
    "getApiV61M22Dashboard",
    "postApiV61M22Dashboard"
  ]),
  expectedEventNames: Object.freeze([
    "metric.refreshed",
    "insight.generated",
    "dashboard.viewed",
    "control.limit.breached",
    "improvement.workflow.started"
  ]),
  expectedDbObjects: Object.freeze([
    "aura.m22_metric_definition",
    "aura.m22_metric_value",
    "aura.m22_dashboard"
  ]),
  expectedTestRefs: Object.freeze([
    "M22_unit_core_behavior",
    "M22_api_contract_core_behavior"
  ]),
  expectedBacklogIds: Object.freeze([
    "M22-E1",
    "M22-E2"
  ]),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    "computesAnalytics",
    "refreshesMetrics",
    "generatesInsights",
    "runsForecasting",
    "exportsDashboards",
    "startsImprovementWorkflows"
  ]),
  getRouteShell: getIntelligenceRouteShell,
  getRouteShellBySlug: getIntelligenceRouteShellBySlug,
  getScreenShell: getIntelligenceScreenShell,
  getShellsForState: getIntelligenceShellsForState,
  renderShell: renderIntelligenceShell,
  runtimeRoutes: intelligenceRuntimeRoutes,
  safety: intelligenceShellSafety,
  screenShells: intelligenceScreenShells,
  shellCatalog: intelligenceShellCatalog,
  stateKeys: intelligenceStateKeys,
  staticBoundary: intelligenceStaticBoundary,
  validateShellCatalog: validateIntelligenceShellCatalog
});
