import assert from 'node:assert/strict';

import * as workflowExports from './index.mjs';
import {
  buildM04EventWorkflowCorrelationPersistenceDecisionReport,
  buildSyntheticWorkflowRuntimeReport,
  buildM04WorkflowWorkerActivationDecisionReport,
  buildM04SyntheticEventWorkflowCorrelationDecisionReport,
  buildM04SyntheticEventWorkflowCorrelationPreviewReport,
  buildM04SyntheticWorkflowDatabaseRepositoryReport,
  buildM04SyntheticWorkflowPersistenceDecisionReport,
  buildM04RuntimeTransitionCheckpoints70to72Report,
  handleM04SyntheticWorkflowDatabaseRequest,
  handleSyntheticWorkflowRuntimeRequest,
  m04WorkflowDbAdapterPreviewPolicy,
  m04WorkflowDbAdapterPreviewSafety,
  m04WorkflowDbSchemaDecisionPolicy,
  m04WorkflowDbSchemaDecisionSafety,
  m04WorkflowWorkerActivationDecisionPolicy,
  m04WorkflowWorkerActivationDecisionSafety,
  m04WorkflowWorkerActivationPrerequisiteMatrix,
  m04WorkflowSqlMigrationDecisionPolicy,
  m04WorkflowSqlMigrationDecisionSafety,
  m04EventWorkflowCorrelationPersistenceDecisionPolicy,
  m04EventWorkflowCorrelationPersistenceDecisionSafety,
  m04EventWorkflowCorrelationPersistenceDecisionMatrix,
  m04SyntheticEventWorkflowCorrelationDecisionPolicy,
  m04SyntheticEventWorkflowCorrelationDecisionSafety,
  m04SyntheticEventWorkflowCorrelationPreviewPolicy,
  m04SyntheticEventWorkflowCorrelationPreviewSafety,
  m04SyntheticEventWorkflowCorrelationPreviewRows,
  m04SyntheticWorkflowDatabaseRepository,
  m04SyntheticWorkflowDatabaseRepositoryPolicy,
  m04SyntheticWorkflowDatabaseRepositorySafety,
  m04SyntheticWorkflowPersistenceDecisionPolicy,
  m04SyntheticWorkflowPersistenceDecisionSafety,
  previewM04WorkflowDatabaseAdapterCall,
  resetM04SyntheticWorkflowDatabaseRepository,
  resetSyntheticWorkflowRuntimeStore,
  runM04SyntheticWorkflowDatabaseRollbackProbe,
  previewM04SyntheticEventWorkflowCorrelation,
  syntheticWorkflowRuntimePolicy,
  syntheticWorkflowRuntimeStore,
  validateM04EventWorkflowCorrelationPersistenceDecision,
  validateM04WorkflowWorkerActivationDecision,
  validateM04SyntheticEventWorkflowCorrelationDecision,
  validateM04SyntheticEventWorkflowCorrelationPreview,
  validateM04SyntheticWorkflowDatabaseRepository,
  validateM04SyntheticWorkflowPersistenceDecision,
  validateM04RuntimeTransitionCheckpoints70to72,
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

assert.equal(m04SyntheticWorkflowPersistenceDecisionPolicy.status, 'resolved');
assert.equal(m04SyntheticWorkflowPersistenceDecisionPolicy.specGapId, 'SPEC_GAP-1143');
assert.equal(m04SyntheticWorkflowPersistenceDecisionPolicy.sourceSqlObjects.length, 5);
assert.equal(m04SyntheticWorkflowPersistenceDecisionPolicy.workflowWorkerAuthorized, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionPolicy.databasePersistencePilotAuthorized, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionPolicy.implementationAuthorized, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.syntheticDataOnly, true);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.decisionPacketImplemented, true);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.databasePersistenceImplemented, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.performsDatabaseAccess, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.startsWorker, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.registersQueueRunner, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.emitsEvents, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.consumesEvents, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.performsWorkflowRouting, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.productBehaviorImplemented, false);

const m04PersistenceDecisionReport = buildM04SyntheticWorkflowPersistenceDecisionReport();
assert.equal(validateM04SyntheticWorkflowPersistenceDecision().ok, true);
assert.equal(m04PersistenceDecisionReport.sourceSqlObjects.length, 5);
assert.equal(m04PersistenceDecisionReport.decisionMatrix.length, 7);
assert.deepEqual(m04PersistenceDecisionReport.forbiddenMatches, []);

assert.equal(m04SyntheticWorkflowDatabaseRepositoryPolicy.status, 'resolved');
assert.equal(m04SyntheticWorkflowDatabaseRepositoryPolicy.specGapId, 'SPEC_GAP-1144');
assert.equal(m04SyntheticWorkflowDatabaseRepositoryPolicy.sourceSqlObjects.length, 5);
assert.equal(m04SyntheticWorkflowDatabaseRepositoryPolicy.storeBoundary, 'process_local_synthetic_database_harness');
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.syntheticDataOnly, true);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.databaseBackedSyntheticPersistenceImplemented, true);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.usesSyntheticDatabaseHarness, true);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.liveDatabaseConnectionConfigured, false);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.performsDatabaseReads, false);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.performsDatabaseWrites, false);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.startsWorker, false);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.emitsEvents, false);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.consumesEvents, false);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.performsWorkflowRouting, false);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.productBehaviorImplemented, false);

const m04DbReset = resetM04SyntheticWorkflowDatabaseRepository();
assert.equal(m04DbReset.workflowDefinitionRows.length, 2);
assert.equal(m04DbReset.workflowRunRows.length, 0);
assert.equal(m04DbReset.taskRows.length, 3);
assert.equal(m04SyntheticWorkflowDatabaseRepository.readSnapshot().taskRows.length, 3);

const m04DbStart = handleM04SyntheticWorkflowDatabaseRequest({
  action: 'start_synthetic_workflow_preview',
  workflowKey: 'm04.previsit-readiness-preview',
  workflowRunKey: 'workflow-db-smoke-run',
  idempotencyKey: 'workflow-db-smoke-start'
});
assert.equal(m04DbStart.errors.length, 0);
assert.equal(m04DbStart.data.workflowRunRowCount, 1);
assert.equal(m04DbStart.data.disabledBehaviorFlags.startsWorker, false);
assert.equal(m04DbStart.data.disabledBehaviorFlags.emitsEvents, false);
assert.equal(m04DbStart.data.disabledBehaviorFlags.routesRealWorkflows, false);

const m04DbRepeatedStart = handleM04SyntheticWorkflowDatabaseRequest({
  action: 'start_synthetic_workflow_preview',
  workflowKey: 'm04.previsit-readiness-preview',
  workflowRunKey: 'workflow-db-smoke-run',
  idempotencyKey: 'workflow-db-smoke-start'
});
assert.equal(m04DbRepeatedStart.data.workflowRunRowCount, 1);
assert.equal(m04DbRepeatedStart.data.idempotencyRecordCount, 1);

const m04DbAssign = handleM04SyntheticWorkflowDatabaseRequest({
  action: 'assign_synthetic_task',
  taskKey: 'm04-task-previsit-records-ready',
  ownerRoleLabel: 'MA Pod 2',
  idempotencyKey: 'workflow-db-smoke-assign'
});
assert.equal(m04DbAssign.errors.length, 0);
assert.equal(m04DbAssign.data.assignmentRowCount, 1);
assert.equal(m04DbAssign.data.taskRows.find((task) => task.taskKey === 'm04-task-previsit-records-ready')?.ownerRoleLabel, 'MA Pod 2');

const m04DbComplete = handleM04SyntheticWorkflowDatabaseRequest({
  action: 'complete_synthetic_task',
  taskKey: 'm04-task-previsit-records-ready',
  outcomeLabel: 'staff_ready_for_human_review',
  idempotencyKey: 'workflow-db-smoke-complete'
});
assert.equal(m04DbComplete.errors.length, 0);
assert.equal(m04DbComplete.data.outcomeRowCount, 1);
assert.equal(m04DbComplete.data.completedTaskCount, 1);
assert.equal(m04DbComplete.auditRef, 'not_persisted');
assert.equal(m04DbComplete.permissions.enforcesRbac, false);

const m04DbUnknown = handleM04SyntheticWorkflowDatabaseRequest({
  action: 'complete_synthetic_task',
  taskKey: 'patient Jane Doe MRN 123'
});
assert.equal(m04DbUnknown.data, null);
assert.equal(m04DbUnknown.errors[0].code, 'SYNTHETIC_WORKFLOW_UNKNOWN_TASK_KEY');
assert.equal(JSON.stringify(m04DbUnknown).includes('Jane Doe'), false);
assert.equal(JSON.stringify(m04DbUnknown).includes('MRN'), false);

const m04DbUnsupported = handleM04SyntheticWorkflowDatabaseRequest({
  action: 'route_real_workflow',
  taskKey: 'm04-task-previsit-records-ready'
});
assert.equal(m04DbUnsupported.data, null);
assert.equal(m04DbUnsupported.errors[0].code, 'SYNTHETIC_WORKFLOW_UNSUPPORTED_ACTION');
assert.equal(JSON.stringify(m04DbUnsupported).includes('route_real_workflow'), false);

const m04DbRollback = runM04SyntheticWorkflowDatabaseRollbackProbe();
assert.equal(m04DbRollback.ok, true);
assert.equal(m04DbRollback.performsDatabaseAccess, false);

const m04DbReport = buildM04SyntheticWorkflowDatabaseRepositoryReport();
assert.equal(validateM04SyntheticWorkflowDatabaseRepository().ok, true);
assert.equal(m04DbReport.workflowDefinitionRowCount, 2);
assert.equal(m04DbReport.taskRowCount, 3);
assert.equal(m04DbReport.workflowRunRowCountAfterRepeat, 1);
assert.equal(m04DbReport.assignmentRowCountAfterAssign, 1);
assert.equal(m04DbReport.outcomeRowCountAfterRepeat, 1);
assert.equal(m04DbReport.idempotencyRecordCountAfterRepeat, 3);
assert.deepEqual(m04DbReport.forbiddenMatches, []);

assert.equal(m04WorkflowDbSchemaDecisionPolicy.status, 'resolved');
assert.equal(m04WorkflowDbSchemaDecisionPolicy.specGapId, 'SPEC_GAP-1161');
assert.equal(m04WorkflowDbSchemaDecisionPolicy.selectedOption, 'option-1');
assert.equal(m04WorkflowDbSchemaDecisionPolicy.selectedSourceSqlObjects.length, 5);
assert.deepEqual(m04WorkflowDbSchemaDecisionPolicy.deferredSourceSqlObjects, [
  'aura.m04_queue',
  'aura.m04_sla_policy',
  'aura.m04_escalation_rule'
]);
assert.equal(m04WorkflowDbSchemaDecisionPolicy.liveDatabaseAccessAuthorized, false);
assert.equal(m04WorkflowDbSchemaDecisionPolicy.workflowWorkerAuthorized, false);
assert.equal(m04WorkflowDbSchemaDecisionSafety.syntheticDataOnly, true);
assert.equal(m04WorkflowDbSchemaDecisionSafety.schemaDecisionImplemented, true);
assert.equal(m04WorkflowDbSchemaDecisionSafety.databasePersistenceImplemented, false);
assert.equal(m04WorkflowDbSchemaDecisionSafety.liveDatabaseConnectionConfigured, false);
assert.equal(m04WorkflowDbSchemaDecisionSafety.sqlStatementExecuted, false);
assert.equal(m04WorkflowDbSchemaDecisionSafety.startsWorker, false);
assert.equal(m04WorkflowDbSchemaDecisionSafety.performsWorkflowRouting, false);
assert.equal(m04WorkflowDbSchemaDecisionSafety.productBehaviorImplemented, false);

assert.equal(m04WorkflowSqlMigrationDecisionPolicy.status, 'resolved');
assert.equal(m04WorkflowSqlMigrationDecisionPolicy.specGapId, 'SPEC_GAP-1162');
assert.equal(m04WorkflowSqlMigrationDecisionPolicy.predecessorSpecGapId, 'SPEC_GAP-1161');
assert.equal(m04WorkflowSqlMigrationDecisionPolicy.selectedOption, 'option-1');
assert.equal(m04WorkflowSqlMigrationDecisionPolicy.safety.migrationFileAdded, false);
assert.equal(m04WorkflowSqlMigrationDecisionPolicy.safety.migrationScaffoldAdded, false);
assert.equal(m04WorkflowSqlMigrationDecisionPolicy.safety.sqlStatementGenerated, false);
assert.equal(m04WorkflowSqlMigrationDecisionPolicy.safety.sqlStatementExecuted, false);
assert.equal(m04WorkflowSqlMigrationDecisionSafety.sqlMigrationDecisionImplemented, true);
assert.equal(m04WorkflowSqlMigrationDecisionSafety.durableDatabasePersistenceImplemented, false);
assert.equal(m04WorkflowSqlMigrationDecisionSafety.liveDatabaseConnectionConfigured, false);
assert.equal(m04WorkflowSqlMigrationDecisionSafety.startsWorker, false);
assert.equal(m04WorkflowSqlMigrationDecisionSafety.performsWorkflowRouting, false);
assert.equal(m04WorkflowSqlMigrationDecisionSafety.productBehaviorImplemented, false);

assert.equal(m04WorkflowDbAdapterPreviewPolicy.status, 'resolved');
assert.equal(m04WorkflowDbAdapterPreviewPolicy.specGapId, 'SPEC_GAP-1163');
assert.deepEqual(m04WorkflowDbAdapterPreviewPolicy.predecessorSpecGapIds, ['SPEC_GAP-1161', 'SPEC_GAP-1162']);
assert.equal(m04WorkflowDbAdapterPreviewPolicy.executableDatabaseAdapterAuthorized, false);
assert.equal(m04WorkflowDbAdapterPreviewSafety.syntheticDataOnly, true);
assert.equal(m04WorkflowDbAdapterPreviewSafety.adapterPreviewImplemented, true);
assert.equal(m04WorkflowDbAdapterPreviewSafety.usesProcessLocalSyntheticDatabaseHarness, true);
assert.equal(m04WorkflowDbAdapterPreviewSafety.liveDatabaseConnectionConfigured, false);
assert.equal(m04WorkflowDbAdapterPreviewSafety.sqlStatementExecuted, false);
assert.equal(m04WorkflowDbAdapterPreviewSafety.performsDatabaseReads, false);
assert.equal(m04WorkflowDbAdapterPreviewSafety.performsDatabaseWrites, false);
assert.equal(m04WorkflowDbAdapterPreviewSafety.startsWorker, false);
assert.equal(m04WorkflowDbAdapterPreviewSafety.performsWorkflowRouting, false);
assert.equal(m04WorkflowDbAdapterPreviewSafety.productBehaviorImplemented, false);

const m04AdapterReadPreview = previewM04WorkflowDatabaseAdapterCall({ methodName: 'read_snapshot_preview' });
assert.equal(m04AdapterReadPreview.ok, true);
assert.equal(m04AdapterReadPreview.rowCounts.workflowDefinitionRows, 2);
assert.equal(m04AdapterReadPreview.rowCounts.taskRows, 3);
assert.equal(m04AdapterReadPreview.disabledBehaviorFlags.opensDatabaseConnection, false);
assert.equal(m04AdapterReadPreview.disabledBehaviorFlags.executesSql, false);
assert.equal(m04AdapterReadPreview.disabledBehaviorFlags.startsWorker, false);
assert.equal(m04AdapterReadPreview.disabledBehaviorFlags.routesWorkflow, false);
assert.equal(m04AdapterReadPreview.auditRef, 'not_persisted');
assert.equal(m04AdapterReadPreview.permissions.enforcesRbac, false);

const m04AdapterBlockedPreview = previewM04WorkflowDatabaseAdapterCall({ methodName: 'executeSql' });
assert.equal(m04AdapterBlockedPreview.ok, false);
assert.equal(m04AdapterBlockedPreview.errorCode, 'M04_WORKFLOW_DB_ADAPTER_METHOD_BLOCKED');
assert.equal(m04AdapterBlockedPreview.disabledBehaviorFlags.executesSql, false);
assert.equal(m04AdapterBlockedPreview.disabledBehaviorFlags.writesLiveDatabase, false);
assert.equal(m04AdapterBlockedPreview.rawValueEchoed, false);

const m04AdapterUnknownPreview = previewM04WorkflowDatabaseAdapterCall({ methodName: 'patient Jane Doe MRN 123' });
assert.equal(m04AdapterUnknownPreview.ok, false);
assert.equal(m04AdapterUnknownPreview.methodName, 'unknown_method');
assert.equal(m04AdapterUnknownPreview.rawValueEchoed, false);
assert.equal(JSON.stringify(m04AdapterUnknownPreview).includes('Jane Doe'), false);
assert.equal(JSON.stringify(m04AdapterUnknownPreview).includes('MRN'), false);

const m04Checkpoint70to72Report = buildM04RuntimeTransitionCheckpoints70to72Report();
const m04Checkpoint70to72Validation = validateM04RuntimeTransitionCheckpoints70to72();
assert.equal(m04Checkpoint70to72Validation.ok, true);
assert.deepEqual(m04Checkpoint70to72Report.specGapIds, ['SPEC_GAP-1161', 'SPEC_GAP-1162', 'SPEC_GAP-1163']);
assert.equal(m04Checkpoint70to72Report.repositoryValidationOk, true);
assert.equal(m04Checkpoint70to72Report.repositoryRowCounts.workflowDefinitionRows, 2);
assert.equal(m04Checkpoint70to72Report.repositoryRowCounts.taskRows, 3);
assert.equal(m04Checkpoint70to72Report.readSnapshotPreview.ok, true);
assert.equal(m04Checkpoint70to72Report.rollbackProbePreview.ok, true);
assert.equal(m04Checkpoint70to72Report.blockedExecutionPreview.ok, false);
assert.equal(m04Checkpoint70to72Report.unknownUnsafePreview.methodName, 'unknown_method');
assert.equal(m04Checkpoint70to72Report.auditRef, 'not_persisted');
assert.equal(m04Checkpoint70to72Report.permissions.enforcesRbac, false);
assert.deepEqual(m04Checkpoint70to72Report.forbiddenMatches, []);

assert.equal(m04SyntheticEventWorkflowCorrelationDecisionPolicy.status, 'resolved');
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionPolicy.specGapId, 'SPEC_GAP-1151');
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionPolicy.implementationAuthorized, false);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.syntheticDataOnly, true);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.correlationLabelsDefined, true);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.eventEmissionImplemented, false);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.eventConsumptionImplemented, false);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.workflowAdvancementImplemented, false);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.emitsEvents, false);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.consumesEvents, false);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.advancesWorkflowFromEvents, false);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.performsWorkflowRouting, false);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.productBehaviorImplemented, false);

const m04CorrelationReport = buildM04SyntheticEventWorkflowCorrelationDecisionReport();
assert.equal(validateM04SyntheticEventWorkflowCorrelationDecision().ok, true);
assert.equal(m04CorrelationReport.workflowDefinitionCount, 2);
assert.equal(m04CorrelationReport.taskLabelCount, 3);
assert(m04CorrelationReport.eventCorrelationLabelCount > 0);
assert(m04CorrelationReport.correlationMatrix.every((row) => row.emitsEvent === false));
assert(m04CorrelationReport.correlationMatrix.every((row) => row.consumesEvent === false));
assert(m04CorrelationReport.correlationMatrix.every((row) => row.advancesWorkflow === false));
assert.deepEqual(m04CorrelationReport.forbiddenMatches, []);

assert.equal(m04SyntheticEventWorkflowCorrelationPreviewPolicy.status, 'resolved');
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewPolicy.specGapId, 'SPEC_GAP-1152');
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewPolicy.predecessorSpecGapId, 'SPEC_GAP-1151');
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewPolicy.implementationAuthorized, false);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.syntheticDataOnly, true);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.importOnlyPreviewImplemented, true);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.linksEventWorkflowAndTaskLabels, true);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.eventEmissionImplemented, false);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.eventConsumptionImplemented, false);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.workflowAdvancementImplemented, false);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.emitsEvents, false);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.consumesEvents, false);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.advancesWorkflowFromEvents, false);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.productBehaviorImplemented, false);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewRows.length, m04CorrelationReport.correlationMatrix.length);

const knownCorrelationPreview = previewM04SyntheticEventWorkflowCorrelation({
  eventName: m04SyntheticEventWorkflowCorrelationPreviewRows[0].eventName
});
assert.equal(knownCorrelationPreview.ok, true);
assert.equal(knownCorrelationPreview.disabledBehaviorFlags.emitsEvents, false);
assert.equal(knownCorrelationPreview.disabledBehaviorFlags.consumesEvents, false);
assert.equal(knownCorrelationPreview.disabledBehaviorFlags.advancesWorkflowFromEvents, false);
assert.equal(knownCorrelationPreview.disabledBehaviorFlags.persistsCorrelation, false);
assert.equal(knownCorrelationPreview.auditRef, 'not_persisted');
assert.equal(knownCorrelationPreview.permissions.enforcesRbac, false);

const unknownCorrelationPreview = previewM04SyntheticEventWorkflowCorrelation({
  eventName: 'patient Jane Doe MRN 123'
});
assert.equal(unknownCorrelationPreview.ok, false);
assert.equal(unknownCorrelationPreview.eventName, 'unknown_event');
assert.equal(unknownCorrelationPreview.rawValueEchoed, false);
assert.equal(JSON.stringify(unknownCorrelationPreview).includes('Jane Doe'), false);
assert.equal(JSON.stringify(unknownCorrelationPreview).includes('MRN'), false);

const m04CorrelationPreviewReport = buildM04SyntheticEventWorkflowCorrelationPreviewReport();
assert.equal(validateM04SyntheticEventWorkflowCorrelationPreview().ok, true);
assert.equal(m04CorrelationPreviewReport.predecessorDecisionValidationOk, true);
assert.equal(m04CorrelationPreviewReport.previewRowCount, m04CorrelationReport.eventCorrelationLabelCount);
assert.equal(m04CorrelationPreviewReport.knownPreview.ok, true);
assert.equal(m04CorrelationPreviewReport.unknownPreview.ok, false);
assert.deepEqual(m04CorrelationPreviewReport.forbiddenMatches, []);

assert.equal(m04EventWorkflowCorrelationPersistenceDecisionPolicy.status, 'resolved');
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionPolicy.specGapId, 'SPEC_GAP-1171');
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionPolicy.moduleId, 'M04');
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionPolicy.correlationStorageAuthorized, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionPolicy.eventConsumptionAuthorized, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionPolicy.workflowAdvancementAuthorized, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionPolicy.liveDatabaseAccessAuthorized, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionPolicy.implementationAuthorized, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.syntheticDataOnly, true);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.decisionPacketImplemented, true);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.correlationStorageBoundaryDefined, true);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.idempotencyBoundaryDefined, true);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.auditBoundaryDefined, true);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.noAdvancementPolicyDefined, true);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.correlationPersistenceImplemented, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.persistsCorrelation, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.emitsEvents, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.consumesEvents, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.advancesWorkflowFromEvents, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.performsWorkflowRouting, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.performsDatabaseAccess, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.productBehaviorImplemented, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionMatrix.length, 5);

const m04CorrelationPersistenceReport = buildM04EventWorkflowCorrelationPersistenceDecisionReport();
assert.equal(validateM04EventWorkflowCorrelationPersistenceDecision().ok, true);
assert.equal(m04CorrelationPersistenceReport.eventCorrelationLabelCount, m04CorrelationReport.eventCorrelationLabelCount);
assert.equal(m04CorrelationPersistenceReport.workflowDefinitionCount, 2);
assert.equal(m04CorrelationPersistenceReport.taskLabelCount, 3);
assert.equal(m04CorrelationPersistenceReport.predecessorValidations.correlationDecision, true);
assert.equal(m04CorrelationPersistenceReport.predecessorValidations.correlationPreview, true);
assert.deepEqual(m04CorrelationPersistenceReport.forbiddenMatches, []);

assert.equal(m04WorkflowWorkerActivationDecisionPolicy.status, 'resolved');
assert.equal(m04WorkflowWorkerActivationDecisionPolicy.specGapId, 'SPEC_GAP-1172');
assert.equal(m04WorkflowWorkerActivationDecisionPolicy.moduleId, 'M04');
assert.equal(m04WorkflowWorkerActivationDecisionPolicy.workerActivationAuthorized, false);
assert.equal(m04WorkflowWorkerActivationDecisionPolicy.queueRunnerAuthorized, false);
assert.equal(m04WorkflowWorkerActivationDecisionPolicy.schedulerAuthorized, false);
assert.equal(m04WorkflowWorkerActivationDecisionPolicy.temporalRuntimeAuthorized, false);
assert.equal(m04WorkflowWorkerActivationDecisionPolicy.eventDrivenAdvancementAuthorized, false);
assert.equal(m04WorkflowWorkerActivationDecisionPolicy.workflowRoutingAuthorized, false);
assert.equal(m04WorkflowWorkerActivationDecisionPolicy.liveDatabaseAccessAuthorized, false);
assert.equal(m04WorkflowWorkerActivationDecisionPolicy.implementationAuthorized, false);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.syntheticDataOnly, true);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.decisionPacketImplemented, true);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.workerPrerequisitesDefined, true);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.noWorkerPolicyDefined, true);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.startsWorker, false);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.registersWorkflowWorker, false);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.registersQueueRunner, false);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.registersScheduler, false);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.startsTemporalRuntime, false);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.consumesEvents, false);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.emitsEvents, false);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.advancesWorkflowFromEvents, false);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.performsWorkflowRouting, false);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.performsDatabaseAccess, false);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.productBehaviorImplemented, false);
assert.equal(m04WorkflowWorkerActivationPrerequisiteMatrix.length, 6);

const m04WorkerActivationReport = buildM04WorkflowWorkerActivationDecisionReport();
assert.equal(validateM04WorkflowWorkerActivationDecision().ok, true);
assert.equal(m04WorkerActivationReport.predecessorValidations.correlationPersistenceDecision, true);
assert.equal(m04WorkerActivationReport.predecessorValidations.workflowRuntime, true);
assert.equal(m04WorkerActivationReport.predecessorValidations.workflowDatabaseHarness, true);
assert.equal(m04WorkerActivationReport.blockedWorkerSurfaceCount, 6);
assert.deepEqual(m04WorkerActivationReport.forbiddenMatches, []);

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
