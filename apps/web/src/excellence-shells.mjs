import { createStaticModuleShellContract } from './static-module-shells.mjs';

const excellenceContract = createStaticModuleShellContract({
  moduleId: 'M29',
  moduleLabel: 'Excellence',
  sourceStatus: 'source-specified-static-excellence-shell',
  screenIds: Object.freeze([
    "M29-S01",
    "M29-S02",
    "M29-S03",
    "M29-S04",
    "M29-S05"
  ]),
  tableNamePattern: /^aura\.m29_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    "Defect creation, root-cause assignment, improvement action creation, training assignment, playbook publishing, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.",
  disabledSafetyFlags: Object.freeze([
    "createsDefects",
    "assignsRootCause",
    "createsImprovementActions",
    "assignsTraining",
    "publishesPlaybooks",
    "routesExcellenceWorkflows"
  ]),
  sourceArtifacts: Object.freeze([
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M29",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M29",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M29",
    "docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M29",
    "docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M29",
    "docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M29",
    "docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M29",
    "docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M29",
    "docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M29",
    "docs/generated/spec-index.md",
    "docs/generated/build-ledger.md#Spree-108-147"
  ]),
  guardrails: Object.freeze([
    "Do not create defects, assign root cause, create improvement actions, assign training, publish playbooks, or route excellence workflows from this shell.",
    "Do not update defects, root causes, corrective actions, training assignments, experiments, audit records, events, workflow state, or writeback targets from this shell.",
    "Do not call M29 OpenAPI endpoints, training systems, quality systems, EHR/PM systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.",
    "Do not implement RBAC enforcement, ABAC decisions, defect workflow execution, training assignment, audit behavior, workflow routing, or product behavior in this static shell.",
    "Future Excellence runtime work must define source-backed defect taxonomy, no-blame workflow, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation."
  ]),
  dataRequirements: Object.freeze([
    "Excellence shell metadata is limited to source-backed M29 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.",
    "Future defect, root-cause, corrective-action, training, experiment, verification, and improvement data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.",
    "This shell does not call APIs, create defects, assign training, route improvements, persist audit records, emit events, route workflows, or write back."
  ])
});

export const excellenceShellSafety = excellenceContract.safety;
export const excellenceStaticBoundary = excellenceContract.staticBoundary;
export const excellenceStateKeys = excellenceContract.stateKeys;
export const excellenceScreenShells = excellenceContract.screenShells;
export const excellenceShellsByScreenId = excellenceContract.shellsByScreenId;
export const excellenceShellsByRoute = excellenceContract.shellsByRoute;
export const excellenceRuntimeRoutes = excellenceContract.runtimeRoutes;
export const excellenceRuntimeRoutesBySlug = excellenceContract.runtimeRoutesBySlug;
export const excellenceShellCatalog = excellenceContract.shellCatalog;
export const getExcellenceScreenShell = excellenceContract.getScreenShell;
export const getExcellenceRouteShell = excellenceContract.getRouteShell;
export const getExcellenceRouteShellBySlug = excellenceContract.getRouteShellBySlug;
export const getExcellenceShellsForState = excellenceContract.getShellsForState;
export const renderExcellenceShell = excellenceContract.renderShell;
export const validateExcellenceShellCatalog = excellenceContract.validateShellCatalog;
