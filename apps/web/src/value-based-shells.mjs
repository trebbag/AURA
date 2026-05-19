import { createStaticModuleShellContract } from './static-module-shells.mjs';

const valueBasedContract = createStaticModuleShellContract({
  moduleId: 'M33',
  moduleLabel: 'Value-Based Contract',
  sourceStatus: 'source-specified-static-value-based-shell',
  screenIds: Object.freeze([
    "M33-S01",
    "M33-S02",
    "M33-S03",
    "M33-S04",
    "M33-S05"
  ]),
  tableNamePattern: /^aura\.m33_/u,
  expectedRbacGrantCount: 0,
  expectedTestCount: 0,
  disabledBehaviorSummary:
    "Contract import, attribution updates, risk adjustment action, quality gap closure, payer export, incentive modeling execution, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.",
  disabledSafetyFlags: Object.freeze([
    "importsContracts",
    "updatesAttribution",
    "performsRiskAdjustmentActions",
    "closesQualityGaps",
    "exportsPayerFiles",
    "modelsIncentives"
  ]),
  sourceArtifacts: Object.freeze([
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M33",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M33",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M33",
    "docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M33",
    "docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M33",
    "docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M33",
    "docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M33",
    "docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M33",
    "docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M33",
    "docs/generated/spec-index.md",
    "docs/generated/build-ledger.md#Spree-108-147"
  ]),
  guardrails: Object.freeze([
    "Do not import contracts, update attribution, perform risk adjustment actions, close quality gaps, export payer files, or execute incentive modeling from this shell.",
    "Do not update value-based contracts, attribution records, gap files, measures, risk evidence, incentive models, audit records, events, workflow state, or writeback targets from this shell.",
    "Do not call M33 OpenAPI endpoints, payer systems, quality systems, EHR/PM systems, analytics warehouses, databases, event buses, workflow engines, model gateways, or external integrations from this shell.",
    "Do not implement RBAC enforcement, ABAC decisions, payer action, risk adjustment action, quality closure, audit behavior, workflow routing, or product behavior in this static shell.",
    "Future Value-Based Contract runtime work must define source-backed contract rules, clinical review, compliance review, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation."
  ]),
  dataRequirements: Object.freeze([
    "Value-Based Contract shell metadata is limited to source-backed M33 screens, routes, OpenAPI operation IDs, canonical event names, database object names, and backlog IDs; generated RBAC and test references are currently zero for this module.",
    "Future contract, attribution, gap-file, measure, risk-evidence, payer, incentive, and quality data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.",
    "This shell does not call APIs, import contracts, update attribution, close gaps, export payer files, persist audit records, emit events, route workflows, or write back."
  ])
});

export const valueBasedShellSafety = valueBasedContract.safety;
export const valueBasedStaticBoundary = valueBasedContract.staticBoundary;
export const valueBasedStateKeys = valueBasedContract.stateKeys;
export const valueBasedScreenShells = valueBasedContract.screenShells;
export const valueBasedShellsByScreenId = valueBasedContract.shellsByScreenId;
export const valueBasedShellsByRoute = valueBasedContract.shellsByRoute;
export const valueBasedRuntimeRoutes = valueBasedContract.runtimeRoutes;
export const valueBasedRuntimeRoutesBySlug = valueBasedContract.runtimeRoutesBySlug;
export const valueBasedShellCatalog = valueBasedContract.shellCatalog;
export const getValueBasedScreenShell = valueBasedContract.getScreenShell;
export const getValueBasedRouteShell = valueBasedContract.getRouteShell;
export const getValueBasedRouteShellBySlug = valueBasedContract.getRouteShellBySlug;
export const getValueBasedShellsForState = valueBasedContract.getShellsForState;
export const renderValueBasedShell = valueBasedContract.renderShell;
export const validateValueBasedShellCatalog = valueBasedContract.validateShellCatalog;
