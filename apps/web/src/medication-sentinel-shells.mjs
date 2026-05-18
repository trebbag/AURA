import { createStaticModuleShellContract } from './static-module-shells.mjs';

const medicationSentinelContract = createStaticModuleShellContract({
  moduleId: 'M10',
  moduleLabel: 'Medication Sentinel',
  sourceStatus: 'source-specified-static-medication-sentinel-shell',
  screenIds: Object.freeze(['M10-S01', 'M10-S02', 'M10-S03', 'M10-S04', 'M10-S05']),
  tableNamePattern: /^aura\.m10_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    'Medication reconciliation, discrepancy creation, adherence-risk detection, formulary barrier action, PDMP workflow tracking, refill synchronization, pharmacy calls, orders, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.',
  disabledSafetyFlags: Object.freeze([
    'performsMedicationReconciliation',
    'createsMedicationDiscrepancies',
    'detectsAdherenceRisk',
    'checksFormularyBarriers',
    'tracksPdmpWorkflow',
    'synchronizesRefills',
    'callsPharmacies'
  ]),
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M10',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M10',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M10',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M10',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M10',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M10',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M10',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M10',
    'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M10',
    'docs/generated/build-ledger.md#Spree-67-86'
  ]),
  guardrails: Object.freeze([
    'Do not reconcile medications, create discrepancies, detect adherence risk, check formulary barriers, run PDMP workflows, synchronize refills, call pharmacies, or place orders from this shell.',
    'Do not update medication profiles, fill histories, adherence signals, formulary checks, pharmacy tasks, audit records, events, workflow state, patient messages, or writeback targets from this shell.',
    'Do not call M10 OpenAPI endpoints, pharmacy systems, PDMP systems, EHR/PM systems, payer systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.',
    'Do not implement RBAC enforcement, ABAC decisions, clinical medication decisions, order behavior, audit behavior, workflow routing, or product behavior in this static shell.',
    'Future Medication Sentinel runtime work must define source-backed medication safety rules, pharmacy/PDMP boundaries, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.'
  ]),
  dataRequirements: Object.freeze([
    'Medication Sentinel shell metadata is limited to source-backed M10 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.',
    'Future medication, fill-history, discrepancy, adherence, formulary, PDMP, refill, and pharmacy data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.',
    'This shell does not call APIs, reconcile medications, create medication tasks, check formulary status, call pharmacies, place orders, persist audit records, emit events, route workflows, or write back.'
  ])
});

export const medicationSentinelShellSafety = medicationSentinelContract.safety;
export const medicationSentinelStaticBoundary = medicationSentinelContract.staticBoundary;
export const medicationSentinelStateKeys = medicationSentinelContract.stateKeys;
export const medicationSentinelScreenShells = medicationSentinelContract.screenShells;
export const medicationSentinelShellsByScreenId = medicationSentinelContract.shellsByScreenId;
export const medicationSentinelShellsByRoute = medicationSentinelContract.shellsByRoute;
export const medicationSentinelRuntimeRoutes = medicationSentinelContract.runtimeRoutes;
export const medicationSentinelRuntimeRoutesBySlug = medicationSentinelContract.runtimeRoutesBySlug;
export const medicationSentinelShellCatalog = medicationSentinelContract.shellCatalog;
export const getMedicationSentinelScreenShell = medicationSentinelContract.getScreenShell;
export const getMedicationSentinelRouteShell = medicationSentinelContract.getRouteShell;
export const getMedicationSentinelRouteShellBySlug = medicationSentinelContract.getRouteShellBySlug;
export const getMedicationSentinelShellsForState = medicationSentinelContract.getShellsForState;
export const renderMedicationSentinelShell = medicationSentinelContract.renderShell;
export const validateMedicationSentinelShellCatalog = medicationSentinelContract.validateShellCatalog;

