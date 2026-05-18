import { createStaticModuleShellContract } from './static-module-shells.mjs';

const patientConciergeContract = createStaticModuleShellContract({
  moduleId: 'M18',
  moduleLabel: 'Patient Concierge',
  sourceStatus: 'source-specified-static-patient-concierge-shell',
  screenIds: Object.freeze(['M18-S01', 'M18-S02', 'M18-S03', 'M18-S04', 'M18-S05']),
  tableNamePattern: /^aura\.m18_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    'Patient message sending, reply processing, campaign sending, form completion, wait-time updates, financial messaging, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.',
  disabledSafetyFlags: Object.freeze([
    'sendsPatientMessages',
    'processesPatientReplies',
    'launchesSmsWebCampaigns',
    'completesDigitalForms',
    'sendsWaitUpdates',
    'sendsFinancialMessages'
  ]),
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M18',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M18',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M18',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M18',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M18',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M18',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M18',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M18',
    'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M18',
    'docs/generated/build-ledger.md#Spree-87-106'
  ]),
  guardrails: Object.freeze([
    'Do not send patient messages, launch SMS/web campaigns, process replies, complete forms, send wait updates, send financial messages, or create patient-facing content from this shell.',
    'Do not update message threads, form sessions, patient instructions, wait updates, digital barriers, audit records, events, workflow state, patient portals, or writeback targets from this shell.',
    'Do not call M18 OpenAPI endpoints, SMS systems, patient portals, EHR/PM systems, payment systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.',
    'Do not implement RBAC enforcement, ABAC decisions, patient communication behavior, financial messaging behavior, audit behavior, workflow routing, or product behavior in this static shell.',
    'Future Patient Concierge runtime work must define source-backed consent, communication, privacy, financial-message safety, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.'
  ]),
  dataRequirements: Object.freeze([
    'Patient Concierge shell metadata is limited to source-backed M18 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.',
    'Future patient communication, form, wait-time, preference, digital-barrier, and financial-message data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.',
    'This shell does not call APIs, send messages, process replies, launch campaigns, complete forms, persist audit records, emit events, route workflows, or write back.'
  ])
});

export const patientConciergeShellSafety = patientConciergeContract.safety;
export const patientConciergeStaticBoundary = patientConciergeContract.staticBoundary;
export const patientConciergeStateKeys = patientConciergeContract.stateKeys;
export const patientConciergeScreenShells = patientConciergeContract.screenShells;
export const patientConciergeShellsByScreenId = patientConciergeContract.shellsByScreenId;
export const patientConciergeShellsByRoute = patientConciergeContract.shellsByRoute;
export const patientConciergeRuntimeRoutes = patientConciergeContract.runtimeRoutes;
export const patientConciergeRuntimeRoutesBySlug = patientConciergeContract.runtimeRoutesBySlug;
export const patientConciergeShellCatalog = patientConciergeContract.shellCatalog;
export const getPatientConciergeScreenShell = patientConciergeContract.getScreenShell;
export const getPatientConciergeRouteShell = patientConciergeContract.getRouteShell;
export const getPatientConciergeRouteShellBySlug = patientConciergeContract.getRouteShellBySlug;
export const getPatientConciergeShellsForState = patientConciergeContract.getShellsForState;
export const renderPatientConciergeShell = patientConciergeContract.renderShell;
export const validatePatientConciergeShellCatalog = patientConciergeContract.validateShellCatalog;

