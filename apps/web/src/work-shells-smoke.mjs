import assert from 'node:assert/strict';

import {
  getWorkRouteShell,
  getWorkRouteShellBySlug,
  getWorkScreenShell,
  getWorkShellsForState,
  renderWorkShell,
  validateWorkShellCatalog,
  workRuntimeRoutes,
  workScreenShells,
  workShellCatalog,
  workShellSafety,
  workStateKeys,
  workStaticBoundary
} from './work-shells.mjs';

const expectedRoutes = [
  '/app/m04/work-queue-board',
  '/app/m04/task-sla-heatmap',
  '/app/m04/workflow-run-inspector',
  '/app/m04/escalation-chain-viewer',
  '/app/m04/temporal-execution-trace'
];

const forbiddenKeys = new Set([
  'address',
  'apiKey',
  'authorizationNumber',
  'clinicalText',
  'connectionString',
  'dateOfBirth',
  'dob',
  'email',
  'firstName',
  'lastName',
  'mrn',
  'patientName',
  'phone',
  'privateKey',
  'secret',
  'ssn',
  'token'
]);

function assertNoForbiddenKeys(value, path = '$') {
  if (!value || typeof value !== 'object') return;

  for (const [key, nestedValue] of Object.entries(value)) {
    assert(!forbiddenKeys.has(key), `Work shell exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(workShellSafety.syntheticDataOnly, true);
assert.equal(workShellSafety.productBehaviorImplemented, false);
assert.equal(workShellSafety.runtimeAppImplemented, true);
assert.equal(workShellSafety.runtimeShellImplemented, true);
assert.equal(workShellSafety.callsApi, false);
assert.equal(workShellSafety.createsTasks, false);
assert.equal(workShellSafety.updatesTasks, false);
assert.equal(workShellSafety.assignsTasks, false);
assert.equal(workShellSafety.escalatesTasks, false);
assert.equal(workShellSafety.completesTasks, false);
assert.equal(workShellSafety.startsWorkflowRuns, false);
assert.equal(workShellSafety.advancesWorkflowRuns, false);
assert.equal(workShellSafety.createsWorkflowDefinitions, false);
assert.equal(workShellSafety.updatesWorkflowDefinitions, false);
assert.equal(workShellSafety.advancesWorkflowRuns, false);
assert.equal(workShellSafety.createsQueues, false);
assert.equal(workShellSafety.mutatesQueues, false);
assert.equal(workShellSafety.createsSlaPolicies, false);
assert.equal(workShellSafety.evaluatesSlaPolicies, false);
assert.equal(workShellSafety.createsEscalationRules, false);
assert.equal(workShellSafety.evaluatesEscalationRules, false);
assert.equal(workShellSafety.emitsEvents, false);
assert.equal(workShellSafety.consumesEvents, false);
assert.equal(workShellSafety.publishesEvents, false);
assert.equal(workShellSafety.subscribesToEvents, false);
assert.equal(workShellSafety.routesEvents, false);
assert.equal(workShellSafety.dispatchesEvents, false);
assert.equal(workShellSafety.persistsEventEnvelopes, false);
assert.equal(workShellSafety.createsDeadLetters, false);
assert.equal(workShellSafety.replaysEvents, false);
assert.equal(workShellSafety.performsDatabaseAccess, false);
assert.equal(workShellSafety.persistsAuditLog, false);
assert.equal(workShellSafety.createsAuditProjection, false);
assert.equal(workShellSafety.performsWorkflowRouting, false);
assert.equal(workShellSafety.performsWriteback, false);
assert.equal(workShellSafety.callsExternalIntegrations, false);
assert.equal(workShellSafety.sendsPatientCommunications, false);
assert.equal(workShellSafety.performsClinicalDecisioning, false);
assert.equal(workShellSafety.performsBillingCodingOrClaimActions, false);
assert.equal(workShellSafety.determinesMedicalNecessity, false);
assert.equal(workShellSafety.placesOrders, false);
assert.equal(workShellSafety.deniesCare, false);
assert.equal(workShellSafety.overridesInfectionControl, false);
assert.equal(workShellSafety.performsAiBehavior, false);

assert.equal(workStaticBoundary.taskMutationEnabled, false);
assert.equal(workStaticBoundary.workflowExecutionEnabled, false);
assert.equal(workStaticBoundary.workflowRoutingEnabled, false);
assert.equal(workStaticBoundary.eventRuntimeEnabled, false);
assert.equal(workStaticBoundary.eventEmissionEnabled, false);
assert.equal(workStaticBoundary.eventConsumptionEnabled, false);
assert.equal(workStaticBoundary.queueMutationEnabled, false);
assert.equal(workStaticBoundary.slaEvaluationEnabled, false);
assert.equal(workStaticBoundary.escalationEvaluationEnabled, false);
assert.equal(workStaticBoundary.auditPersistenceEnabled, false);

assert.equal(workScreenShells.length, 5);
assert.deepEqual(workScreenShells.map((shell) => shell.route), expectedRoutes);
assert.equal(workRuntimeRoutes.length, 5);
assert.deepEqual(workRuntimeRoutes.map((runtimeRoute) => runtimeRoute.route), expectedRoutes);
assert.equal(workShellCatalog.module?.moduleId, 'M04');
assert(workShellCatalog.operations.some((operation) => operation.operationId === 'getApiV61M04Health'));
assert(workShellCatalog.operations.some((operation) => operation.operationId === 'postApiV61M04ActionsValidate'));
assert(workShellCatalog.operations.some((operation) => operation.operationId === 'postApiV61M04ActionsApprove'));
assert(workShellCatalog.operations.some((operation) => operation.operationId === 'postApiV61M04Task'));
assert(workShellCatalog.operations.some((operation) => operation.operationId === 'postApiV61M04WorkflowRun'));
assert(workShellCatalog.events.some((event) => event.eventName === 'workflow.started'));
assert(workShellCatalog.events.some((event) => event.eventName === 'task.created'));
assert(workShellCatalog.events.some((event) => event.eventName === 'task.assigned'));
assert(workShellCatalog.events.some((event) => event.eventName === 'task.escalated'));
assert(workShellCatalog.events.some((event) => event.eventName === 'task.completed'));
assert(workShellCatalog.events.some((event) => event.eventName === 'sla.breached'));
assert(workShellCatalog.databaseObjects.some((table) => table.name === 'aura.m04_workflow_definition'));
assert(workShellCatalog.databaseObjects.some((table) => table.name === 'aura.m04_workflow_run'));
assert(workShellCatalog.databaseObjects.some((table) => table.name === 'aura.m04_task'));
assert(workShellCatalog.databaseObjects.some((table) => table.name === 'aura.m04_queue'));
assert(workShellCatalog.databaseObjects.some((table) => table.name === 'aura.m04_sla_policy'));
assert(workShellCatalog.databaseObjects.some((table) => table.name === 'aura.m04_escalation_rule'));
assert(workShellCatalog.databaseObjects.some((table) => table.name === 'aura.m04_task_assignment'));
assert(workShellCatalog.databaseObjects.some((table) => table.name === 'aura.m04_task_outcome'));
assert(workShellCatalog.tests.some((testRef) => testRef.testRef === 'M04_ui_core_behavior'));
assert(workShellCatalog.tests.some((testRef) => testRef.testRef === 'M04_event_contract_core_behavior'));
assert(workShellCatalog.backlogItems.some((item) => item.backlogId === 'M04-E1'));

for (const shell of workScreenShells) {
  assert.equal(shell.moduleId, 'M04');
  assert.equal(shell.safety.productBehaviorImplemented, false);
  assert.equal(shell.actionSurface.allActionsDisabled, true);
  assert.equal(shell.actionSurface.noMutationHandlers, true);
  assert.equal(shell.actionSurface.noTaskMutationHandlers, true);
  assert.equal(shell.actionSurface.noWorkflowExecutionHandlers, true);
  assert.equal(shell.actionSurface.noWorkflowRoutingHandlers, true);
  assert.equal(shell.actionSurface.noQueueMutationHandlers, true);
  assert.equal(shell.actionSurface.noSlaEvaluationHandlers, true);
  assert.equal(shell.actionSurface.noEscalationHandlers, true);
  assert.equal(shell.actionSurface.noEventEmissionHandlers, true);
  assert.equal(shell.actionSurface.noEventConsumptionHandlers, true);
  assert.equal(shell.actionSurface.noEventRoutingHandlers, true);
  assert.equal(shell.actionSurface.noAuditPersistenceHandlers, true);
  assert.equal(shell.dataPolicy.displaysPhi, false);
  assert.equal(shell.dataPolicy.displaysSecrets, false);
  assert.equal(shell.dataPolicy.displaysPayloadValues, false);
  assert.equal(shell.dataPolicy.displaysClinicalText, false);
  assert.equal(shell.dataPolicy.displaysFinancialText, false);
  assert.equal(shell.dataPolicy.displaysAiOutput, false);
  assert.equal(shell.dataPolicy.displaysRtlsCoordinates, false);
  assert.equal(shell.dataPolicy.liveIntegrationReads, false);
  assert.equal(shell.dataPolicy.liveIntegrationWrites, false);
  assert.equal(workRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.productBehaviorImplemented, false);
  assert.equal(workRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.actionsEnabled, false);
  assert(shell.componentNames.includes('AppShell'));
  assert(shell.componentNames.includes('ContextHeader'));
  assert(workStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('keyboard navigation')));
  assert(shell.sourceTrace.operationIds.length > 0);
  assert(shell.sourceTrace.eventNames.includes('workflow.started'));
  assert(shell.sourceTrace.eventNames.includes('task.created'));
  assert(shell.sourceTrace.databaseObjects.includes('aura.m04_task'));
  assert(shell.sourceTrace.testRefs.includes('M04_ui_core_behavior'));
  assert(shell.sourceTrace.backlogIds.includes('M04-E1'));
  assert(shell.detailBlueprint.requiredLayoutZones.length > 0);
  assert(shell.detailBlueprint.viewModelFields.includes('sourceTrace'));
  assert(shell.detailBlueprint.viewModelFields.includes('eventRuntimeBoundary'));
  assert(shell.detailBlueprint.viewModelFields.includes('safetyBoundary'));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not create, update, assign')));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not start, advance, retry')));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not emit, consume')));
  assert(shell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('This shell does not call APIs')));
}

const workQueue = getWorkScreenShell('M04-S01');
assert(workQueue?.detailBlueprint, 'M04-S01 should expose static shell detail blueprint');
assert(workQueue.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Read-only work queue board')));
assert(workQueue.detailBlueprint.primaryActions.includes('inspect task source'));

const slaHeatmap = getWorkScreenShell('M04-S02');
assert(slaHeatmap?.detailBlueprint, 'M04-S02 should expose static shell detail blueprint');
assert(slaHeatmap.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Read-only analysis surface')));
assert(slaHeatmap.detailBlueprint.primaryActions.includes('inspect workflow definition'));

const workflowInspector = getWorkScreenShell('M04-S03');
assert(workflowInspector?.detailBlueprint, 'M04-S03 should expose static shell detail blueprint');
assert(workflowInspector.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Read-only operational inspector')));
assert(workflowInspector.detailBlueprint.primaryActions.includes('inspect workflow run'));

const escalationViewer = getWorkScreenShell('M04-S04');
assert(escalationViewer?.detailBlueprint, 'M04-S04 should expose static shell detail blueprint');
assert(escalationViewer.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('escalation focus')));
assert(escalationViewer.detailBlueprint.primaryActions.includes('inspect escalation chain'));

const temporalTrace = getWorkScreenShell('M04-S05');
assert(temporalTrace?.detailBlueprint, 'M04-S05 should expose static shell detail blueprint');
assert(temporalTrace.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Timeline or trace panel')));
assert(temporalTrace.detailBlueprint.primaryActions.includes('inspect event reference'));

assert.equal(getWorkScreenShell('M04-S01')?.route, '/app/m04/work-queue-board');
assert.equal(getWorkRouteShell('/app/m04/temporal-execution-trace')?.screenId, 'M04-S05');
assert.equal(getWorkRouteShellBySlug('temporal-execution-trace')?.screenId, 'M04-S05');
assert.equal(getWorkScreenShell('UNKNOWN'), undefined);
assert.equal(getWorkRouteShell('/unknown'), undefined);
assert.equal(getWorkRouteShellBySlug('unknown'), undefined);
assert.deepEqual(getWorkShellsForState('unknown-state'), []);
assert.equal(getWorkShellsForState('event-runtime-disabled').length, 5);

const rendered = renderWorkShell('M04-S05', { stateKey: 'event-runtime-disabled' });
assert(rendered?.includes('role="main"'));
assert(rendered?.includes('aria-label="Temporal execution trace shell"'));
assert(rendered?.includes('data-module-id="M04"'));
assert(rendered?.includes('data-screen-id="M04-S05"'));
assert(rendered?.includes('Product behavior is not implemented'));
assert.equal(renderWorkShell('M04-S05', { stateKey: 'unknown-state' }), undefined);
assert.equal(renderWorkShell('UNKNOWN'), undefined);

const validation = validateWorkShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.deepEqual(validation.missingScreens, []);
assert.deepEqual(validation.missingRoutes, []);
assert.deepEqual(validation.shellsMissingStates, []);
assert.deepEqual(validation.shellsWithEnabledActions, []);

assertNoForbiddenKeys(workShellCatalog);

console.log('AURA Work web shell smoke checks passed');
