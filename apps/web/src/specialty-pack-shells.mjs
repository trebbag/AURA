import { createStaticModuleShellContract } from './static-module-shells.mjs';

const specialtyPackContract = createStaticModuleShellContract({
  moduleId: 'M31',
  moduleLabel: 'Specialty Pack',
  sourceStatus: 'source-specified-static-specialty-pack-shell',
  screenIds: Object.freeze([
    "M31-S01",
    "M31-S02",
    "M31-S03",
    "M31-S04",
    "M31-S05"
  ]),
  tableNamePattern: /^aura\.m31_/u,
  expectedRbacGrantCount: 0,
  expectedTestCount: 0,
  disabledBehaviorSummary:
    "Specialty pack install, enablement, workflow creation, fixture execution, rule bundle activation, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.",
  disabledSafetyFlags: Object.freeze([
    "installsSpecialtyPacks",
    "enablesSpecialtyPacks",
    "createsSpecialtyWorkflows",
    "executesSpecialtyFixtures",
    "activatesRuleBundles",
    "deploysSpecialtyPacks"
  ]),
  sourceArtifacts: Object.freeze([
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M31",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M31",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M31",
    "docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M31",
    "docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M31",
    "docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M31",
    "docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M31",
    "docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M31",
    "docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M31",
    "docs/generated/spec-index.md",
    "docs/generated/build-ledger.md#Spree-108-147"
  ]),
  guardrails: Object.freeze([
    "Do not install specialty packs, enable specialty packs, create specialty workflows, execute fixtures, activate rule bundles, or deploy specialty packs from this shell.",
    "Do not update specialty packs, workflows, UI packs, metric mappings, deployment simulations, audit records, events, workflow state, or writeback targets from this shell.",
    "Do not call M31 OpenAPI endpoints, specialty systems, payer systems, EHR/PM systems, rules engines, databases, event buses, workflow engines, model gateways, or external integrations from this shell.",
    "Do not implement RBAC enforcement, ABAC decisions, specialty workflow execution, specialty automation, audit behavior, workflow routing, or product behavior in this static shell.",
    "Future Specialty Pack runtime work must define source-backed specialty pack requirements, SME/compliance review, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation."
  ]),
  dataRequirements: Object.freeze([
    "Specialty Pack shell metadata is limited to source-backed M31 screens, routes, OpenAPI operation IDs, canonical event names, database object names, and backlog IDs; generated RBAC and test references are currently zero for this module.",
    "Future specialty pack, workflow, UI pack, metric, RCM mapping, fixture, deployment, and rule-bundle data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.",
    "This shell does not call APIs, install packs, enable packs, execute fixtures, activate rules, persist audit records, emit events, route workflows, or write back."
  ])
});

export const specialtyPackShellSafety = specialtyPackContract.safety;
export const specialtyPackStaticBoundary = specialtyPackContract.staticBoundary;
export const specialtyPackStateKeys = specialtyPackContract.stateKeys;
export const specialtyPackScreenShells = specialtyPackContract.screenShells;
export const specialtyPackShellsByScreenId = specialtyPackContract.shellsByScreenId;
export const specialtyPackShellsByRoute = specialtyPackContract.shellsByRoute;
export const specialtyPackRuntimeRoutes = specialtyPackContract.runtimeRoutes;
export const specialtyPackRuntimeRoutesBySlug = specialtyPackContract.runtimeRoutesBySlug;
export const specialtyPackShellCatalog = specialtyPackContract.shellCatalog;
export const getSpecialtyPackScreenShell = specialtyPackContract.getScreenShell;
export const getSpecialtyPackRouteShell = specialtyPackContract.getRouteShell;
export const getSpecialtyPackRouteShellBySlug = specialtyPackContract.getRouteShellBySlug;
export const getSpecialtyPackShellsForState = specialtyPackContract.getShellsForState;
export const renderSpecialtyPackShell = specialtyPackContract.renderShell;
export const validateSpecialtyPackShellCatalog = specialtyPackContract.validateShellCatalog;
