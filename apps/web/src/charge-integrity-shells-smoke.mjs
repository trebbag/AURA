import {
  chargeIntegrityRuntimeRoutes,
  chargeIntegrityScreenShells,
  chargeIntegrityShellCatalog,
  chargeIntegrityShellSafety,
  chargeIntegrityStateKeys,
  chargeIntegrityStaticBoundary,
  getChargeIntegrityRouteShell,
  getChargeIntegrityRouteShellBySlug,
  getChargeIntegrityScreenShell,
  getChargeIntegrityShellsForState,
  renderChargeIntegrityShell,
  validateChargeIntegrityShellCatalog
} from './charge-integrity-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M21',
  label: 'Charge Integrity',
  expectedRoutes: Object.freeze([
    '/app/m21/claimguard-prebill-board',
    '/app/m21/charge-candidate-queue',
    '/app/m21/documentation-gap-panel',
    '/app/m21/risk-adjustment-evidence-viewer',
    '/app/m21/denial-learning-console'
  ]),
  expectedOperations: Object.freeze(['getApiV61M21Health', 'postApiV61M21ActionsValidate', 'postApiV61M21ActionsApprove']),
  expectedEventNames: Object.freeze([
    'charge.candidate.created',
    'claim.readiness.scored',
    'documentation.hold.created',
    'coding.review.completed',
    'denial.rootcause.logged'
  ]),
  expectedDbObjects: Object.freeze(['aura.m21_charge_candidate', 'aura.m21_claim_readiness_score', 'aura.m21_denial_case']),
  expectedTestRefs: Object.freeze(['M21_ui_core_behavior', 'M21_event_contract_core_behavior']),
  expectedBacklogIds: Object.freeze(['M21-E1', 'M21-E5']),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    'scoresClaimReadiness',
    'createsChargeCandidates',
    'createsDocumentationHolds',
    'performsCodingReview',
    'evaluatesRiskAdjustmentEvidence',
    'logsDenialRootCause',
    'submitsClaims'
  ]),
  getRouteShell: getChargeIntegrityRouteShell,
  getRouteShellBySlug: getChargeIntegrityRouteShellBySlug,
  getScreenShell: getChargeIntegrityScreenShell,
  getShellsForState: getChargeIntegrityShellsForState,
  renderShell: renderChargeIntegrityShell,
  runtimeRoutes: chargeIntegrityRuntimeRoutes,
  safety: chargeIntegrityShellSafety,
  screenShells: chargeIntegrityScreenShells,
  shellCatalog: chargeIntegrityShellCatalog,
  stateKeys: chargeIntegrityStateKeys,
  staticBoundary: chargeIntegrityStaticBoundary,
  validateShellCatalog: validateChargeIntegrityShellCatalog
});

