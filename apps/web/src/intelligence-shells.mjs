import { createStaticModuleShellContract } from './static-module-shells.mjs';

const intelligenceContract = createStaticModuleShellContract({
  moduleId: 'M22',
  moduleLabel: 'Intelligence',
  sourceStatus: 'source-specified-static-intelligence-shell',
  screenIds: Object.freeze([
    "M22-S01",
    "M22-S02",
    "M22-S03",
    "M22-S04",
    "M22-S05"
  ]),
  tableNamePattern: /^aura\.m22_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    "Analytics computation, metric refresh, forecasting, executive exports, improvement workflow launch, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.",
  disabledSafetyFlags: Object.freeze([
    "computesAnalytics",
    "refreshesMetrics",
    "generatesInsights",
    "runsForecasting",
    "exportsDashboards",
    "startsImprovementWorkflows"
  ]),
  sourceArtifacts: Object.freeze([
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M22",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M22",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M22",
    "docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M22",
    "docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M22",
    "docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M22",
    "docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M22",
    "docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M22",
    "docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M22",
    "docs/generated/spec-index.md",
    "docs/generated/build-ledger.md#Spree-108-147"
  ]),
  guardrails: Object.freeze([
    "Do not compute analytics, refresh metrics, generate insights, run forecasting, export dashboards, or start improvement workflows from this shell.",
    "Do not update metrics, dashboards, cohorts, benchmarks, outcome measures, audit records, events, workflow state, or writeback targets from this shell.",
    "Do not call M22 OpenAPI endpoints, analytics warehouses, databases, event buses, workflow engines, model gateways, payer systems, EHR/PM systems, or external integrations from this shell.",
    "Do not implement RBAC enforcement, ABAC decisions, metric calculations, forecasting, executive decisioning, audit behavior, workflow routing, or product behavior in this static shell.",
    "Future Intelligence runtime work must define source-backed analytics logic, stale-source handling, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation."
  ]),
  dataRequirements: Object.freeze([
    "Intelligence shell metadata is limited to source-backed M22 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.",
    "Future analytics, quality, revenue, equity, forecasting, and executive reporting data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.",
    "This shell does not call APIs, compute analytics, refresh metrics, run forecasts, export dashboards, persist audit records, emit events, route workflows, or write back."
  ])
});

export const intelligenceShellSafety = intelligenceContract.safety;
export const intelligenceStaticBoundary = intelligenceContract.staticBoundary;
export const intelligenceStateKeys = intelligenceContract.stateKeys;
export const intelligenceScreenShells = intelligenceContract.screenShells;
export const intelligenceShellsByScreenId = intelligenceContract.shellsByScreenId;
export const intelligenceShellsByRoute = intelligenceContract.shellsByRoute;
export const intelligenceRuntimeRoutes = intelligenceContract.runtimeRoutes;
export const intelligenceRuntimeRoutesBySlug = intelligenceContract.runtimeRoutesBySlug;
export const intelligenceShellCatalog = intelligenceContract.shellCatalog;
export const getIntelligenceScreenShell = intelligenceContract.getScreenShell;
export const getIntelligenceRouteShell = intelligenceContract.getRouteShell;
export const getIntelligenceRouteShellBySlug = intelligenceContract.getRouteShellBySlug;
export const getIntelligenceShellsForState = intelligenceContract.getShellsForState;
export const renderIntelligenceShell = intelligenceContract.renderShell;
export const validateIntelligenceShellCatalog = intelligenceContract.validateShellCatalog;
