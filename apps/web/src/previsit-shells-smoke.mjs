import assert from 'node:assert/strict';

import {
  getPreVisitRouteShell,
  getPreVisitRouteShellBySlug,
  getPreVisitScreenShell,
  getPreVisitShellsForState,
  preVisitRuntimeRoutes,
  preVisitScreenShells,
  preVisitShellCatalog,
  preVisitShellSafety,
  preVisitStateKeys,
  renderPreVisitShell,
  validatePreVisitShellCatalog
} from './previsit-shells.mjs';

const expectedRoutes = [
  '/app/m07/pre-visit-command-center',
  '/app/m07/day-before-scrub-board',
  '/app/m07/huddle-board',
  '/app/m07/readiness-lock-console',
  '/app/m07/np-handoff-builder'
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
    assert(!forbiddenKeys.has(key), `PreVisit shell exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(preVisitShellSafety.syntheticDataOnly, true);
assert.equal(preVisitShellSafety.productBehaviorImplemented, false);
assert.equal(preVisitShellSafety.runtimeAppImplemented, true);
assert.equal(preVisitShellSafety.runtimeShellImplemented, true);
assert.equal(preVisitShellSafety.nextRuntimeAdded, true);
assert.equal(preVisitShellSafety.callsApi, false);
assert.equal(preVisitShellSafety.emitsEvents, false);
assert.equal(preVisitShellSafety.performsWorkflowRouting, false);
assert.equal(preVisitShellSafety.performsClinicalDecisioning, false);
assert.equal(preVisitShellSafety.performsBillingCodingOrClaimActions, false);
assert.equal(preVisitShellSafety.performsWriteback, false);

assert.equal(preVisitScreenShells.length, 5);
assert.deepEqual(preVisitScreenShells.map((shell) => shell.route), expectedRoutes);
assert.equal(preVisitRuntimeRoutes.length, 5);
assert.deepEqual(preVisitRuntimeRoutes.map((runtimeRoute) => runtimeRoute.route), expectedRoutes);
assert.equal(preVisitShellCatalog.module?.moduleId, 'M07');
assert(preVisitShellCatalog.operations.some((operation) => operation.operationId === 'getApiV61M07Health'));
assert(preVisitShellCatalog.events.some((event) => event.eventName === 'previsit.plan.created'));
assert(preVisitShellCatalog.databaseObjects.some((table) => table.name === 'aura.m07_pre_visit_plan'));
assert(preVisitShellCatalog.rbacGrants.some((grant) => grant.role === 'MA'));
assert(preVisitShellCatalog.tests.some((testRef) => testRef.testRef === 'M07_ui_core_behavior'));
assert(preVisitShellCatalog.syntheticScenarioIds.length > 0);

for (const shell of preVisitScreenShells) {
  assert.equal(shell.moduleId, 'M07');
  assert.equal(shell.safety.productBehaviorImplemented, false);
  assert.equal(shell.actionSurface.allActionsDisabled, true);
  assert.equal(shell.actionSurface.noMutationHandlers, true);
  assert.equal(shell.dataPolicy.displaysPhi, false);
  assert.equal(shell.dataPolicy.liveIntegrationReads, false);
  assert.equal(shell.dataPolicy.liveIntegrationWrites, false);
  assert.equal(preVisitRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.productBehaviorImplemented, false);
  assert.equal(preVisitRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.actionsEnabled, false);
  assert(shell.componentNames.includes('AppShell'));
  assert(shell.componentNames.includes('ContextHeader'));
  assert(preVisitStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('keyboard navigation')));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('distinguishes staff-completed preparation')));
  assert(shell.sourceTrace.operationIds.length > 0);
  assert(shell.sourceTrace.eventNames.includes('handoff.ready'));
  assert(shell.sourceTrace.testRefs.includes('M07_ui_core_behavior'));
}

const commandCenterShell = getPreVisitScreenShell('M07-S01');
assert(commandCenterShell?.detailBlueprint, 'M07-S01 should expose source-specified static detail blueprint');
assert.equal(commandCenterShell.detailBlueprint.productBehaviorImplemented, false);
assert(commandCenterShell.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Sticky context header')));
assert(commandCenterShell.detailBlueprint.viewModelFields.includes('approvalContext'));
assert(commandCenterShell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('NP-ready')));
assert(commandCenterShell.detailBlueprint.primaryActions.includes('create huddle item'));
assert(commandCenterShell.detailBlueprint.stateBehavior['permission-denied'].includes('non-PHI'));

assert.equal(getPreVisitScreenShell('M07-S01')?.route, '/app/m07/pre-visit-command-center');
assert.equal(getPreVisitRouteShell('/app/m07/huddle-board')?.screenId, 'M07-S03');
assert.equal(getPreVisitRouteShellBySlug('huddle-board')?.screenId, 'M07-S03');
assert.equal(getPreVisitScreenShell('UNKNOWN'), undefined);
assert.equal(getPreVisitRouteShell('/unknown'), undefined);
assert.equal(getPreVisitRouteShellBySlug('unknown'), undefined);
assert.deepEqual(getPreVisitShellsForState('unknown-state'), []);
assert.equal(getPreVisitShellsForState('permission-denied').length, 5);

const rendered = renderPreVisitShell('M07-S05', { stateKey: 'permission-denied' });
assert(rendered?.includes('role="main"'));
assert(rendered?.includes('aria-label="NP handoff builder shell"'));
assert(rendered?.includes('data-module-id="M07"'));
assert(rendered?.includes('data-screen-id="M07-S05"'));
assert(rendered?.includes('Product behavior is not implemented'));
assert.equal(renderPreVisitShell('M07-S05', { stateKey: 'unknown-state' }), undefined);
assert.equal(renderPreVisitShell('UNKNOWN'), undefined);

const validation = validatePreVisitShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.deepEqual(validation.missingScreens, []);
assert.deepEqual(validation.missingRoutes, []);
assert.deepEqual(validation.shellsMissingStates, []);
assert.deepEqual(validation.shellsWithEnabledActions, []);

assertNoForbiddenKeys(preVisitShellCatalog);

console.log('AURA PreVisit web shell smoke checks passed');
