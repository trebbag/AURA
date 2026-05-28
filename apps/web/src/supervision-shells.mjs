import { createStaticModuleShellContract } from './static-module-shells.mjs';

const supervisionContract = createStaticModuleShellContract({
  moduleId: 'M32',
  moduleLabel: 'Supervision',
  sourceStatus: 'source-specified-static-supervision-shell',
  screenIds: Object.freeze([
    "M32-S01",
    "M32-S02",
    "M32-S03",
    "M32-S04",
    "M32-S05"
  ]),
  tableNamePattern: /^aura\.m32_/u,
  expectedRbacGrantCount: 0,
  expectedTestCount: 0,
  disabledBehaviorSummary:
    "Supervision decisions, chart-review routing, credentialing actions, payer enrollment actions, scope-policy enforcement, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.",
  disabledSafetyFlags: Object.freeze([
    "makesSupervisionDecisions",
    "routesChartReview",
    "updatesCredentialing",
    "updatesPayerEnrollment",
    "enforcesScopePolicy",
    "makesLegalConclusions"
  ]),
  sourceArtifacts: Object.freeze([
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M32",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M32",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M32",
    "docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M32",
    "docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M32",
    "docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M32",
    "docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M32",
    "docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M32",
    "docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M32",
    "docs/generated/spec-index.md",
    "docs/generated/build-ledger.md#Spree-108-147"
  ]),
  guardrails: Object.freeze([
    "Do not make supervision decisions, route chart review, update credentialing, update payer enrollment, enforce scope policy, or make legal conclusions from this shell.",
    "Do not update supervision relationships, chart review queues, chart reviews, credentials, collaboration agreements, scope policy records, audit records, events, workflow state, or writeback targets from this shell.",
    "Do not call M32 OpenAPI endpoints, credentialing systems, payer systems, EHR/PM systems, legal systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.",
    "Do not implement RBAC enforcement, ABAC decisions, supervision execution, credentialing actions, legal conclusions, audit behavior, workflow routing, or product behavior in this static shell.",
    "Future Supervision runtime work must define source-backed supervision policy, state/payer configuration, human review, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation."
  ]),
  dataRequirements: Object.freeze([
    "Supervision shell metadata is limited to source-backed M32 screens, routes, OpenAPI operation IDs, canonical event names, database object names, and backlog IDs; generated RBAC and test references are currently zero for this module.",
    "Future supervision, chart-review, credentialing, payer-enrollment, scope-policy, and collaboration data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.",
    "This shell does not call APIs, make supervision decisions, route chart reviews, update credentials, persist audit records, emit events, route workflows, or write back."
  ])
});

export const supervisionShellSafety = supervisionContract.safety;
export const supervisionStaticBoundary = supervisionContract.staticBoundary;
export const supervisionStateKeys = supervisionContract.stateKeys;
export const supervisionScreenShells = supervisionContract.screenShells;
export const supervisionShellsByScreenId = supervisionContract.shellsByScreenId;
export const supervisionShellsByRoute = supervisionContract.shellsByRoute;
export const supervisionRuntimeRoutes = supervisionContract.runtimeRoutes;
export const supervisionRuntimeRoutesBySlug = supervisionContract.runtimeRoutesBySlug;
export const supervisionShellCatalog = supervisionContract.shellCatalog;
export const getSupervisionScreenShell = supervisionContract.getScreenShell;
export const getSupervisionRouteShell = supervisionContract.getRouteShell;
export const getSupervisionRouteShellBySlug = supervisionContract.getRouteShellBySlug;
export const getSupervisionShellsForState = supervisionContract.getShellsForState;
export const renderSupervisionShell = supervisionContract.renderShell;
export const validateSupervisionShellCatalog = supervisionContract.validateShellCatalog;
