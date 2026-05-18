import { createStaticModuleShellContract } from './static-module-shells.mjs';

const recordsContract = createStaticModuleShellContract({
  moduleId: 'M09',
  moduleLabel: 'Records',
  sourceStatus: 'source-specified-static-records-shell',
  screenIds: Object.freeze(['M09-S01', 'M09-S02', 'M09-S03', 'M09-S04', 'M09-S05']),
  tableNamePattern: /^aura\.m09_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    'External record retrieval, ADT ingestion, document summarization, missing-data task mutation, urgent-result flagging, source summary verification, HIE calls, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.',
  disabledSafetyFlags: Object.freeze([
    'requestsExternalRecords',
    'ingestsAdtEvents',
    'summarizesOutsideDocuments',
    'flagsUrgentResults',
    'verifiesSourceSummaries',
    'callsHieNetworks'
  ]),
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M09',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M09',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M09',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M09',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M09',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M09',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M09',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M09',
    'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M09',
    'docs/generated/build-ledger.md#Spree-67-86'
  ]),
  guardrails: Object.freeze([
    'Do not request external records, ingest ADT events, summarize outside documents, flag urgent results, verify source summaries, or resolve missing data from this shell.',
    'Do not update record requests, diagnostic results, missing-record tasks, source summaries, audit records, events, workflow state, patient messages, or writeback targets from this shell.',
    'Do not call M09 OpenAPI endpoints, HIE networks, EHR/PM systems, diagnostic interfaces, databases, event buses, workflow engines, model gateways, or external integrations from this shell.',
    'Do not implement RBAC enforcement, ABAC decisions, clinical result decisions, document summarization, audit behavior, workflow routing, or product behavior in this static shell.',
    'Future Records runtime work must define source-backed retrieval rules, provenance rules, urgent-result safety handling, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.'
  ]),
  dataRequirements: Object.freeze([
    'Records shell metadata is limited to source-backed M09 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.',
    'Future external record, ADT, diagnostic, missing-data, and source-provenance data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.',
    'This shell does not call APIs, retrieve records, ingest ADT, summarize documents, flag urgent results, persist audit records, emit events, route workflows, or write back.'
  ])
});

export const recordsShellSafety = recordsContract.safety;
export const recordsStaticBoundary = recordsContract.staticBoundary;
export const recordsStateKeys = recordsContract.stateKeys;
export const recordsScreenShells = recordsContract.screenShells;
export const recordsShellsByScreenId = recordsContract.shellsByScreenId;
export const recordsShellsByRoute = recordsContract.shellsByRoute;
export const recordsRuntimeRoutes = recordsContract.runtimeRoutes;
export const recordsRuntimeRoutesBySlug = recordsContract.runtimeRoutesBySlug;
export const recordsShellCatalog = recordsContract.shellCatalog;
export const getRecordsScreenShell = recordsContract.getScreenShell;
export const getRecordsRouteShell = recordsContract.getRouteShell;
export const getRecordsRouteShellBySlug = recordsContract.getRouteShellBySlug;
export const getRecordsShellsForState = recordsContract.getShellsForState;
export const renderRecordsShell = recordsContract.renderShell;
export const validateRecordsShellCatalog = recordsContract.validateShellCatalog;

