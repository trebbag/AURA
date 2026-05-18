import { createStaticModuleShellContract } from './static-module-shells.mjs';

const authContract = createStaticModuleShellContract({
  moduleId: 'M12',
  moduleLabel: 'Auth',
  sourceStatus: 'source-specified-static-auth-shell',
  screenIds: Object.freeze(['M12-S01', 'M12-S02', 'M12-S03', 'M12-S04', 'M12-S05']),
  tableNamePattern: /^aura\.m12_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    'Payer-rule evaluation, authorization submission, payer decision ingestion, referral routing, medical-necessity checking, denial-prevention action, payer calls, billing behavior, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.',
  disabledSafetyFlags: Object.freeze([
    'evaluatesPayerRules',
    'submitsAuthorizations',
    'ingestsPayerDecisions',
    'routesReferrals',
    'checksMedicalNecessity',
    'updatesDenialRules',
    'callsPayerSystems'
  ]),
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M12',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M12',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M12',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M12',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M12',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M12',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M12',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M12',
    'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M12',
    'docs/generated/build-ledger.md#Spree-67-86'
  ]),
  guardrails: Object.freeze([
    'Do not evaluate payer rules, submit authorizations, ingest payer decisions, route referrals, decide medical necessity, update denial rules, call payer systems, or perform billing behavior from this shell.',
    'Do not update payer rules, authorization requests, referral requests, medical-necessity checks, payer decisions, appeals, denial root causes, audit records, events, workflow state, patient messages, or writeback targets from this shell.',
    'Do not call M12 OpenAPI endpoints, payer systems, EHR/PM systems, clearinghouses, databases, event buses, workflow engines, model gateways, or external integrations from this shell.',
    'Do not implement RBAC enforcement, ABAC decisions, payer decisions, medical-necessity decisions, billing decisions, denial-prevention decisions, audit behavior, workflow routing, or product behavior in this static shell.',
    'Future Auth runtime work must define source-backed payer rules, referral/authorization safety boundaries, medical-necessity human review, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.'
  ]),
  dataRequirements: Object.freeze([
    'Auth shell metadata is limited to source-backed M12 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.',
    'Future payer-rule, authorization, referral, medical-necessity, payer-decision, appeal, and denial-prevention data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.',
    'This shell does not call APIs, submit authorizations, call payers, evaluate medical necessity, route referrals, perform billing actions, persist audit records, emit events, route workflows, or write back.'
  ])
});

export const authShellSafety = authContract.safety;
export const authStaticBoundary = authContract.staticBoundary;
export const authStateKeys = authContract.stateKeys;
export const authScreenShells = authContract.screenShells;
export const authShellsByScreenId = authContract.shellsByScreenId;
export const authShellsByRoute = authContract.shellsByRoute;
export const authRuntimeRoutes = authContract.runtimeRoutes;
export const authRuntimeRoutesBySlug = authContract.runtimeRoutesBySlug;
export const authShellCatalog = authContract.shellCatalog;
export const getAuthScreenShell = authContract.getScreenShell;
export const getAuthRouteShell = authContract.getRouteShell;
export const getAuthRouteShellBySlug = authContract.getRouteShellBySlug;
export const getAuthShellsForState = authContract.getShellsForState;
export const renderAuthShell = authContract.renderShell;
export const validateAuthShellCatalog = authContract.validateShellCatalog;

