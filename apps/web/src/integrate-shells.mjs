import { createStaticModuleShellContract } from './static-module-shells.mjs';

const integrateContract = createStaticModuleShellContract({
  moduleId: 'M25',
  moduleLabel: 'Integrate',
  sourceStatus: 'source-specified-static-integrate-shell',
  screenIds: Object.freeze([
    "M25-S01",
    "M25-S02",
    "M25-S03",
    "M25-S04",
    "M25-S05"
  ]),
  tableNamePattern: /^aura\.m25_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    "FHIR, HL7, X12, RTLS adapter, webhook, replay, writeback, credential, API call, event emission, audit persistence, workflow routing, external integration, and product behavior are disabled.",
  disabledSafetyFlags: Object.freeze([
    "callsFhirApis",
    "processesHl7Messages",
    "processesX12Transactions",
    "callsRtlsAdapters",
    "replaysDeadLetters",
    "performsEhrWriteback",
    "usesCredentials"
  ]),
  sourceArtifacts: Object.freeze([
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M25",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M25",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M25",
    "docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M25",
    "docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M25",
    "docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M25",
    "docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M25",
    "docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M25",
    "docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M25",
    "docs/generated/spec-index.md",
    "docs/generated/build-ledger.md#Spree-108-147"
  ]),
  guardrails: Object.freeze([
    "Do not call FHIR APIs, process HL7 messages, process X12 transactions, call RTLS adapters, replay dead letters, perform EHR writeback, or use credentials from this shell.",
    "Do not update integration connections, adapters, mapping profiles, HL7 messages, X12 transactions, webhook subscriptions, audit records, events, workflow state, or writeback targets from this shell.",
    "Do not call M25 OpenAPI endpoints, EHR/PM systems, payer systems, clearinghouses, RTLS systems, messaging systems, databases, event buses, workflow engines, or external integrations from this shell.",
    "Do not implement RBAC enforcement, ABAC decisions, integration middleware, replay, writeback, audit behavior, workflow routing, or product behavior in this static shell.",
    "Future Integrate runtime work must define source-backed adapter rules, credential boundaries, RBAC/ABAC, audit payloads, idempotency, replay/dead-letter handling, failure handling, and healthcare safety tests before implementation."
  ]),
  dataRequirements: Object.freeze([
    "Integrate shell metadata is limited to source-backed M25 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.",
    "Future integration, mapping, message, transaction, adapter, webhook, replay, and writeback data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.",
    "This shell does not call APIs, process integrations, replay events, persist audit records, emit events, route workflows, or write back."
  ])
});

export const integrateShellSafety = integrateContract.safety;
export const integrateStaticBoundary = integrateContract.staticBoundary;
export const integrateStateKeys = integrateContract.stateKeys;
export const integrateScreenShells = integrateContract.screenShells;
export const integrateShellsByScreenId = integrateContract.shellsByScreenId;
export const integrateShellsByRoute = integrateContract.shellsByRoute;
export const integrateRuntimeRoutes = integrateContract.runtimeRoutes;
export const integrateRuntimeRoutesBySlug = integrateContract.runtimeRoutesBySlug;
export const integrateShellCatalog = integrateContract.shellCatalog;
export const getIntegrateScreenShell = integrateContract.getScreenShell;
export const getIntegrateRouteShell = integrateContract.getRouteShell;
export const getIntegrateRouteShellBySlug = integrateContract.getRouteShellBySlug;
export const getIntegrateShellsForState = integrateContract.getShellsForState;
export const renderIntegrateShell = integrateContract.renderShell;
export const validateIntegrateShellCatalog = integrateContract.validateShellCatalog;
