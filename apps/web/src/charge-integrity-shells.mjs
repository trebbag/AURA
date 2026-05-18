import { createStaticModuleShellContract } from './static-module-shells.mjs';

const chargeIntegrityContract = createStaticModuleShellContract({
  moduleId: 'M21',
  moduleLabel: 'Charge Integrity',
  sourceStatus: 'source-specified-static-charge-integrity-shell',
  screenIds: Object.freeze(['M21-S01', 'M21-S02', 'M21-S03', 'M21-S04', 'M21-S05']),
  tableNamePattern: /^aura\.m21_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    'Claim readiness scoring, charge candidate creation, documentation holds, coding review, risk-adjustment evidence decisions, denial learning, claim submission, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.',
  disabledSafetyFlags: Object.freeze([
    'scoresClaimReadiness',
    'createsChargeCandidates',
    'createsDocumentationHolds',
    'performsCodingReview',
    'evaluatesRiskAdjustmentEvidence',
    'logsDenialRootCause',
    'submitsClaims'
  ]),
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M21',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M21',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M21',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M21',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M21',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M21',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M21',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M21',
    'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M21',
    'docs/generated/build-ledger.md#Spree-87-106'
  ]),
  guardrails: Object.freeze([
    'Do not score claim readiness, create charge candidates, create documentation holds, complete coding review, decide risk-adjustment evidence, log denial root cause, submit claims, or finalize billing from this shell.',
    'Do not update charge candidates, claim readiness scores, documentation holds, modifier prompts, coding reviews, denial cases, denial fixes, audit records, events, workflow state, or writeback targets from this shell.',
    'Do not call M21 OpenAPI endpoints, EHR/PM systems, clearinghouses, payer systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.',
    'Do not implement RBAC enforcement, ABAC decisions, coding decisions, charge decisions, claim decisions, risk-adjustment decisions, audit behavior, workflow routing, or product behavior in this static shell.',
    'Future Charge Integrity runtime work must define source-backed billing safety rules, human review, audit payloads, RBAC/ABAC, idempotency, failure handling, and revenue-compliance safety tests before implementation.'
  ]),
  dataRequirements: Object.freeze([
    'Charge Integrity shell metadata is limited to source-backed M21 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.',
    'Future charge, claim-readiness, documentation, coding, risk-adjustment, denial, and payer data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.',
    'This shell does not call APIs, create charges, score claims, complete coding, submit claims, persist audit records, emit events, route workflows, or write back.'
  ])
});

export const chargeIntegrityShellSafety = chargeIntegrityContract.safety;
export const chargeIntegrityStaticBoundary = chargeIntegrityContract.staticBoundary;
export const chargeIntegrityStateKeys = chargeIntegrityContract.stateKeys;
export const chargeIntegrityScreenShells = chargeIntegrityContract.screenShells;
export const chargeIntegrityShellsByScreenId = chargeIntegrityContract.shellsByScreenId;
export const chargeIntegrityShellsByRoute = chargeIntegrityContract.shellsByRoute;
export const chargeIntegrityRuntimeRoutes = chargeIntegrityContract.runtimeRoutes;
export const chargeIntegrityRuntimeRoutesBySlug = chargeIntegrityContract.runtimeRoutesBySlug;
export const chargeIntegrityShellCatalog = chargeIntegrityContract.shellCatalog;
export const getChargeIntegrityScreenShell = chargeIntegrityContract.getScreenShell;
export const getChargeIntegrityRouteShell = chargeIntegrityContract.getRouteShell;
export const getChargeIntegrityRouteShellBySlug = chargeIntegrityContract.getRouteShellBySlug;
export const getChargeIntegrityShellsForState = chargeIntegrityContract.getShellsForState;
export const renderChargeIntegrityShell = chargeIntegrityContract.renderShell;
export const validateChargeIntegrityShellCatalog = chargeIntegrityContract.validateShellCatalog;

