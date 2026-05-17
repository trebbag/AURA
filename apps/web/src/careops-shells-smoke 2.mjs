import assert from 'node:assert/strict';

import {
  getCareOpsRouteShell,
  getCareOpsRouteShellBySlug,
  getCareOpsScreenShell,
  getCareOpsShellsForState,
  careOpsRuntimeRoutes,
  careOpsScreenShells,
  careOpsShellCatalog,
  careOpsShellSafety,
  careOpsStateKeys,
  renderCareOpsShell,
  validateCareOpsShellCatalog
} from './careops-shells.mjs';

const expectedRoutes = [
  '/app/m15/careops-eligibility-registry',
  '/app/m15/tcm-command-flow',
  '/app/m15/ccm-apcm-enrollment-panel',
  '/app/m15/rpm-device-board',
  '/app/m15/care-plan-builder'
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
    assert(!forbiddenKeys.has(key), `CareOps shell exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(careOpsShellSafety.syntheticDataOnly, true);
assert.equal(careOpsShellSafety.productBehaviorImplemented, false);
assert.equal(careOpsShellSafety.runtimeAppImplemented, true);
assert.equal(careOpsShellSafety.runtimeShellImplemented, true);
assert.equal(careOpsShellSafety.callsApi, false);
assert.equal(careOpsShellSafety.emitsEvents, false);
assert.equal(careOpsShellSafety.performsWorkflowRouting, false);
assert.equal(careOpsShellSafety.performsDatabaseAccess, false);
assert.equal(careOpsShellSafety.performsWriteback, false);
assert.equal(careOpsShellSafety.detectsCareManagementEligibility, false);
assert.equal(careOpsShellSafety.determinesClinicalAppropriateness, false);
assert.equal(careOpsShellSafety.determinesPayerCoverage, false);
assert.equal(careOpsShellSafety.activatesCarePrograms, false);
assert.equal(careOpsShellSafety.capturesConsent, false);
assert.equal(careOpsShellSafety.createsCarePlans, false);
assert.equal(careOpsShellSafety.approvesCarePlans, false);
assert.equal(careOpsShellSafety.tracksMonthlyActivity, false);
assert.equal(careOpsShellSafety.tracksTimeThresholds, false);
assert.equal(careOpsShellSafety.calculatesBillingReadiness, false);
assert.equal(careOpsShellSafety.detectsDuplicateBillingRisk, false);
assert.equal(careOpsShellSafety.opensMonthlyServicePeriods, false);
assert.equal(careOpsShellSafety.startsTcmWorkflow, false);
assert.equal(careOpsShellSafety.assignsRpmDevices, false);
assert.equal(careOpsShellSafety.routesCareManagementTasks, false);
assert.equal(careOpsShellSafety.performsCareManagementEnrollment, false);
assert.equal(careOpsShellSafety.performsPatientOutreach, false);
assert.equal(careOpsShellSafety.performsClinicalDecisioning, false);
assert.equal(careOpsShellSafety.performsBillingCodingOrClaimActions, false);

assert.equal(careOpsScreenShells.length, 5);
assert.deepEqual(careOpsScreenShells.map((shell) => shell.route), expectedRoutes);
assert.equal(careOpsRuntimeRoutes.length, 5);
assert.deepEqual(careOpsRuntimeRoutes.map((runtimeRoute) => runtimeRoute.route), expectedRoutes);
assert.equal(careOpsShellCatalog.module?.moduleId, 'M15');
assert(careOpsShellCatalog.operations.some((operation) => operation.operationId === 'getApiV61M15Health'));
assert(careOpsShellCatalog.events.some((event) => event.eventName === 'careprogram.candidate.created'));
assert(careOpsShellCatalog.events.some((event) => event.eventName === 'careprogram.consent.obtained'));
assert(careOpsShellCatalog.events.some((event) => event.eventName === 'careplan.approved'));
assert(careOpsShellCatalog.events.some((event) => event.eventName === 'monthly.period.opened'));
assert(careOpsShellCatalog.events.some((event) => event.eventName === 'careprogram.billing.ready'));
assert(careOpsShellCatalog.databaseObjects.some((table) => table.name === 'aura.m15_care_program_candidate'));
assert(careOpsShellCatalog.databaseObjects.some((table) => table.name === 'aura.m15_care_plan'));
assert(careOpsShellCatalog.databaseObjects.some((table) => table.name === 'aura.m15_duplicate_billing_risk'));
assert(careOpsShellCatalog.rbacGrants.some((grant) => grant.role === 'MA'));
assert(careOpsShellCatalog.tests.some((testRef) => testRef.testRef === 'M15_ui_core_behavior'));

for (const shell of careOpsScreenShells) {
  assert.equal(shell.moduleId, 'M15');
  assert.equal(shell.safety.productBehaviorImplemented, false);
  assert.equal(shell.actionSurface.allActionsDisabled, true);
  assert.equal(shell.actionSurface.noMutationHandlers, true);
  assert.equal(shell.dataPolicy.displaysPhi, false);
  assert.equal(shell.dataPolicy.liveIntegrationReads, false);
  assert.equal(shell.dataPolicy.liveIntegrationWrites, false);
  assert.equal(careOpsRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.productBehaviorImplemented, false);
  assert.equal(careOpsRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.actionsEnabled, false);
  assert(shell.componentNames.includes('AppShell'));
  assert(shell.componentNames.includes('ContextHeader'));
  assert(careOpsStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('keyboard navigation')));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('NP-required clinical decisions')));
  assert(shell.sourceTrace.operationIds.length > 0);
  assert(shell.sourceTrace.eventNames.includes('careprogram.candidate.created'));
  assert(shell.sourceTrace.testRefs.includes('M15_ui_core_behavior'));
  assert(shell.detailBlueprint.requiredLayoutZones.length > 0);
  assert(shell.detailBlueprint.viewModelFields.includes('approvalContext'));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not detect care-management eligibility')));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not let staff or AI decide final billing')));
  assert(shell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('This shell does not detect eligibility')));
}

const eligibilityRegistry = getCareOpsScreenShell('M15-S01');
assert(eligibilityRegistry?.detailBlueprint, 'M15-S01 should expose static shell detail blueprint');
assert(eligibilityRegistry.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Filter bar')));
assert(eligibilityRegistry.detailBlueprint.primaryActions.includes('prepare consent'));
assert(eligibilityRegistry.detailBlueprint.primaryActions.includes('request NP review'));
assert(eligibilityRegistry.detailBlueprint.primaryActions.includes('flag duplicate-billing review'));
assert(eligibilityRegistry.acceptanceCriteria.some((criterion) => criterion.includes('saved views')));

const tcmCommandFlow = getCareOpsScreenShell('M15-S02');
assert(tcmCommandFlow?.detailBlueprint, 'M15-S02 should expose static shell detail blueprint');
assert(tcmCommandFlow.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Workflow context header')));
assert(tcmCommandFlow.detailBlueprint.primaryActions.includes('prepare contact task'));
assert(tcmCommandFlow.detailBlueprint.primaryActions.includes('prepare medication reconciliation task'));
assert(tcmCommandFlow.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('Future TCM behavior')));

const enrollmentPanel = getCareOpsScreenShell('M15-S03');
assert(enrollmentPanel?.detailBlueprint, 'M15-S03 should expose static shell detail blueprint');
assert(enrollmentPanel.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Compact header')));
assert(enrollmentPanel.detailBlueprint.primaryActions.includes('prepare consent'));
assert(enrollmentPanel.sourceTrace.databaseObjects.includes('aura.m15_care_program_enrollment'));

const rpmDeviceBoard = getCareOpsScreenShell('M15-S04');
assert(rpmDeviceBoard?.detailBlueprint, 'M15-S04 should expose static shell detail blueprint');
assert(rpmDeviceBoard.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Filter bar')));
assert(rpmDeviceBoard.detailBlueprint.primaryActions.includes('flag duplicate-billing review'));
assert(rpmDeviceBoard.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('Future RPM/RTM behavior')));

const carePlanBuilder = getCareOpsScreenShell('M15-S05');
assert(carePlanBuilder?.detailBlueprint, 'M15-S05 should expose static shell detail blueprint');
assert(carePlanBuilder.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Left stepper')));
assert(carePlanBuilder.detailBlueprint.primaryActions.includes('request approval'));
assert(carePlanBuilder.sourceTrace.databaseObjects.includes('aura.m15_care_plan'));

assert.equal(getCareOpsScreenShell('M15-S01')?.route, '/app/m15/careops-eligibility-registry');
assert.equal(getCareOpsRouteShell('/app/m15/care-plan-builder')?.screenId, 'M15-S05');
assert.equal(getCareOpsRouteShellBySlug('care-plan-builder')?.screenId, 'M15-S05');
assert.equal(getCareOpsScreenShell('UNKNOWN'), undefined);
assert.equal(getCareOpsRouteShell('/unknown'), undefined);
assert.equal(getCareOpsRouteShellBySlug('unknown'), undefined);
assert.deepEqual(getCareOpsShellsForState('unknown-state'), []);
assert.equal(getCareOpsShellsForState('permission-denied').length, 5);

const rendered = renderCareOpsShell('M15-S01', { stateKey: 'permission-denied' });
assert(rendered?.includes('role="main"'));
assert(rendered?.includes('aria-label="CareOps eligibility registry shell"'));
assert(rendered?.includes('data-module-id="M15"'));
assert(rendered?.includes('data-screen-id="M15-S01"'));
assert(rendered?.includes('Product behavior is not implemented'));
assert.equal(renderCareOpsShell('M15-S01', { stateKey: 'unknown-state' }), undefined);
assert.equal(renderCareOpsShell('UNKNOWN'), undefined);

const validation = validateCareOpsShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.deepEqual(validation.missingScreens, []);
assert.deepEqual(validation.missingRoutes, []);
assert.deepEqual(validation.shellsMissingStates, []);
assert.deepEqual(validation.shellsWithEnabledActions, []);

assertNoForbiddenKeys(careOpsShellCatalog);

console.log('AURA CareOps web shell smoke checks passed');
