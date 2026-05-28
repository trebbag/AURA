import { createStaticModuleShellContract } from './static-module-shells.mjs';

const dataContract = createStaticModuleShellContract({
  moduleId: 'M26',
  moduleLabel: 'Data',
  sourceStatus: 'source-specified-static-data-shell',
  screenIds: Object.freeze([
    "M26-S01",
    "M26-S02",
    "M26-S03",
    "M26-S04",
    "M26-S05"
  ]),
  tableNamePattern: /^aura\.m26_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    "Database access, data quality jobs, graph mutation, search/vector indexing, retention execution, warehouse loading, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.",
  disabledSafetyFlags: Object.freeze([
    "accessesDatabases",
    "runsDataQualityJobs",
    "mutatesKnowledgeGraph",
    "updatesSearchIndexes",
    "executesRetentionPolicies",
    "loadsWarehouses"
  ]),
  sourceArtifacts: Object.freeze([
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M26",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M26",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M26",
    "docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M26",
    "docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M26",
    "docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M26",
    "docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M26",
    "docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M26",
    "docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M26",
    "docs/generated/spec-index.md",
    "docs/generated/build-ledger.md#Spree-108-147"
  ]),
  guardrails: Object.freeze([
    "Do not access databases, run data quality jobs, mutate knowledge graph records, update search or vector indexes, execute retention policies, or load warehouses from this shell.",
    "Do not update canonical entities, graph nodes, graph edges, indexes, retention policy records, data quality issues, audit records, events, workflow state, or writeback targets from this shell.",
    "Do not call M26 OpenAPI endpoints, operational databases, warehouses, search services, vector stores, storage accounts, event buses, workflow engines, model gateways, or external integrations from this shell.",
    "Do not implement RBAC enforcement, ABAC decisions, data persistence, retention execution, audit behavior, workflow routing, or product behavior in this static shell.",
    "Future Data runtime work must define source-backed storage boundaries, tenant isolation, retention/redaction rules, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation."
  ]),
  dataRequirements: Object.freeze([
    "Data shell metadata is limited to source-backed M26 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.",
    "Future canonical entity, graph, search, vector, retention, lineage, quality, warehouse, and export data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.",
    "This shell does not call APIs, access databases, mutate graph state, index data, execute retention, persist audit records, emit events, route workflows, or write back."
  ])
});

export const dataShellSafety = dataContract.safety;
export const dataStaticBoundary = dataContract.staticBoundary;
export const dataStateKeys = dataContract.stateKeys;
export const dataScreenShells = dataContract.screenShells;
export const dataShellsByScreenId = dataContract.shellsByScreenId;
export const dataShellsByRoute = dataContract.shellsByRoute;
export const dataRuntimeRoutes = dataContract.runtimeRoutes;
export const dataRuntimeRoutesBySlug = dataContract.runtimeRoutesBySlug;
export const dataShellCatalog = dataContract.shellCatalog;
export const getDataScreenShell = dataContract.getScreenShell;
export const getDataRouteShell = dataContract.getRouteShell;
export const getDataRouteShellBySlug = dataContract.getRouteShellBySlug;
export const getDataShellsForState = dataContract.getShellsForState;
export const renderDataShell = dataContract.renderShell;
export const validateDataShellCatalog = dataContract.validateShellCatalog;
