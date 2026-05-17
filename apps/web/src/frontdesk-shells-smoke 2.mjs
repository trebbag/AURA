import assert from 'node:assert/strict';

import {
  frontDeskRuntimeRoutes,
  frontDeskScreenShells,
  frontDeskShellCatalog,
  frontDeskShellSafety,
  frontDeskStateKeys,
  getFrontDeskRouteShell,
  getFrontDeskRouteShellBySlug,
  getFrontDeskScreenShell,
  getFrontDeskShellsForState,
  renderFrontDeskShell,
  validateFrontDeskShellCatalog
} from './frontdesk-shells.mjs';

const expectedRoutes = [
  '/app/m08/front-desk-cockpit',
  '/app/m08/identity-verification-panel',
  '/app/m08/eligibility-exception-drawer',
  '/app/m08/financial-script-assistant',
  '/app/m08/check-in-queue'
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
    assert(!forbiddenKeys.has(key), `FrontDesk shell exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(frontDeskShellSafety.syntheticDataOnly, true);
assert.equal(frontDeskShellSafety.productBehaviorImplemented, false);
assert.equal(frontDeskShellSafety.runtimeAppImplemented, true);
assert.equal(frontDeskShellSafety.runtimeShellImplemented, true);
assert.equal(frontDeskShellSafety.callsApi, false);
assert.equal(frontDeskShellSafety.emitsEvents, false);
assert.equal(frontDeskShellSafety.performsWorkflowRouting, false);
assert.equal(frontDeskShellSafety.performsDatabaseAccess, false);
assert.equal(frontDeskShellSafety.performsWriteback, false);
assert.equal(frontDeskShellSafety.performsIdentityVerification, false);
assert.equal(frontDeskShellSafety.performsEligibilityDecisioning, false);
assert.equal(frontDeskShellSafety.performsFinancialCounseling, false);
assert.equal(frontDeskShellSafety.performsClinicalDecisioning, false);
assert.equal(frontDeskShellSafety.performsBillingCodingOrClaimActions, false);

assert.equal(frontDeskScreenShells.length, 5);
assert.deepEqual(frontDeskScreenShells.map((shell) => shell.route), expectedRoutes);
assert.equal(frontDeskRuntimeRoutes.length, 5);
assert.deepEqual(frontDeskRuntimeRoutes.map((runtimeRoute) => runtimeRoute.route), expectedRoutes);
assert.equal(frontDeskShellCatalog.module?.moduleId, 'M08');
assert(frontDeskShellCatalog.operations.some((operation) => operation.operationId === 'getApiV61M08Health'));
assert(frontDeskShellCatalog.events.some((event) => event.eventName === 'patient.arrived'));
assert(frontDeskShellCatalog.databaseObjects.some((table) => table.name === 'aura.m08_registration_packet'));
assert(frontDeskShellCatalog.rbacGrants.some((grant) => grant.role === 'Front Desk'));
assert(frontDeskShellCatalog.tests.some((testRef) => testRef.testRef === 'M08_ui_core_behavior'));

for (const shell of frontDeskScreenShells) {
  assert.equal(shell.moduleId, 'M08');
  assert.equal(shell.safety.productBehaviorImplemented, false);
  assert.equal(shell.actionSurface.allActionsDisabled, true);
  assert.equal(shell.actionSurface.noMutationHandlers, true);
  assert.equal(shell.dataPolicy.displaysPhi, false);
  assert.equal(shell.dataPolicy.liveIntegrationReads, false);
  assert.equal(shell.dataPolicy.liveIntegrationWrites, false);
  assert.equal(frontDeskRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.productBehaviorImplemented, false);
  assert.equal(frontDeskRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.actionsEnabled, false);
  assert(shell.componentNames.includes('AppShell'));
  assert(shell.componentNames.includes('ContextHeader'));
  assert(frontDeskStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('keyboard navigation')));
  assert(shell.sourceTrace.operationIds.length > 0);
  assert(shell.sourceTrace.eventNames.includes('patient.arrived'));
  assert(shell.sourceTrace.testRefs.includes('M08_ui_core_behavior'));
  assert(shell.detailBlueprint.requiredLayoutZones.length > 0);
  assert(shell.detailBlueprint.viewModelFields.includes('approvalContext'));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Mask PHI')));
  assert(shell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('This shell does not verify identity')));
}

const frontDeskCockpit = getFrontDeskScreenShell('M08-S01');
assert(frontDeskCockpit?.detailBlueprint, 'M08-S01 should expose static shell detail blueprint');
assert(frontDeskCockpit.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Sticky context header')));
assert(frontDeskCockpit.detailBlueprint.primaryActions.includes('open priority item'));
assert(frontDeskCockpit.acceptanceCriteria.some((criterion) => criterion.includes('safety-critical alerts')));

const identityPanel = getFrontDeskScreenShell('M08-S02');
assert(identityPanel?.detailBlueprint, 'M08-S02 should expose static shell detail blueprint');
assert(identityPanel.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Compact header')));
assert(identityPanel.detailBlueprint.primaryActions.includes('edit permitted field'));
assert(identityPanel.detailBlueprint.stateBehavior['permission-denied'].includes('non-PHI'));

const financialScriptAssistant = getFrontDeskScreenShell('M08-S04');
assert(financialScriptAssistant?.detailBlueprint, 'M08-S04 should expose static shell detail blueprint');
assert(financialScriptAssistant.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('coercive financial interactions')));
assert(financialScriptAssistant.detailBlueprint.primaryActions.includes('send for review'));

const checkInQueue = getFrontDeskScreenShell('M08-S05');
assert(checkInQueue?.detailBlueprint, 'M08-S05 should expose static shell detail blueprint');
assert(checkInQueue.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Queue board or data grid')));
assert(checkInQueue.detailBlueprint.primaryActions.includes('escalate overdue item'));
assert(checkInQueue.acceptanceCriteria.some((criterion) => criterion.includes('saved views')));

assert.equal(getFrontDeskScreenShell('M08-S01')?.route, '/app/m08/front-desk-cockpit');
assert.equal(getFrontDeskRouteShell('/app/m08/check-in-queue')?.screenId, 'M08-S05');
assert.equal(getFrontDeskRouteShellBySlug('check-in-queue')?.screenId, 'M08-S05');
assert.equal(getFrontDeskScreenShell('UNKNOWN'), undefined);
assert.equal(getFrontDeskRouteShell('/unknown'), undefined);
assert.equal(getFrontDeskRouteShellBySlug('unknown'), undefined);
assert.deepEqual(getFrontDeskShellsForState('unknown-state'), []);
assert.equal(getFrontDeskShellsForState('permission-denied').length, 5);

const rendered = renderFrontDeskShell('M08-S01', { stateKey: 'permission-denied' });
assert(rendered?.includes('role="main"'));
assert(rendered?.includes('aria-label="Front Desk Cockpit shell"'));
assert(rendered?.includes('data-module-id="M08"'));
assert(rendered?.includes('data-screen-id="M08-S01"'));
assert(rendered?.includes('Product behavior is not implemented'));
assert.equal(renderFrontDeskShell('M08-S01', { stateKey: 'unknown-state' }), undefined);
assert.equal(renderFrontDeskShell('UNKNOWN'), undefined);

const validation = validateFrontDeskShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.deepEqual(validation.missingScreens, []);
assert.deepEqual(validation.missingRoutes, []);
assert.deepEqual(validation.shellsMissingStates, []);
assert.deepEqual(validation.shellsWithEnabledActions, []);

assertNoForbiddenKeys(frontDeskShellCatalog);

console.log('AURA FrontDesk web shell smoke checks passed');
