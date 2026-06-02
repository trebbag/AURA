import assert from 'node:assert/strict';

import * as workflowExports from './index.mjs';
import {
  buildSyntheticWorkflowRuntimeReport,
  handleSyntheticWorkflowRuntimeRequest,
  resetSyntheticWorkflowRuntimeStore,
  syntheticWorkflowRuntimePolicy,
  syntheticWorkflowRuntimeStore,
  validateSyntheticWorkflowRuntime
} from './index.mjs';

const forbiddenWorkflowExports = [
  'startWorker',
  'registerWorkflowWorker',
  'registerQueueRunner',
  'scheduleWorkflow',
  'emitEvent',
  'consumeEvent',
  'advanceWorkflowFromEvent',
  'persistWorkflow',
  'writeAuditLog',
  'callExternalSystem',
  'sendPatientMessage',
  'writeBackToEhr'
];

for (const exportName of forbiddenWorkflowExports) {
  assert.equal(exportName in workflowExports, false, `${exportName} must not be exported`);
}

assert.equal(syntheticWorkflowRuntimePolicy.specGapId, 'SPEC_GAP-1132');
assert.equal(syntheticWorkflowRuntimePolicy.status, 'resolved');
assert.equal(syntheticWorkflowRuntimePolicy.selectedOption, 'option-1');
assert.equal(syntheticWorkflowRuntimePolicy.moduleId, 'M04');
assert.equal(syntheticWorkflowRuntimePolicy.importOnlyRuntimeImplemented, true);
assert.equal(syntheticWorkflowRuntimePolicy.processLocalSyntheticStoreImplemented, true);
assert.equal(syntheticWorkflowRuntimePolicy.startsServer, false);
assert.equal(syntheticWorkflowRuntimePolicy.listensOnPort, false);
assert.equal(syntheticWorkflowRuntimePolicy.startsWorker, false);
assert.equal(syntheticWorkflowRuntimePolicy.registersQueueRunner, false);
assert.equal(syntheticWorkflowRuntimePolicy.registersScheduler, false);
assert.equal(syntheticWorkflowRuntimePolicy.emitsEvents, false);
assert.equal(syntheticWorkflowRuntimePolicy.consumesEvents, false);
assert.equal(syntheticWorkflowRuntimePolicy.advancesWorkflowFromEvents, false);
assert.equal(syntheticWorkflowRuntimePolicy.performsWorkflowRouting, false);
assert.equal(syntheticWorkflowRuntimePolicy.persistsWorkflowRecords, false);
assert.equal(syntheticWorkflowRuntimePolicy.persistsAuditRecords, false);
assert.equal(syntheticWorkflowRuntimePolicy.performsDatabaseAccess, false);
assert.equal(syntheticWorkflowRuntimePolicy.callsApis, false);
assert.equal(syntheticWorkflowRuntimePolicy.callsExternalSystems, false);
assert.equal(syntheticWorkflowRuntimePolicy.sendsPatientCommunications, false);
assert.equal(syntheticWorkflowRuntimePolicy.performsWriteback, false);
assert.equal(syntheticWorkflowRuntimePolicy.performsClinicalDecisioning, false);
assert.equal(syntheticWorkflowRuntimePolicy.performsBillingCodingOrClaimActions, false);
assert.equal(syntheticWorkflowRuntimePolicy.performsInfectionControlDecisioning, false);
assert.equal(syntheticWorkflowRuntimePolicy.performsAiBehavior, false);
assert.equal(syntheticWorkflowRuntimePolicy.productBehaviorImplemented, false);
assert.equal(syntheticWorkflowRuntimePolicy.productionBehaviorImplemented, false);

const resetSnapshot = resetSyntheticWorkflowRuntimeStore();
assert.equal(resetSnapshot.storeType, 'process_local_in_memory_synthetic_workflow_store');
assert.equal(resetSnapshot.workflowDefinitions.length, 2);
assert.equal(resetSnapshot.workflowRuns.length, 0);
assert.equal(resetSnapshot.tasks.length, 3);
assert.equal(resetSnapshot.eventCorrelationLabels.every((event) => event.correlationOnly), true);
assert.equal(resetSnapshot.eventCorrelationLabels.every((event) => event.emitted === false && event.consumed === false), true);
assert.equal(syntheticWorkflowRuntimeStore.readSnapshot().workflowRuns.length, 0);

const snapshotResponse = handleSyntheticWorkflowRuntimeRequest({ action: 'read_workflow_snapshot' });
assert.equal(snapshotResponse.auditRef, 'not_persisted');
assert.equal(snapshotResponse.permissions.enforcesRbac, false);
assert.equal(snapshotResponse.data.moduleId, 'M04');
assert.equal(snapshotResponse.data.workflowDefinitionCount, 2);
assert.equal(snapshotResponse.data.workflowRunCount, 0);
assert.equal(snapshotResponse.data.taskCount, 3);
assert.equal(snapshotResponse.data.disabledBehaviorFlags.emitsEvents, false);
assert.equal(snapshotResponse.data.disabledBehaviorFlags.consumesEvents, false);
assert.equal(snapshotResponse.data.disabledBehaviorFlags.routesRealWorkflows, false);
assert.equal(snapshotResponse.data.disabledBehaviorFlags.persistsWorkflowRecords, false);
assert.equal(snapshotResponse.data.disabledBehaviorFlags.persistsAuditRecords, false);
assert.equal(snapshotResponse.data.disabledBehaviorFlags.performsDatabaseAccess, false);
assert.equal(snapshotResponse.data.disabledBehaviorFlags.callsApis, false);
assert.equal(snapshotResponse.data.disabledBehaviorFlags.callsExternalSystems, false);
assert.equal(snapshotResponse.data.disabledBehaviorFlags.sendsPatientCommunications, false);
assert.equal(snapshotResponse.data.disabledBehaviorFlags.performsWriteback, false);
assert.equal(snapshotResponse.data.disabledBehaviorFlags.performsClinicalDecisioning, false);
assert.equal(snapshotResponse.data.disabledBehaviorFlags.performsBillingCodingOrClaimActions, false);
assert.equal(snapshotResponse.data.disabledBehaviorFlags.performsInfectionControlDecisioning, false);
assert.equal(snapshotResponse.data.disabledBehaviorFlags.performsAiBehavior, false);

const startResponse = handleSyntheticWorkflowRuntimeRequest({
  action: 'start_synthetic_workflow_preview',
  workflowKey: 'm04.previsit-readiness-preview',
  requestId: 'workflow-smoke-start',
  tenantLabel: 'synthetic_tenant_reference_site',
  actorRoleLabel: 'M04 workflow reviewer'
});
assert.equal(startResponse.errors.length, 0);
assert.equal(startResponse.data.workflowRunCount, 1);
assert.equal(startResponse.data.workflowRuns[0].workflowKey, 'm04.previsit-readiness-preview');
assert.equal(startResponse.data.workflowRuns[0].disabledBehaviorFlags.startsWorker, false);
assert.equal(startResponse.data.workflowRuns[0].disabledBehaviorFlags.emitsEvents, false);
assert.equal(startResponse.data.workflowRuns[0].disabledBehaviorFlags.consumesEvents, false);

const repeatedStartResponse = handleSyntheticWorkflowRuntimeRequest({
  action: 'start_synthetic_workflow_preview',
  workflowKey: 'm04.previsit-readiness-preview'
});
assert.equal(repeatedStartResponse.errors.length, 0);
assert.equal(repeatedStartResponse.data.workflowRunCount, 1);

const assignResponse = handleSyntheticWorkflowRuntimeRequest({
  action: 'assign_synthetic_task',
  taskKey: 'm04-task-previsit-records-ready',
  ownerRoleLabel: 'MA Pod 2',
  actorRoleLabel: 'M04 workflow reviewer'
});
assert.equal(assignResponse.errors.length, 0);
assert.equal(assignResponse.data.tasks.find((task) => task.taskKey === 'm04-task-previsit-records-ready')?.ownerRoleLabel, 'MA Pod 2');
assert.equal(assignResponse.data.tasks.find((task) => task.taskKey === 'm04-task-previsit-records-ready')?.statusLabel, 'assigned_locally');

const completeResponse = handleSyntheticWorkflowRuntimeRequest({
  action: 'complete_synthetic_task',
  taskKey: 'm04-task-previsit-records-ready',
  outcomeLabel: 'staff_ready_for_human_review'
});
assert.equal(completeResponse.errors.length, 0);
assert.equal(completeResponse.data.completedTaskCount, 1);
assert.equal(completeResponse.data.tasks.find((task) => task.taskKey === 'm04-task-previsit-records-ready')?.statusLabel, 'completed');
assert(
  completeResponse.data.tasks
    .find((task) => task.taskKey === 'm04-task-previsit-records-ready')
    ?.outcomeLabels.includes('staff_ready_for_human_review')
);

const unknownWorkflowResponse = handleSyntheticWorkflowRuntimeRequest({
  action: 'start_synthetic_workflow_preview',
  workflowKey: 'patient Jane Doe MRN 123'
});
assert.equal(unknownWorkflowResponse.data, null);
assert.equal(unknownWorkflowResponse.errors[0].code, 'SYNTHETIC_WORKFLOW_UNKNOWN_WORKFLOW_KEY');
assert.equal(JSON.stringify(unknownWorkflowResponse).includes('Jane Doe'), false);
assert.equal(JSON.stringify(unknownWorkflowResponse).includes('MRN'), false);

const unknownTaskResponse = handleSyntheticWorkflowRuntimeRequest({
  action: 'complete_synthetic_task',
  taskKey: 'patient Jane Doe MRN 123'
});
assert.equal(unknownTaskResponse.data, null);
assert.equal(unknownTaskResponse.errors[0].code, 'SYNTHETIC_WORKFLOW_UNKNOWN_TASK_KEY');
assert.equal(JSON.stringify(unknownTaskResponse).includes('Jane Doe'), false);
assert.equal(JSON.stringify(unknownTaskResponse).includes('MRN'), false);

const unsupportedActionResponse = handleSyntheticWorkflowRuntimeRequest({
  action: 'route_real_workflow',
  taskKey: 'm04-task-previsit-records-ready'
});
assert.equal(unsupportedActionResponse.data, null);
assert.equal(unsupportedActionResponse.errors[0].code, 'SYNTHETIC_WORKFLOW_UNSUPPORTED_ACTION');
assert.equal(JSON.stringify(unsupportedActionResponse).includes('route_real_workflow'), false);

const unsupportedOwnerResponse = handleSyntheticWorkflowRuntimeRequest({
  action: 'assign_synthetic_task',
  taskKey: 'm04-task-previsit-records-ready',
  ownerRoleLabel: 'patient phone 555-111-2222'
});
assert.equal(unsupportedOwnerResponse.data, null);
assert.equal(unsupportedOwnerResponse.errors[0].code, 'SYNTHETIC_WORKFLOW_OWNER_UNSUPPORTED');
assert.equal(JSON.stringify(unsupportedOwnerResponse).includes('555-111-2222'), false);

const workflowRuntimeReport = buildSyntheticWorkflowRuntimeReport();
assert.equal(workflowRuntimeReport.validation.ok, true);
assert.equal(workflowRuntimeReport.knownWorkflowResponse.errors.length, 0);
assert.equal(workflowRuntimeReport.knownTaskResponse.errors.length, 0);
assert.equal(workflowRuntimeReport.unknownTaskResponse.errors[0].code, 'SYNTHETIC_WORKFLOW_UNKNOWN_TASK_KEY');
assert.equal(syntheticWorkflowRuntimeStore.readSnapshot().workflowRuns.length, 1);
assert.equal(syntheticWorkflowRuntimeStore.readSnapshot().tasks.find((task) => task.taskKey === 'm04-task-previsit-records-ready')?.statusLabel, 'completed');

const validation = validateSyntheticWorkflowRuntime();
assert.equal(validation.ok, true);
assert.equal(validation.moduleId, 'M04');
assert.equal(validation.workflowDefinitionCount, 2);
assert.equal(validation.taskCount, 3);
assert.equal(validation.eventBehaviorImplemented, false);
assert.equal(validation.workflowRoutingImplemented, false);
assert.equal(validation.productBehaviorImplemented, false);

const resetAfterRuntime = handleSyntheticWorkflowRuntimeRequest({ action: 'reset_synthetic_workflows' });
assert.equal(resetAfterRuntime.data.workflowRunCount, 0);
assert.equal(resetAfterRuntime.data.completedTaskCount, 0);
assert.equal(syntheticWorkflowRuntimeStore.readSnapshot().workflowRuns.length, 0);

const forbiddenText = JSON.stringify({
  policy: syntheticWorkflowRuntimePolicy,
  snapshot: syntheticWorkflowRuntimeStore.readSnapshot(),
  validation
});
assert.equal(forbiddenText.includes('MRN'), false);
assert.equal(forbiddenText.includes('DOB'), false);
assert.equal(forbiddenText.includes('SSN'), false);
assert.equal(forbiddenText.includes('phone'), false);
assert.equal(forbiddenText.includes('email'), false);
assert.equal(forbiddenText.includes('claim'), false);
assert.equal(forbiddenText.includes('diagnosis'), false);
assert.equal(forbiddenText.includes('order'), false);
assert.equal(forbiddenText.includes('AI output'), false);

console.log('AURA workflow runtime smoke checks passed');
