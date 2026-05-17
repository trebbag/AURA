import assert from 'node:assert/strict';

import {
  getRevCycleRouteShell,
  getRevCycleRouteShellBySlug,
  getRevCycleScreenShell,
  getRevCycleShellsForState,
  renderRevCycleShell,
  revCycleRuntimeRoutes,
  revCycleScreenShells,
  revCycleShellCatalog,
  revCycleShellSafety,
  revCycleStateKeys,
  validateRevCycleShellCatalog
} from './revcycle-shells.mjs';

const expectedRoutes = [
  '/app/m11/revenue-readiness-board',
  '/app/m11/estimate-gfe-workbench',
  '/app/m11/patient-responsibility-panel',
  '/app/m11/payment-plan-assistant',
  '/app/m11/financial-assistance-router'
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
    assert(!forbiddenKeys.has(key), `RevCycle shell exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(revCycleShellSafety.syntheticDataOnly, true);
assert.equal(revCycleShellSafety.productBehaviorImplemented, false);
assert.equal(revCycleShellSafety.runtimeAppImplemented, true);
assert.equal(revCycleShellSafety.runtimeShellImplemented, true);
assert.equal(revCycleShellSafety.callsApi, false);
assert.equal(revCycleShellSafety.emitsEvents, false);
assert.equal(revCycleShellSafety.performsWorkflowRouting, false);
assert.equal(revCycleShellSafety.performsDatabaseAccess, false);
assert.equal(revCycleShellSafety.performsWriteback, false);
assert.equal(revCycleShellSafety.performsEligibilityChecks, false);
assert.equal(revCycleShellSafety.generatesEstimates, false);
assert.equal(revCycleShellSafety.generatesGoodFaithEstimates, false);
assert.equal(revCycleShellSafety.collectsPayments, false);
assert.equal(revCycleShellSafety.createsPaymentPlans, false);
assert.equal(revCycleShellSafety.routesFinancialAssistance, false);
assert.equal(revCycleShellSafety.performsPayerNoticeDecisioning, false);
assert.equal(revCycleShellSafety.performsMedicalNecessityDecisioning, false);
assert.equal(revCycleShellSafety.finalizesCharges, false);
assert.equal(revCycleShellSafety.finalizesCodes, false);
assert.equal(revCycleShellSafety.submitsClaims, false);
assert.equal(revCycleShellSafety.performsCollectionsPressure, false);
assert.equal(revCycleShellSafety.deniesCare, false);
assert.equal(revCycleShellSafety.performsClinicalDecisioning, false);
assert.equal(revCycleShellSafety.performsBillingCodingOrClaimActions, false);

assert.equal(revCycleScreenShells.length, 5);
assert.deepEqual(revCycleScreenShells.map((shell) => shell.route), expectedRoutes);
assert.equal(revCycleRuntimeRoutes.length, 5);
assert.deepEqual(revCycleRuntimeRoutes.map((runtimeRoute) => runtimeRoute.route), expectedRoutes);
assert.equal(revCycleShellCatalog.module?.moduleId, 'M11');
assert(revCycleShellCatalog.operations.some((operation) => operation.operationId === 'getApiV61M11Health'));
assert(revCycleShellCatalog.events.some((event) => event.eventName === 'eligibility.checked'));
assert(revCycleShellCatalog.databaseObjects.some((table) => table.name === 'aura.m11_eligibility_check'));
assert(revCycleShellCatalog.rbacGrants.some((grant) => grant.role === 'Financial Counselor'));
assert(revCycleShellCatalog.tests.some((testRef) => testRef.testRef === 'M11_ui_core_behavior'));

for (const shell of revCycleScreenShells) {
  assert.equal(shell.moduleId, 'M11');
  assert.equal(shell.safety.productBehaviorImplemented, false);
  assert.equal(shell.actionSurface.allActionsDisabled, true);
  assert.equal(shell.actionSurface.noMutationHandlers, true);
  assert.equal(shell.dataPolicy.displaysPhi, false);
  assert.equal(shell.dataPolicy.liveIntegrationReads, false);
  assert.equal(shell.dataPolicy.liveIntegrationWrites, false);
  assert.equal(revCycleRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.productBehaviorImplemented, false);
  assert.equal(revCycleRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.actionsEnabled, false);
  assert(shell.componentNames.includes('AppShell'));
  assert(shell.componentNames.includes('ContextHeader'));
  assert(revCycleStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('keyboard navigation')));
  assert(shell.sourceTrace.operationIds.length > 0);
  assert(shell.sourceTrace.eventNames.includes('eligibility.checked'));
  assert(shell.sourceTrace.testRefs.includes('M11_ui_core_behavior'));
  assert(shell.detailBlueprint.requiredLayoutZones.length > 0);
  assert(shell.detailBlueprint.viewModelFields.includes('approvalContext'));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('coercive collection')));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not finalize codes')));
  assert(shell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('This shell does not run eligibility')));
}

const revenueReadinessBoard = getRevCycleScreenShell('M11-S01');
assert(revenueReadinessBoard?.detailBlueprint, 'M11-S01 should expose static shell detail blueprint');
assert(revenueReadinessBoard.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Filter bar')));
assert(revenueReadinessBoard.detailBlueprint.primaryActions.includes('claim task'));
assert(revenueReadinessBoard.acceptanceCriteria.some((criterion) => criterion.includes('saved views')));

const estimateWorkbench = getRevCycleScreenShell('M11-S02');
assert(estimateWorkbench?.detailBlueprint, 'M11-S02 should expose static shell detail blueprint');
assert(estimateWorkbench.detailBlueprint.primaryActions.includes('escalate overdue item'));
assert(estimateWorkbench.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('GFEs')));

const patientResponsibility = getRevCycleScreenShell('M11-S03');
assert(patientResponsibility?.detailBlueprint, 'M11-S03 should expose static shell detail blueprint');
assert(patientResponsibility.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Compact header')));
assert(patientResponsibility.detailBlueprint.primaryActions.includes('send for review'));

const paymentPlan = getRevCycleScreenShell('M11-S04');
assert(paymentPlan?.detailBlueprint, 'M11-S04 should expose static shell detail blueprint');
assert(paymentPlan.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('payment')));

const financialAssistance = getRevCycleScreenShell('M11-S05');
assert(financialAssistance?.detailBlueprint, 'M11-S05 should expose static shell detail blueprint');
assert(financialAssistance.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Context header')));
assert(financialAssistance.detailBlueprint.primaryActions.includes('refresh data'));

assert.equal(getRevCycleScreenShell('M11-S01')?.route, '/app/m11/revenue-readiness-board');
assert.equal(getRevCycleRouteShell('/app/m11/financial-assistance-router')?.screenId, 'M11-S05');
assert.equal(getRevCycleRouteShellBySlug('financial-assistance-router')?.screenId, 'M11-S05');
assert.equal(getRevCycleScreenShell('UNKNOWN'), undefined);
assert.equal(getRevCycleRouteShell('/unknown'), undefined);
assert.equal(getRevCycleRouteShellBySlug('unknown'), undefined);
assert.deepEqual(getRevCycleShellsForState('unknown-state'), []);
assert.equal(getRevCycleShellsForState('permission-denied').length, 5);

const rendered = renderRevCycleShell('M11-S01', { stateKey: 'permission-denied' });
assert(rendered?.includes('role="main"'));
assert(rendered?.includes('aria-label="Revenue readiness board shell"'));
assert(rendered?.includes('data-module-id="M11"'));
assert(rendered?.includes('data-screen-id="M11-S01"'));
assert(rendered?.includes('Product behavior is not implemented'));
assert.equal(renderRevCycleShell('M11-S01', { stateKey: 'unknown-state' }), undefined);
assert.equal(renderRevCycleShell('UNKNOWN'), undefined);

const validation = validateRevCycleShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.deepEqual(validation.missingScreens, []);
assert.deepEqual(validation.missingRoutes, []);
assert.deepEqual(validation.shellsMissingStates, []);
assert.deepEqual(validation.shellsWithEnabledActions, []);

assertNoForbiddenKeys(revCycleShellCatalog);

console.log('AURA RevCycle web shell smoke checks passed');
