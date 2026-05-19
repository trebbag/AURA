import { createStaticModuleShellContract } from './static-module-shells.mjs';

const governContract = createStaticModuleShellContract({
  moduleId: 'M24',
  moduleLabel: 'Govern',
  sourceStatus: 'source-specified-static-govern-shell',
  screenIds: Object.freeze([
    "M24-S01",
    "M24-S02",
    "M24-S03",
    "M24-S04",
    "M24-S05"
  ]),
  tableNamePattern: /^aura\.m24_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    "AI governance execution, model registry mutation, drift or bias evaluation, evidence pack generation, regulatory conclusions, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.",
  disabledSafetyFlags: Object.freeze([
    "executesModelGovernance",
    "mutatesModelRegistry",
    "evaluatesBiasDrift",
    "generatesEvidencePacks",
    "makesRegulatoryConclusions",
    "logsAiIncidents"
  ]),
  sourceArtifacts: Object.freeze([
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M24",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M24",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M24",
    "docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M24",
    "docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M24",
    "docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M24",
    "docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M24",
    "docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M24",
    "docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M24",
    "docs/generated/spec-index.md",
    "docs/generated/build-ledger.md#Spree-108-147"
  ]),
  guardrails: Object.freeze([
    "Do not execute model governance, mutate model registry records, evaluate bias or drift, generate evidence packs, log AI incidents, or make regulatory conclusions from this shell.",
    "Do not update model cards, risk assessments, DSI records, evaluation metrics, bias tests, drift signals, audit records, events, workflow state, or writeback targets from this shell.",
    "Do not call M24 OpenAPI endpoints, AI/model services, compliance systems, databases, event buses, workflow engines, EHR/PM systems, or external integrations from this shell.",
    "Do not implement RBAC enforcement, ABAC decisions, AI governance execution, regulatory conclusions, audit behavior, workflow routing, or product behavior in this static shell.",
    "Future Govern runtime work must define source-backed model-risk rules, human review, audit payloads, RBAC/ABAC, idempotency, failure handling, and AI safety tests before implementation."
  ]),
  dataRequirements: Object.freeze([
    "Govern shell metadata is limited to source-backed M24 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.",
    "Future AI governance, model registry, drift, bias, incident, and compliance data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.",
    "This shell does not call APIs, evaluate AI outputs, generate evidence packs, persist audit records, emit events, route workflows, or write back."
  ])
});

export const governShellSafety = governContract.safety;
export const governStaticBoundary = governContract.staticBoundary;
export const governStateKeys = governContract.stateKeys;
export const governScreenShells = governContract.screenShells;
export const governShellsByScreenId = governContract.shellsByScreenId;
export const governShellsByRoute = governContract.shellsByRoute;
export const governRuntimeRoutes = governContract.runtimeRoutes;
export const governRuntimeRoutesBySlug = governContract.runtimeRoutesBySlug;
export const governShellCatalog = governContract.shellCatalog;
export const getGovernScreenShell = governContract.getScreenShell;
export const getGovernRouteShell = governContract.getRouteShell;
export const getGovernRouteShellBySlug = governContract.getRouteShellBySlug;
export const getGovernShellsForState = governContract.getShellsForState;
export const renderGovernShell = governContract.renderShell;
export const validateGovernShellCatalog = governContract.validateShellCatalog;
