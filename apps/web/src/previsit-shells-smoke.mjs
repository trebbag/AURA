import assert from 'node:assert/strict';

import {
  buildM07SyntheticPreVisitReport,
  buildM07M16M17SyntheticHandoffBridgeReport,
  getM07SyntheticPreVisitScreen,
  getM07SyntheticPreVisitTasksForVisit,
  m07M16M17SyntheticHandoffBridge,
  m07SyntheticPreVisitHandoffPreview,
  m07SyntheticPreVisitScenario,
  m07SyntheticPreVisitScreens,
  m07SyntheticPreVisitSliceSafety,
  m07SyntheticPreVisitStatePack,
  validateM07SyntheticPreVisitSlice,
  validateM07M16M17SyntheticHandoffBridge
} from './m07-synthetic-previsit-slice.mjs';
import {
  buildM07M16M17SyntheticClinicWorkflowReport,
  getM07M16M17SyntheticClinicWorkflowPhaseRoutes,
  getM07M16M17SyntheticClinicWorkflowRoute,
  m07M16M17SyntheticClinicWorkflow,
  m07M16M17SyntheticClinicWorkflowRoutes,
  validateM07M16M17SyntheticClinicWorkflow
} from './m07-m16-m17-synthetic-clinic-workflow.mjs';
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
assert.equal(m07SyntheticPreVisitSliceSafety.syntheticDataOnly, true);
assert.equal(m07SyntheticPreVisitSliceSafety.localSyntheticWorkflowImplemented, true);
assert.equal(m07SyntheticPreVisitSliceSafety.productBehaviorImplemented, false);
assert.equal(m07SyntheticPreVisitSliceSafety.callsApi, false);
assert.equal(m07SyntheticPreVisitSliceSafety.emitsEvents, false);
assert.equal(m07SyntheticPreVisitSliceSafety.createsAuditRecords, false);
assert.equal(m07SyntheticPreVisitSliceSafety.persistsAuditRecords, false);
assert.equal(m07SyntheticPreVisitSliceSafety.performsDatabaseAccess, false);
assert.equal(m07SyntheticPreVisitSliceSafety.performsWorkflowRouting, false);
assert.equal(m07SyntheticPreVisitSliceSafety.performsWriteback, false);
assert.equal(m07SyntheticPreVisitSliceSafety.sendsPatientCommunications, false);
assert.equal(m07SyntheticPreVisitSliceSafety.performsClinicalDecisioning, false);
assert.equal(m07SyntheticPreVisitSliceSafety.performsBillingCodingOrClaimActions, false);
assert.equal(m07SyntheticPreVisitSliceSafety.performsAiBehavior, false);

assert.equal(preVisitScreenShells.length, 5);
assert.deepEqual(preVisitScreenShells.map((shell) => shell.route), expectedRoutes);
assert.equal(m07SyntheticPreVisitScreens.length, 5);
assert.deepEqual(m07SyntheticPreVisitScreens.map((screen) => screen.route), expectedRoutes);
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

const dayBeforeScrubShell = getPreVisitScreenShell('M07-S02');
assert(dayBeforeScrubShell?.detailBlueprint, 'M07-S02 should expose source-specified static detail blueprint');
assert.equal(dayBeforeScrubShell.detailBlueprint.productBehaviorImplemented, false);
assert(dayBeforeScrubShell.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Filter bar with role')));
assert(dayBeforeScrubShell.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Queue board or data grid')));
assert(dayBeforeScrubShell.detailBlueprint.viewModelFields.includes('selectedItem'));
assert(dayBeforeScrubShell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('green, yellow, red, or black')));
assert(dayBeforeScrubShell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('ABAC context')));
assert(dayBeforeScrubShell.detailBlueprint.primaryActions.includes('claim task'));
assert(dayBeforeScrubShell.detailBlueprint.primaryActions.includes('escalate overdue item'));
assert(dayBeforeScrubShell.detailBlueprint.stateBehavior['offline-degraded'].includes('block irreversible actions'));

const huddleBoardShell = getPreVisitScreenShell('M07-S03');
assert(huddleBoardShell?.detailBlueprint, 'M07-S03 should expose source-specified static detail blueprint');
assert.equal(huddleBoardShell.detailBlueprint.productBehaviorImplemented, false);
assert(huddleBoardShell.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Escalation and handoff panel')));
assert(huddleBoardShell.detailBlueprint.viewModelFields.includes('approvalContext'));
assert(huddleBoardShell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('patient impact')));
assert(huddleBoardShell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('does not classify visits')));
assert(huddleBoardShell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('critical actions disabled')));
assert(huddleBoardShell.detailBlueprint.primaryActions.includes('assign task'));
assert(huddleBoardShell.detailBlueprint.stateBehavior['permission-denied'].includes('non-PHI'));

const readinessLockShell = getPreVisitScreenShell('M07-S04');
assert(readinessLockShell?.detailBlueprint, 'M07-S04 should expose source-specified static detail blueprint');
assert.equal(readinessLockShell.detailBlueprint.productBehaviorImplemented, false);
assert(readinessLockShell.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Metric tile row')));
assert(readinessLockShell.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Bottom audit/event stream')));
assert(readinessLockShell.detailBlueprint.viewModelFields.includes('summaryMetrics'));
assert(readinessLockShell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('does not classify or route visits')));
assert(readinessLockShell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('does not persist snapshots')));
assert(readinessLockShell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('NP-ready')));
assert(readinessLockShell.detailBlueprint.primaryActions.includes('acknowledge alert'));
assert(readinessLockShell.detailBlueprint.stateBehavior['needs-review'].includes('blocked actions'));

const npHandoffShell = getPreVisitScreenShell('M07-S05');
assert(npHandoffShell?.detailBlueprint, 'M07-S05 should expose source-specified static detail blueprint');
assert.equal(npHandoffShell.detailBlueprint.productBehaviorImplemented, false);
assert(npHandoffShell.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Left stepper or section rail')));
assert(npHandoffShell.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Publish/submit action panel')));
assert(npHandoffShell.detailBlueprint.viewModelFields.includes('copilotContext'));
assert(npHandoffShell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('source-linked, staff-verified briefing')));
assert(npHandoffShell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('does not produce clinical handoff content')));
assert(npHandoffShell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('draft support')));
assert(npHandoffShell.detailBlueprint.primaryActions.includes('publish approved version'));
assert(npHandoffShell.detailBlueprint.stateBehavior['human-review-required'].includes('disable finalization'));

assert.equal(getPreVisitScreenShell('M07-S01')?.route, '/app/m07/pre-visit-command-center');
assert.equal(getM07SyntheticPreVisitScreen('M07-S01')?.route, '/app/m07/pre-visit-command-center');
assert.equal(getM07SyntheticPreVisitScreen('UNKNOWN'), undefined);
assert(getM07SyntheticPreVisitTasksForVisit('synthetic-visit-a').length > 0);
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
assertNoForbiddenKeys(m07SyntheticPreVisitScenario);

const syntheticReport = buildM07SyntheticPreVisitReport();
assert.equal(syntheticReport.specGapId, 'SPEC_GAP-0896');
assert.equal(syntheticReport.routeCount, 5);
assert.equal(syntheticReport.visitCount, 4);
assert.equal(syntheticReport.taskCount, 5);
assert.equal(syntheticReport.huddleItemCount, 3);
assert.equal(syntheticReport.draftHandoffSectionCount, 3);
assert.equal(syntheticReport.statePackCount, 6);
assert.equal(syntheticReport.allLocksBlocked, true);
assert.deepEqual(syntheticReport.forbiddenMatches, []);
assert.equal(syntheticReport.productBehaviorImplemented, false);
assert.equal(syntheticReport.callsApi, false);
assert.equal(syntheticReport.emitsEvents, false);
assert.equal(syntheticReport.persistsAuditRecords, false);
assert.equal(syntheticReport.performsWriteback, false);
assert.equal(syntheticReport.performsClinicalDecisioning, false);
assert.equal(syntheticReport.performsBillingCodingOrClaimActions, false);
assert.equal(syntheticReport.performsAiBehavior, false);

const syntheticValidation = validateM07SyntheticPreVisitSlice();
assert.equal(syntheticValidation.ok, true);
assert.deepEqual(syntheticValidation.errors, []);
assert(m07SyntheticPreVisitScenario.disabledActionLabels.includes('Publish handoff disabled'));
assert(m07SyntheticPreVisitScenario.draftHandoffSections.some((section) => section.title === 'NP decisions needed'));
assert(m07SyntheticPreVisitScenario.readinessLocks.every((lock) => lock.finalLockAllowed === false));
assert.equal(m07SyntheticPreVisitStatePack.length, 6);
assert(m07SyntheticPreVisitStatePack.some((state) => state.stateKey === 'permission-denied' && state.screenBehavior.includes('do not enforce RBAC')));
assert.equal(m07SyntheticPreVisitHandoffPreview.sourceScreenId, 'M07-S05');
assert.equal(m07SyntheticPreVisitHandoffPreview.visitSummaries.length, 4);
assert.equal(m07SyntheticPreVisitHandoffPreview.forbiddenRuntimeActions.length, 8);
assert(m07SyntheticPreVisitHandoffPreview.forbiddenRuntimeActions.includes('writeback disabled'));
assert.deepEqual(
  m07M16M17SyntheticHandoffBridge.sourceScreens.map((screen) => screen.screenId),
  ['M07-S05', 'M16-S05', 'M17-S04']
);
assert.equal(m07M16M17SyntheticHandoffBridge.localNavigation.persistsSelection, false);
assert.equal(m07M16M17SyntheticHandoffBridge.localNavigation.routesWorkflow, false);

const bridgeReport = buildM07M16M17SyntheticHandoffBridgeReport();
assert.equal(bridgeReport.bridgeId, 'm07-m16-m17-synthetic-handoff-bridge');
assert.equal(bridgeReport.sourceScreenCount, 3);
assert.equal(bridgeReport.visitSummaryCount, 4);
assert.equal(bridgeReport.bridgeSectionCount, 3);
assert.equal(bridgeReport.statePackCount, 6);
assert.equal(bridgeReport.disabledRuntimeActionCount, 8);
assert.equal(bridgeReport.localSelectionPersists, false);
assert.equal(bridgeReport.localSelectionRoutesWorkflow, false);
assert.deepEqual(bridgeReport.forbiddenMatches, []);
assert.equal(bridgeReport.productBehaviorImplemented, false);
assert.equal(bridgeReport.callsApi, false);
assert.equal(bridgeReport.createsAuditRecords, false);
assert.equal(bridgeReport.persistsAuditRecords, false);
assert.equal(bridgeReport.performsDatabaseAccess, false);
assert.equal(bridgeReport.emitsEvents, false);
assert.equal(bridgeReport.performsWorkflowRouting, false);
assert.equal(bridgeReport.performsWriteback, false);
assert.equal(bridgeReport.sendsPatientCommunications, false);
assert.equal(bridgeReport.performsClinicalDecisioning, false);
assert.equal(bridgeReport.performsBillingCodingOrClaimActions, false);
assert.equal(bridgeReport.performsInfectionControlDecisioning, false);
assert.equal(bridgeReport.performsAiBehavior, false);

const bridgeValidation = validateM07M16M17SyntheticHandoffBridge();
assert.equal(bridgeValidation.ok, true);
assert.deepEqual(bridgeValidation.errors, []);

const clinicWorkflowReport = buildM07M16M17SyntheticClinicWorkflowReport();
assert.equal(clinicWorkflowReport.workflowId, 'm07-m16-m17-first-end-to-end-synthetic-clinic-workflow');
assert.equal(clinicWorkflowReport.milestoneCount, 3);
assert.equal(clinicWorkflowReport.routeCount, 15);
assert.equal(clinicWorkflowReport.m07RouteCount, 5);
assert.equal(clinicWorkflowReport.m16RouteCount, 5);
assert.equal(clinicWorkflowReport.m17RouteCount, 5);
assert.equal(clinicWorkflowReport.designFigmaReady, true);
assert.equal(clinicWorkflowReport.workflowContinuityImplemented, true);
assert.equal(clinicWorkflowReport.routeToRouteContextImplemented, true);
assert.equal(clinicWorkflowReport.localSelectionPersists, false);
assert.equal(clinicWorkflowReport.localSelectionRoutesWorkflow, false);
assert.deepEqual(clinicWorkflowReport.forbiddenMatches, []);
assert.equal(clinicWorkflowReport.productBehaviorImplemented, false);
assert.equal(clinicWorkflowReport.callsApi, false);
assert.equal(clinicWorkflowReport.performsAuthorization, false);
assert.equal(clinicWorkflowReport.enforcesRbac, false);
assert.equal(clinicWorkflowReport.createsAuditRecords, false);
assert.equal(clinicWorkflowReport.persistsAuditRecords, false);
assert.equal(clinicWorkflowReport.performsDatabaseAccess, false);
assert.equal(clinicWorkflowReport.emitsEvents, false);
assert.equal(clinicWorkflowReport.performsWorkflowRouting, false);
assert.equal(clinicWorkflowReport.performsWriteback, false);
assert.equal(clinicWorkflowReport.sendsPatientCommunications, false);
assert.equal(clinicWorkflowReport.performsClinicalDecisioning, false);
assert.equal(clinicWorkflowReport.performsBillingCodingOrClaimActions, false);
assert.equal(clinicWorkflowReport.performsAiBehavior, false);
assert.equal(m07M16M17SyntheticClinicWorkflow.routeCount, 15);
assert.equal(m07M16M17SyntheticClinicWorkflowRoutes[0].route, '/app/m07/pre-visit-command-center');
assert.equal(m07M16M17SyntheticClinicWorkflowRoutes.at(-1)?.route, '/app/m17/supervision-review-queue');
assert.equal(getM07M16M17SyntheticClinicWorkflowRoute('M07-S05')?.route, '/app/m07/np-handoff-builder');
assert.equal(getM07M16M17SyntheticClinicWorkflowRoute('UNKNOWN'), undefined);
assert.equal(getM07M16M17SyntheticClinicWorkflowPhaseRoutes('previsit_preparation').length, 5);
assert.equal(validateM07M16M17SyntheticClinicWorkflow().ok, true);

console.log('AURA PreVisit web shell smoke checks passed');
