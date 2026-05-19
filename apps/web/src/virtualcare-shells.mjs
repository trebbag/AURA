import { createStaticModuleShellContract } from './static-module-shells.mjs';

const virtualCareContract = createStaticModuleShellContract({
  moduleId: 'M27',
  moduleLabel: 'VirtualCare',
  sourceStatus: 'source-specified-static-virtualcare-shell',
  screenIds: Object.freeze([
    "M27-S01",
    "M27-S02",
    "M27-S03",
    "M27-S04",
    "M27-S05"
  ]),
  tableNamePattern: /^aura\.m27_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    "Telehealth launch, virtual rooming completion, RPM/RTM ingestion, device actions, patient messaging, escalation routing, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.",
  disabledSafetyFlags: Object.freeze([
    "launchesTelehealth",
    "completesVirtualRooming",
    "ingestsRemoteReadings",
    "assignsRemoteDevices",
    "sendsPatientMessages",
    "routesRemoteEscalations"
  ]),
  sourceArtifacts: Object.freeze([
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M27",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M27",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M27",
    "docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M27",
    "docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M27",
    "docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M27",
    "docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M27",
    "docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M27",
    "docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M27",
    "docs/generated/spec-index.md",
    "docs/generated/build-ledger.md#Spree-108-147"
  ]),
  guardrails: Object.freeze([
    "Do not launch telehealth, complete virtual rooming, ingest RPM or RTM readings, assign remote devices, send patient messages, or route remote escalations from this shell.",
    "Do not update telehealth sessions, virtual rooming checklists, remote devices, readings, alert thresholds, RPM episodes, audit records, events, workflow state, or writeback targets from this shell.",
    "Do not call M27 OpenAPI endpoints, video platforms, device platforms, messaging systems, EHR/PM systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.",
    "Do not implement RBAC enforcement, ABAC decisions, telehealth eligibility, remote monitoring decisions, patient communication, audit behavior, workflow routing, or product behavior in this static shell.",
    "Future VirtualCare runtime work must define source-backed consent, safety escalation, device, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation."
  ]),
  dataRequirements: Object.freeze([
    "VirtualCare shell metadata is limited to source-backed M27 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.",
    "Future telehealth, virtual rooming, RPM/RTM, device, alert, escalation, and patient communication data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.",
    "This shell does not call APIs, launch telehealth, ingest remote readings, send messages, persist audit records, emit events, route workflows, or write back."
  ])
});

export const virtualCareShellSafety = virtualCareContract.safety;
export const virtualCareStaticBoundary = virtualCareContract.staticBoundary;
export const virtualCareStateKeys = virtualCareContract.stateKeys;
export const virtualCareScreenShells = virtualCareContract.screenShells;
export const virtualCareShellsByScreenId = virtualCareContract.shellsByScreenId;
export const virtualCareShellsByRoute = virtualCareContract.shellsByRoute;
export const virtualCareRuntimeRoutes = virtualCareContract.runtimeRoutes;
export const virtualCareRuntimeRoutesBySlug = virtualCareContract.runtimeRoutesBySlug;
export const virtualCareShellCatalog = virtualCareContract.shellCatalog;
export const getVirtualCareScreenShell = virtualCareContract.getScreenShell;
export const getVirtualCareRouteShell = virtualCareContract.getRouteShell;
export const getVirtualCareRouteShellBySlug = virtualCareContract.getRouteShellBySlug;
export const getVirtualCareShellsForState = virtualCareContract.getShellsForState;
export const renderVirtualCareShell = virtualCareContract.renderShell;
export const validateVirtualCareShellCatalog = virtualCareContract.validateShellCatalog;
