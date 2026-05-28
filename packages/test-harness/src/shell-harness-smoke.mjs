import assert from 'node:assert/strict';

import {
  buildPostSpree277StaticShellQaReport,
  buildPostSpree327ReviewPackagingHarnessReport,
  buildShellHarnessReport,
  buildStaticShellQaEvidenceReport,
  getShellHarnessModule,
  shellHarnessModules,
  shellHarnessSafety,
  validatePostSpree277StaticShellQa,
  validatePostSpree327ReviewPackagingHarness,
  validateShellHarnessCoverage,
  validateStaticShellQaEvidence
} from './index.mjs';

const expectedModuleIds = [
  'M34',
  'M00',
  'M01',
  'M03',
  'M04',
  'M05',
  'M06',
  'M07',
  'M08',
  'M09',
  'M10',
  'M16',
  'M17',
  'M18',
  'M19',
  'M20',
  'M11',
  'M12',
  'M21',
  'M13',
  'M14',
  'M15',
  'M02',
  'M23',
  'M22',
  'M24',
  'M25',
  'M26',
  'M27',
  'M28',
  'M29',
  'M30',
  'M31',
  'M32',
  'M33',
  'M35'
];
const forbiddenKeys = new Set([
  'address',
  'dateOfBirth',
  'dob',
  'email',
  'firstName',
  'lastName',
  'mrn',
  'patientName',
  'phone',
  'ssn'
]);

function assertNoForbiddenKeys(value, path = '$') {
  if (!value || typeof value !== 'object') return;

  for (const [key, nestedValue] of Object.entries(value)) {
    assert(!forbiddenKeys.has(key), `Test harness exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(shellHarnessSafety.syntheticDataOnly, true);
assert.equal(shellHarnessSafety.productBehaviorImplemented, false);
assert.equal(shellHarnessSafety.containsPhi, false);
assert.equal(shellHarnessSafety.containsSecrets, false);
assert.equal(shellHarnessSafety.callsApi, false);
assert.equal(shellHarnessSafety.performsWorkflowRouting, false);
assert.equal(shellHarnessSafety.performsDatabaseAccess, false);
assert.equal(shellHarnessSafety.persistsAuditLog, false);
assert.equal(shellHarnessSafety.performsWriteback, false);
assert.equal(shellHarnessSafety.emitsEvents, false);
assert.equal(shellHarnessSafety.sendsPatientCommunications, false);
assert.equal(shellHarnessSafety.performsClinicalDecisioning, false);
assert.equal(shellHarnessSafety.performsBillingCodingOrClaimActions, false);
assert.equal(shellHarnessSafety.implementsRuntimeBehavior, false);

assert.deepEqual(shellHarnessModules.map((module) => module.moduleId), expectedModuleIds);
assert.equal(getShellHarnessModule('M23')?.label, 'Copilot');
assert.equal(getShellHarnessModule('M04')?.label, 'Work');
assert.equal(getShellHarnessModule('M34')?.expectedRbacGrantCount, 0);
assert.equal(getShellHarnessModule('M34')?.expectedTestCount, 0);
assert.equal(getShellHarnessModule('UNKNOWN'), undefined);

const report = buildShellHarnessReport();
assert.equal(report.sourceHealth.generatedSpecGaps, 0);
assert.equal(report.sourceHealth.productBehaviorImplemented, false);
assert.equal(report.expectedModuleCount, expectedModuleIds.length);
assert.equal(report.expectedScreenCount, expectedModuleIds.length * 5);
assert.equal(report.expectedRouteCount, expectedModuleIds.length * 5);
assert.equal(report.modules.length, expectedModuleIds.length);

for (const moduleReport of report.modules) {
  assert(expectedModuleIds.includes(moduleReport.moduleId), `Unexpected module ${moduleReport.moduleId}`);
  assert.equal(moduleReport.validationOk, true, `${moduleReport.moduleId} catalog validation should pass`);
  assert.equal(moduleReport.generatedSpecGaps, 0, `${moduleReport.moduleId} should keep generated gaps at zero`);
  assert.equal(moduleReport.screenCount, 5, `${moduleReport.moduleId} should expose five shell screens`);
  assert.equal(moduleReport.routeCount, 5, `${moduleReport.moduleId} should expose five runtime routes`);
  assert(moduleReport.operationCount > 0, `${moduleReport.moduleId} should retain operation traceability`);
  assert(moduleReport.eventCount > 0, `${moduleReport.moduleId} should retain event traceability`);
  assert(moduleReport.databaseObjectCount > 0, `${moduleReport.moduleId} should retain database-object traceability`);
  assert.equal(moduleReport.rbacGrantCount, moduleReport.expectedRbacGrantCount, `${moduleReport.moduleId} should match source-backed RBAC traceability`);
  assert.equal(moduleReport.testCount, moduleReport.expectedTestCount, `${moduleReport.moduleId} should match source-backed test traceability`);
  assert.equal(moduleReport.enabledActions.length, 0, `${moduleReport.moduleId} shell actions must stay disabled`);
  assert.equal(moduleReport.enabledRuntimeRoutes.length, 0, `${moduleReport.moduleId} runtime routes must stay disabled`);
  assert.equal(moduleReport.routeContractMismatches.length, 0, `${moduleReport.moduleId} routes must match contracts`);
  assert.equal(moduleReport.screenContractMismatches.length, 0, `${moduleReport.moduleId} screens must match contracts`);
  assert.equal(moduleReport.missingDisabledBoundaryFlags.length, 0, `${moduleReport.moduleId} disabled boundary flags must remain false`);
  assert.equal(moduleReport.productBehaviorImplemented, false, `${moduleReport.moduleId} must not mark product behavior implemented`);
  assert(moduleReport.routes.every((route) => route.startsWith(`/app/${moduleReport.moduleId.toLowerCase()}/`)));
}

const m23Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M23');
assert(m23Report, 'M23 report should be present');
assert(m23Report.routes.includes('/app/m23/copilot-panel'));
assert(m23Report.routes.includes('/app/m23/rag-source-viewer'));

const m34Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M34');
assert(m34Report, 'M34 report should be present');
assert.equal(m34Report.testCount, 0);
assert(m34Report.routes.includes('/app/m34/developer-portal-home'));
assert(m34Report.routes.includes('/app/m34/codex-build-harness-dashboard'));

const m00Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M00');
assert(m00Report, 'M00 report should be present');
assert(m00Report.routes.includes('/app/m00/tenant-setup-wizard'));
assert(m00Report.routes.includes('/app/m00/environment-readiness-board'));

const m01Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M01');
assert(m01Report, 'M01 report should be present');
assert(m01Report.routes.includes('/app/m01/role-builder'));
assert(m01Report.routes.includes('/app/m01/break-glass-console'));

const m03Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M03');
assert(m03Report, 'M03 report should be present');
assert(m03Report.routes.includes('/app/m03/visit-readiness-graph-canvas'));
assert(m03Report.routes.includes('/app/m03/cross-module-dependency-view'));

const m04Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M04');
assert(m04Report, 'M04 report should be present');
assert(m04Report.routes.includes('/app/m04/work-queue-board'));
assert(m04Report.routes.includes('/app/m04/temporal-execution-trace'));

const m05Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M05');
assert(m05Report, 'M05 report should be present');
assert(m05Report.routes.includes('/app/m05/panel-risk-registry'));
assert(m05Report.routes.includes('/app/m05/value-based-opportunity-explorer'));

const m06Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M06');
assert(m06Report, 'M06 report should be present');
assert(m06Report.routes.includes('/app/m06/smart-schedule-board'));
assert(m06Report.routes.includes('/app/m06/provider-ma-continuity-map'));

const m09Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M09');
assert(m09Report, 'M09 report should be present');
assert(m09Report.routes.includes('/app/m09/records-retrieval-workbench'));
assert(m09Report.routes.includes('/app/m09/source-provenance-viewer'));

const m10Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M10');
assert(m10Report, 'M10 report should be present');
assert(m10Report.routes.includes('/app/m10/medication-review-workbench'));
assert(m10Report.routes.includes('/app/m10/refill-synchronization-panel'));

const m12Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M12');
assert(m12Report, 'M12 report should be present');
assert(m12Report.routes.includes('/app/m12/payer-rules-library'));
assert(m12Report.routes.includes('/app/m12/denial-prevention-queue'));

const m17Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M17');
assert(m17Report, 'M17 report should be present');
assert(m17Report.routes.includes('/app/m17/np-decision-cockpit'));
assert(m17Report.routes.includes('/app/m17/supervision-review-queue'));

const m18Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M18');
assert(m18Report, 'M18 report should be present');
assert(m18Report.routes.includes('/app/m18/patient-concierge-inbox'));
assert(m18Report.routes.includes('/app/m18/patient-financial-message-console'));

const m19Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M19');
assert(m19Report, 'M19 report should be present');
assert(m19Report.routes.includes('/app/m19/flow-command-center'));
assert(m19Report.routes.includes('/app/m19/autopilot-recommendation-queue'));

const m20Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M20');
assert(m20Report, 'M20 report should be present');
assert(m20Report.routes.includes('/app/m20/asset-command-board'));
assert(m20Report.routes.includes('/app/m20/inventory-event-timeline'));

const m21Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M21');
assert(m21Report, 'M21 report should be present');
assert(m21Report.routes.includes('/app/m21/claimguard-prebill-board'));
assert(m21Report.routes.includes('/app/m21/denial-learning-console'));

const m02Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M02');
assert(m02Report, 'M02 report should be present');
assert(m02Report.routes.includes('/app/m02/live-clinic-map'));
assert(m02Report.routes.includes('/app/m02/rtls-simulation-console'));


const m22Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M22');
assert(m22Report, 'M22 report should be present');
assert.equal(m22Report.expectedRbacGrantCount, 19);
assert.equal(m22Report.expectedTestCount, 10);
assert(m22Report.routes.includes('/app/m22/executive-intelligence-dashboard'));
assert(m22Report.routes.includes('/app/m22/metric-drilldown-workbench'));

const m24Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M24');
assert(m24Report, 'M24 report should be present');
assert.equal(m24Report.expectedRbacGrantCount, 19);
assert.equal(m24Report.expectedTestCount, 10);
assert(m24Report.routes.includes('/app/m24/ai-governance-console'));
assert(m24Report.routes.includes('/app/m24/regulatory-boundary-board'));

const m25Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M25');
assert(m25Report, 'M25 report should be present');
assert.equal(m25Report.expectedRbacGrantCount, 19);
assert.equal(m25Report.expectedTestCount, 10);
assert(m25Report.routes.includes('/app/m25/integration-hub'));
assert(m25Report.routes.includes('/app/m25/rtls-adapter-console'));

const m26Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M26');
assert(m26Report, 'M26 report should be present');
assert.equal(m26Report.expectedRbacGrantCount, 19);
assert.equal(m26Report.expectedTestCount, 10);
assert(m26Report.routes.includes('/app/m26/data-cloud-console'));
assert(m26Report.routes.includes('/app/m26/data-quality-monitor'));

const m27Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M27');
assert(m27Report, 'M27 report should be present');
assert.equal(m27Report.expectedRbacGrantCount, 19);
assert.equal(m27Report.expectedTestCount, 10);
assert(m27Report.routes.includes('/app/m27/hybrid-care-board'));
assert(m27Report.routes.includes('/app/m27/device-onboarding-workflow'));

const m28Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M28');
assert(m28Report, 'M28 report should be present');
assert.equal(m28Report.expectedRbacGrantCount, 19);
assert.equal(m28Report.expectedTestCount, 10);
assert(m28Report.routes.includes('/app/m28/rules-studio'));
assert(m28Report.routes.includes('/app/m28/simulation-test-harness'));

const m29Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M29');
assert(m29Report, 'M29 report should be present');
assert.equal(m29Report.expectedRbacGrantCount, 19);
assert.equal(m29Report.expectedTestCount, 10);
assert(m29Report.routes.includes('/app/m29/excellence-loop-board'));
assert(m29Report.routes.includes('/app/m29/improvement-experiment-tracker'));

const m30Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M30');
assert(m30Report, 'M30 report should be present');
assert.equal(m30Report.expectedRbacGrantCount, 0);
assert.equal(m30Report.expectedTestCount, 0);
assert(m30Report.routes.includes('/app/m30/primary-care-service-playbook-home'));
assert(m30Report.routes.includes('/app/m30/procedure-vaccine-lab-service-guardrail-board'));

const m31Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M31');
assert(m31Report, 'M31 report should be present');
assert.equal(m31Report.expectedRbacGrantCount, 0);
assert.equal(m31Report.expectedTestCount, 0);
assert(m31Report.routes.includes('/app/m31/specialty-pack-catalog'));
assert(m31Report.routes.includes('/app/m31/specialty-deployment-simulator'));

const m32Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M32');
assert(m32Report, 'M32 report should be present');
assert.equal(m32Report.expectedRbacGrantCount, 0);
assert.equal(m32Report.expectedTestCount, 0);
assert(m32Report.routes.includes('/app/m32/supervision-assignment-board'));
assert(m32Report.routes.includes('/app/m32/scope-policy-matrix'));

const m33Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M33');
assert(m33Report, 'M33 report should be present');
assert.equal(m33Report.expectedRbacGrantCount, 0);
assert.equal(m33Report.expectedTestCount, 0);
assert(m33Report.routes.includes('/app/m33/value-based-contract-cockpit'));
assert(m33Report.routes.includes('/app/m33/incentive-opportunity-modeler'));

const m35Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M35');
assert(m35Report, 'M35 report should be present');
assert.equal(m35Report.expectedRbacGrantCount, 0);
assert.equal(m35Report.expectedTestCount, 0);
assert(m35Report.routes.includes('/app/m35/security-operations-center'));
assert(m35Report.routes.includes('/app/m35/recovery-drill-simulator'));

const validation = validateShellHarnessCoverage();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.deepEqual(validation.modulesWithValidationFailures, []);
assert.deepEqual(validation.modulesWithWrongScreenCount, []);
assert.deepEqual(validation.modulesWithWrongRouteCount, []);
assert.deepEqual(validation.modulesWithEnabledActions, []);
assert.deepEqual(validation.modulesWithEnabledRuntimeRoutes, []);
assert.deepEqual(validation.modulesWithContractMismatches, []);
assert.deepEqual(validation.modulesWithMissingDisabledBoundaryFlags, []);
assert.deepEqual(validation.modulesWithProductBehavior, []);

assertNoForbiddenKeys(report);
assertNoForbiddenKeys(shellHarnessModules);

const staticQaReport = buildStaticShellQaEvidenceReport();
assert.equal(staticQaReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(staticQaReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(staticQaReport.moduleCount, 36);
assert.equal(staticQaReport.screenCount, 180);
assert.equal(staticQaReport.routeCount, 180);
assert.equal(staticQaReport.routeReachabilityMatrix.routeCount, 180);
assert.equal(staticQaReport.routeReachabilityMatrix.routeContractMismatchCount, 0);
assert.equal(staticQaReport.routeReachabilityMatrix.routeHandlersImplemented, false);
assert.equal(staticQaReport.sourceIdCoverageMatrix.allModulesExposeSourceIds, true);
assert.equal(staticQaReport.disabledControlCoverage.disabledControlsNonExecutable, true);
assert.equal(staticQaReport.disabledControlCoverage.modulesWithEnabledActions.length, 0);
assert.equal(staticQaReport.disabledControlCoverage.modulesWithEnabledRuntimeRoutes.length, 0);
assert.equal(staticQaReport.crosslinkCountReconciliation.operationReferenceCount > 0, true);
assert.equal(staticQaReport.crosslinkCountReconciliation.eventReferenceCount > 0, true);
assert.equal(staticQaReport.crosslinkCountReconciliation.databaseObjectReferenceCount > 0, true);
assert.equal(staticQaReport.accessibilityLabelMatrix.deterministicSourceIdLabels, true);
assert.equal(staticQaReport.accessibilityLabelMatrix.playwrightAccessibilityRuntimeImplemented, false);
assert.equal(staticQaReport.keyboardNavigationPolicy.executesInteractiveWorkflow, false);
assert.equal(staticQaReport.responsiveLayoutEvidence.viewportRuntimeTelemetryImplemented, false);
assert.equal(staticQaReport.unknownRouteSafety.infersUnknownScreens, false);
assert.equal(staticQaReport.unknownRouteSafety.implementsUnknownRouteProductBehavior, false);
assert.equal(staticQaReport.productBehaviorImplemented, false);
const staticQaValidation = validateStaticShellQaEvidence();
assert.equal(staticQaValidation.ok, true);
assert.deepEqual(staticQaValidation.errors, []);

const postSpree277QaReport = buildPostSpree277StaticShellQaReport();
assert.equal(postSpree277QaReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(postSpree277QaReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(postSpree277QaReport.routeUrlInventory.routeCount, 180);
assert.equal(postSpree277QaReport.routeUrlInventory.expectedRouteCount, 180);
assert.equal(postSpree277QaReport.routeParamPolicy.dynamicSegment, '[screenSlug]');
assert.equal(postSpree277QaReport.routeParamPolicy.infersUnknownScreens, false);
assert.equal(postSpree277QaReport.routeParamPolicy.routeHandlersImplemented, false);
assert.equal(postSpree277QaReport.notFoundEvidence.unknownRouteInferenceEnabled, false);
assert.equal(postSpree277QaReport.notFoundEvidence.safeDegradedModeOnly, true);
assert.equal(postSpree277QaReport.sourceReferenceRenderPolicy.exposesModuleIds, true);
assert.equal(postSpree277QaReport.sourceReferenceRenderPolicy.exposesScreenIds, true);
assert.equal(postSpree277QaReport.sourceReferenceRenderPolicy.exposesPhiOrProductData, false);
assert.equal(postSpree277QaReport.disabledActionTestMatrix.allDisabledActionsNonExecutable, true);
assert.equal(postSpree277QaReport.disabledActionTestMatrix.modulesWithEnabledActions.length, 0);
assert.equal(postSpree277QaReport.crosslinkRenderContract.rendersReferencesOnly, true);
assert.equal(postSpree277QaReport.crosslinkRenderContract.callsHandlers, false);
assert.equal(postSpree277QaReport.accessibilityRegressionPack.deterministicSourceIdLabels, true);
assert.equal(postSpree277QaReport.visualRegressionReadinessPolicy.screenshotBaselinesGenerated, false);
assert.equal(postSpree277QaReport.staticQaCheckpoint.moduleCount, 36);
assert.equal(postSpree277QaReport.staticQaCheckpoint.screenCount, 180);
assert.equal(postSpree277QaReport.staticQaCheckpoint.routeCount, 180);
assert.equal(postSpree277QaReport.staticQaCheckpoint.validationOk, true);
assert.equal(postSpree277QaReport.productBehaviorImplemented, false);
assertNoForbiddenKeys(postSpree277QaReport);
const postSpree277QaValidation = validatePostSpree277StaticShellQa();
assert.equal(postSpree277QaValidation.ok, true);
assert.deepEqual(postSpree277QaValidation.errors, []);

const postSpree327ReviewPackagingReport = buildPostSpree327ReviewPackagingHarnessReport();
assert.equal(postSpree327ReviewPackagingReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(postSpree327ReviewPackagingReport.sourceHealth.productBehaviorImplemented, false);
assert.deepEqual(postSpree327ReviewPackagingReport.specGapRange, ['SPEC_GAP-0336', 'SPEC_GAP-0365']);
assert.equal(postSpree327ReviewPackagingReport.reviewBatchManifest.length, 7);
assert.equal(postSpree327ReviewPackagingReport.acceptedUntrackedStagingMap.stagesFilesNow, false);
assert.equal(postSpree327ReviewPackagingReport.acceptedUntrackedStagingMap.commitsFilesNow, false);
assert.equal(postSpree327ReviewPackagingReport.acceptedUntrackedStagingMap.pushesFilesNow, false);
assert.equal(postSpree327ReviewPackagingReport.acceptedUntrackedStagingMap.opensPullRequestsNow, false);
assert.equal(postSpree327ReviewPackagingReport.staticShellReviewPack.moduleCount, 36);
assert.equal(postSpree327ReviewPackagingReport.staticShellReviewPack.screenCount, 180);
assert.equal(postSpree327ReviewPackagingReport.staticShellReviewPack.routeCount, 180);
assert.equal(postSpree327ReviewPackagingReport.staticShellReviewPack.disabledStaticShellsOnly, true);
assert.equal(postSpree327ReviewPackagingReport.generatedControlFreshness.generatedDocsAreProductAuthority, false);
assert.equal(postSpree327ReviewPackagingReport.cachePolicy.trackedCleanupAllowed, false);
assert.equal(postSpree327ReviewPackagingReport.cachePolicy.destructiveResetAllowed, false);
assert.equal(postSpree327ReviewPackagingReport.guardrails.stagesCommitsOrPushes, false);
assert.equal(postSpree327ReviewPackagingReport.guardrails.opensPullRequests, false);
assert.equal(postSpree327ReviewPackagingReport.guardrails.mutatesGitHubSettings, false);
assert.equal(postSpree327ReviewPackagingReport.guardrails.upgradesDependencies, false);
assert.equal(postSpree327ReviewPackagingReport.guardrails.activatesRuntimeBehavior, false);
assert.equal(postSpree327ReviewPackagingReport.productBehaviorImplemented, false);
assertNoForbiddenKeys(postSpree327ReviewPackagingReport);
const postSpree327ReviewPackagingValidation = validatePostSpree327ReviewPackagingHarness();
assert.equal(postSpree327ReviewPackagingValidation.ok, true);
assert.deepEqual(postSpree327ReviewPackagingValidation.errors, []);

console.log('AURA deterministic shell harness smoke checks passed');
