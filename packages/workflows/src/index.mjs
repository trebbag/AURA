import { getEventSchemasForModule } from '../../events/src/index.mjs';

function deepFreeze(value) {
  if (!value || typeof value !== 'object' || Object.isFrozen(value)) {
    return value;
  }

  Object.freeze(value);

  for (const child of Object.values(value)) {
    deepFreeze(child);
  }

  return value;
}

const canonicalRuntimeEnvelopeFields = Object.freeze(['requestId', 'tenantId', 'data', 'warnings', 'errors', 'auditRef', 'permissions']);
const allowedActions = Object.freeze([
  'read_workflow_snapshot',
  'start_synthetic_workflow_preview',
  'assign_synthetic_task',
  'complete_synthetic_task',
  'reset_synthetic_workflows'
]);
const allowedRequestLabels = Object.freeze([
  'action',
  'workflowKey',
  'workflowRunKey',
  'taskKey',
  'ownerRoleLabel',
  'outcomeLabel',
  'requestId',
  'tenantLabel',
  'actorRoleLabel',
  'clientStateVersion'
]);
const allowedTenantLabels = new Set(['synthetic_tenant_reference_site', 'Reference Site 01', 'tenant-label-only']);
const allowedActorRoleLabels = new Set(['synthetic_workflow_reviewer', 'M04 workflow reviewer', 'MA Pod 1', 'NP Owner']);
const allowedOwnerRoleLabels = new Set([
  'MA Pod 1',
  'MA Pod 2',
  'MA Pod 3',
  'MA Pod 4',
  'NP Owner',
  'Front desk owner',
  'Revenue readiness owner',
  'Quality readiness owner',
  'Synthetic workflow reviewer'
]);
const allowedOutcomeLabels = new Set([
  'synthetic_task_completed',
  'staff_ready_for_human_review',
  'np_review_needed',
  'blocked_until_human_review'
]);

const m04EventCorrelationLabels = Object.freeze(
  getEventSchemasForModule('M04').map((event) =>
    Object.freeze({
      eventName: event.eventName,
      moduleId: event.moduleId,
      schemaVersion: event.schemaVersion,
      correlationOnly: true,
      emitted: false,
      consumed: false
    })
  )
);

function sanitizeLabel(value, fallback, allowedValues) {
  return typeof value === 'string' && allowedValues.has(value) ? value : fallback;
}

function sanitizeSafeToken(value, fallback) {
  if (typeof value !== 'string') return fallback;
  return /^[a-z0-9_.:-]{1,80}$/iu.test(value) ? value : `${fallback}_redacted`;
}

const sourceReferences = Object.freeze([
  'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.workflow_definition',
  'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.workflow_run',
  'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.task',
  'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M04',
  'docs/spec-gaps/SPEC_GAP-1132-import-only-m04-synthetic-workflow-foundation.md'
]);

const workflowDefinitions = deepFreeze([
  {
    workflowKey: 'm04.previsit-readiness-preview',
    workflowLabel: 'PreVisit readiness task preview',
    moduleId: 'M04',
    queueLabel: 'previsit_work_queue',
    sourceReferences,
    eventCorrelationLabels: ['task.created', 'task.assigned', 'task.completed'],
    previewOnly: true,
    productBehaviorImplemented: false
  },
  {
    workflowKey: 'm04.handoff-readiness-preview',
    workflowLabel: 'NP handoff readiness preview',
    moduleId: 'M04',
    queueLabel: 'handoff_work_queue',
    sourceReferences,
    eventCorrelationLabels: ['task.created', 'task.completed', 'workflow.state.changed'],
    previewOnly: true,
    productBehaviorImplemented: false
  }
]);

function disabledBehaviorFlags() {
  return Object.freeze({
    startsWorker: false,
    registersQueueRunner: false,
    schedulesJobs: false,
    emitsEvents: false,
    consumesEvents: false,
    advancesWorkflowFromEvents: false,
    routesRealWorkflows: false,
    persistsWorkflowRecords: false,
    persistsAuditRecords: false,
    performsDatabaseAccess: false,
    callsApis: false,
    callsExternalSystems: false,
    sendsPatientCommunications: false,
    performsWriteback: false,
    performsClinicalDecisioning: false,
    performsBillingCodingOrClaimActions: false,
    performsInfectionControlDecisioning: false,
    performsAiBehavior: false,
    productBehaviorImplemented: false,
    productionBehaviorImplemented: false
  });
}

function initialTasks() {
  return Object.freeze([
    Object.freeze({
      taskKey: 'm04-task-previsit-records-ready',
      workflowKey: 'm04.previsit-readiness-preview',
      taskLabel: 'Records readiness follow-up',
      queueLabel: 'previsit_scrub_queue',
      ownerRoleLabel: 'MA Pod 1',
      dueWindowLabel: 'tomorrow_08_00',
      statusLabel: 'open',
      outcomeLabels: Object.freeze([]),
      sourceReferences,
      localAssignmentOnly: true,
      localCompletionOnly: true,
      disabledBehaviorFlags: disabledBehaviorFlags()
    }),
    Object.freeze({
      taskKey: 'm04-task-revenue-readiness-check',
      workflowKey: 'm04.previsit-readiness-preview',
      taskLabel: 'Revenue readiness review label',
      queueLabel: 'revenue_readiness_queue',
      ownerRoleLabel: 'Revenue readiness owner',
      dueWindowLabel: 'today_16_00',
      statusLabel: 'open',
      outcomeLabels: Object.freeze([]),
      sourceReferences,
      localAssignmentOnly: true,
      localCompletionOnly: true,
      disabledBehaviorFlags: disabledBehaviorFlags()
    }),
    Object.freeze({
      taskKey: 'm04-task-np-handoff-decision-needed',
      workflowKey: 'm04.handoff-readiness-preview',
      taskLabel: 'NP handoff decision-needed label',
      queueLabel: 'handoff_work_queue',
      ownerRoleLabel: 'NP Owner',
      dueWindowLabel: 'huddle_window',
      statusLabel: 'open',
      outcomeLabels: Object.freeze(['np_review_needed']),
      sourceReferences,
      localAssignmentOnly: true,
      localCompletionOnly: true,
      disabledBehaviorFlags: disabledBehaviorFlags()
    })
  ]);
}

function buildInitialSyntheticWorkflowSnapshot() {
  return deepFreeze({
    version: 1,
    runtimeName: 'Import-only synthetic M04 workflow runtime foundation',
    storeScope: 'import_only_synthetic_workflow_runtime',
    storeType: 'process_local_in_memory_synthetic_workflow_store',
    workflowDefinitions,
    workflowRuns: [],
    tasks: initialTasks(),
    eventCorrelationLabels: m04EventCorrelationLabels
  });
}

let processLocalSyntheticWorkflowSnapshot = buildInitialSyntheticWorkflowSnapshot();

function workflowDefinitionForKey(workflowKey) {
  return workflowDefinitions.find((definition) => definition.workflowKey === workflowKey);
}

function taskForKey(taskKey) {
  return processLocalSyntheticWorkflowSnapshot.tasks.find((task) => task.taskKey === taskKey);
}

function workflowRunKeyForWorkflow(workflowKey) {
  return `synthetic-run-${workflowKey.replaceAll('.', '-')}`;
}

function replaceTask(nextTask) {
  processLocalSyntheticWorkflowSnapshot = deepFreeze({
    ...processLocalSyntheticWorkflowSnapshot,
    tasks: processLocalSyntheticWorkflowSnapshot.tasks.map((task) => (task.taskKey === nextTask.taskKey ? nextTask : task))
  });

  return processLocalSyntheticWorkflowSnapshot;
}

function startSyntheticWorkflowPreview(request) {
  const workflowKey = request.workflowKey;
  const definition = workflowDefinitionForKey(workflowKey);
  if (!definition) return processLocalSyntheticWorkflowSnapshot;

  const workflowRunKey = sanitizeSafeToken(request.workflowRunKey, workflowRunKeyForWorkflow(workflowKey));
  const existingRun = processLocalSyntheticWorkflowSnapshot.workflowRuns.find((run) => run.workflowRunKey === workflowRunKey);
  if (existingRun) return processLocalSyntheticWorkflowSnapshot;

  processLocalSyntheticWorkflowSnapshot = deepFreeze({
    ...processLocalSyntheticWorkflowSnapshot,
    workflowRuns: [
      ...processLocalSyntheticWorkflowSnapshot.workflowRuns,
      Object.freeze({
        workflowRunKey,
        workflowKey,
        moduleId: 'M04',
        runStatusLabel: 'preview_started',
        queueLabel: definition.queueLabel,
        startedLocally: true,
        eventCorrelationLabels: definition.eventCorrelationLabels,
        sourceReferences,
        disabledBehaviorFlags: disabledBehaviorFlags()
      })
    ]
  });

  return processLocalSyntheticWorkflowSnapshot;
}

function assignSyntheticTask(request) {
  const task = taskForKey(request.taskKey);
  if (!task) return processLocalSyntheticWorkflowSnapshot;
  const ownerRoleLabel = sanitizeLabel(request.ownerRoleLabel, 'Synthetic workflow reviewer', allowedOwnerRoleLabels);

  return replaceTask(
    Object.freeze({
      ...task,
      ownerRoleLabel,
      statusLabel: task.statusLabel === 'completed' ? 'completed' : 'assigned_locally',
      localAssignmentOnly: true,
      disabledBehaviorFlags: disabledBehaviorFlags()
    })
  );
}

function completeSyntheticTask(request) {
  const task = taskForKey(request.taskKey);
  if (!task) return processLocalSyntheticWorkflowSnapshot;
  const outcomeLabel = sanitizeLabel(request.outcomeLabel, 'synthetic_task_completed', allowedOutcomeLabels);

  return replaceTask(
    Object.freeze({
      ...task,
      statusLabel: 'completed',
      outcomeLabels: Object.freeze([...new Set([...task.outcomeLabels, outcomeLabel])]),
      localCompletionOnly: true,
      disabledBehaviorFlags: disabledBehaviorFlags()
    })
  );
}

export const syntheticWorkflowRuntimePolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1132',
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M04',
  runtimeName: 'Import-only synthetic M04 workflow runtime foundation',
  currentRuntimePhase: 'IMPORT_ONLY_SYNTHETIC_WORKFLOW_FOUNDATION',
  storeBoundary: 'process_local_in_memory_synthetic_workflow_store',
  canonicalEnvelopeFields: canonicalRuntimeEnvelopeFields,
  allowedActions,
  allowedRequestLabels,
  sourceArtifacts: sourceReferences,
  m04EventCorrelationLabels,
  importOnlyRuntimeImplemented: true,
  processLocalSyntheticStoreImplemented: true,
  startsServer: false,
  listensOnPort: false,
  startsWorker: false,
  registersQueueRunner: false,
  registersScheduler: false,
  emitsEvents: false,
  consumesEvents: false,
  advancesWorkflowFromEvents: false,
  performsWorkflowRouting: false,
  persistsWorkflowRecords: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  callsApis: false,
  callsExternalSystems: false,
  sendsPatientCommunications: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productBehaviorImplemented: false,
  productionBehaviorImplemented: false
});

export function resetSyntheticWorkflowRuntimeStore() {
  processLocalSyntheticWorkflowSnapshot = buildInitialSyntheticWorkflowSnapshot();
  return processLocalSyntheticWorkflowSnapshot;
}

export const syntheticWorkflowRuntimeStore = Object.freeze({
  storeScope: 'import_only_synthetic_workflow_runtime',
  storeType: 'process_local_in_memory_synthetic_workflow_store',
  readSnapshot: () => processLocalSyntheticWorkflowSnapshot,
  reset: resetSyntheticWorkflowRuntimeStore
});

function buildErrors(request, action) {
  const errors = [];
  const workflowKey = typeof request.workflowKey === 'string' ? request.workflowKey : undefined;
  const taskKey = typeof request.taskKey === 'string' ? request.taskKey : undefined;

  if (!allowedActions.includes(action)) {
    errors.push(
      Object.freeze({
        code: 'SYNTHETIC_WORKFLOW_UNSUPPORTED_ACTION',
        fieldPath: 'action',
        message: 'Unsupported synthetic workflow runtime action',
        rawValueEchoed: false
      })
    );
  }

  if (action === 'start_synthetic_workflow_preview' && !workflowKey) {
    errors.push(
      Object.freeze({
        code: 'SYNTHETIC_WORKFLOW_KEY_REQUIRED',
        fieldPath: 'workflowKey',
        message: 'A source-backed synthetic workflow key is required',
        rawValueEchoed: false
      })
    );
  } else if (action === 'start_synthetic_workflow_preview' && workflowKey && !workflowDefinitionForKey(workflowKey)) {
    errors.push(
      Object.freeze({
        code: 'SYNTHETIC_WORKFLOW_UNKNOWN_WORKFLOW_KEY',
        fieldPath: 'workflowKey',
        message: 'Workflow key is not source-backed for this import-only foundation',
        rawValueEchoed: false
      })
    );
  }

  if ((action === 'assign_synthetic_task' || action === 'complete_synthetic_task') && !taskKey) {
    errors.push(
      Object.freeze({
        code: 'SYNTHETIC_WORKFLOW_TASK_KEY_REQUIRED',
        fieldPath: 'taskKey',
        message: 'A source-backed synthetic task key is required',
        rawValueEchoed: false
      })
    );
  } else if ((action === 'assign_synthetic_task' || action === 'complete_synthetic_task') && taskKey && !taskForKey(taskKey)) {
    errors.push(
      Object.freeze({
        code: 'SYNTHETIC_WORKFLOW_UNKNOWN_TASK_KEY',
        fieldPath: 'taskKey',
        message: 'Task key is not source-backed for this import-only foundation',
        rawValueEchoed: false
      })
    );
  }

  if (action === 'assign_synthetic_task' && typeof request.ownerRoleLabel !== 'string') {
    errors.push(
      Object.freeze({
        code: 'SYNTHETIC_WORKFLOW_OWNER_REQUIRED',
        fieldPath: 'ownerRoleLabel',
        message: 'A synthetic owner role label is required',
        rawValueEchoed: false
      })
    );
  } else if (action === 'assign_synthetic_task' && typeof request.ownerRoleLabel === 'string' && !allowedOwnerRoleLabels.has(request.ownerRoleLabel)) {
    errors.push(
      Object.freeze({
        code: 'SYNTHETIC_WORKFLOW_OWNER_UNSUPPORTED',
        fieldPath: 'ownerRoleLabel',
        message: 'Owner role label is not allowed for this synthetic workflow foundation',
        rawValueEchoed: false
      })
    );
  }

  return errors;
}

function buildEnvelope({ request, action, snapshot, errors }) {
  const requestId = sanitizeSafeToken(request.requestId, 'request-label-not-provided');
  const tenantId = sanitizeLabel(request.tenantLabel, 'synthetic_tenant_reference_site', allowedTenantLabels);
  const actorRoleLabel = sanitizeLabel(request.actorRoleLabel, 'synthetic_workflow_reviewer', allowedActorRoleLabels);
  const openTaskCount = snapshot.tasks.filter((task) => task.statusLabel !== 'completed').length;
  const completedTaskCount = snapshot.tasks.filter((task) => task.statusLabel === 'completed').length;

  return Object.freeze({
    requestId,
    tenantId,
    data:
      errors.length === 0
        ? deepFreeze({
            moduleId: 'M04',
            runtimeName: syntheticWorkflowRuntimePolicy.runtimeName,
            actionLabel: action,
            storeScope: snapshot.storeScope,
            storeType: snapshot.storeType,
            workflowDefinitionCount: snapshot.workflowDefinitions.length,
            workflowRunCount: snapshot.workflowRuns.length,
            taskCount: snapshot.tasks.length,
            openTaskCount,
            completedTaskCount,
            workflowDefinitions: snapshot.workflowDefinitions,
            workflowRuns: snapshot.workflowRuns,
            tasks: snapshot.tasks,
            eventCorrelationLabels: snapshot.eventCorrelationLabels,
            sourceLabels: syntheticWorkflowRuntimePolicy.sourceArtifacts,
            disabledBehaviorFlags: disabledBehaviorFlags()
          })
        : null,
    warnings: Object.freeze([
      Object.freeze({
        code: 'SYNTHETIC_WORKFLOW_RUNTIME_IMPORT_ONLY',
        message: 'Synthetic workflow runtime state is process-local and non-durable'
      }),
      Object.freeze({
        code: 'SYNTHETIC_WORKFLOW_EVENTS_ARE_CORRELATION_LABELS_ONLY',
        message: 'M04 event names are displayed as correlation metadata only; no events are emitted or consumed'
      })
    ]),
    errors: Object.freeze(errors),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false,
      actorRoleLabel
    })
  });
}

export function handleSyntheticWorkflowRuntimeRequest(request = {}) {
  const action = typeof request.action === 'string' ? request.action : 'read_workflow_snapshot';
  const errors = buildErrors(request, action);
  let snapshot = processLocalSyntheticWorkflowSnapshot;

  if (errors.length === 0 && action === 'start_synthetic_workflow_preview') {
    snapshot = startSyntheticWorkflowPreview(request);
  } else if (errors.length === 0 && action === 'assign_synthetic_task') {
    snapshot = assignSyntheticTask(request);
  } else if (errors.length === 0 && action === 'complete_synthetic_task') {
    snapshot = completeSyntheticTask(request);
  } else if (errors.length === 0 && action === 'reset_synthetic_workflows') {
    snapshot = resetSyntheticWorkflowRuntimeStore();
  }

  return buildEnvelope({ request, action, snapshot, errors });
}

export function validateSyntheticWorkflowRuntime() {
  const snapshot = processLocalSyntheticWorkflowSnapshot;
  const errors = [];

  if (syntheticWorkflowRuntimePolicy.moduleId !== 'M04') errors.push('workflow runtime must remain scoped to M04');
  if (syntheticWorkflowRuntimePolicy.importOnlyRuntimeImplemented !== true) errors.push('import-only synthetic workflow runtime must be implemented');
  if (syntheticWorkflowRuntimePolicy.startsWorker !== false) errors.push('workflow runtime must not start workers');
  if (syntheticWorkflowRuntimePolicy.registersQueueRunner !== false) errors.push('workflow runtime must not register queue runners');
  if (syntheticWorkflowRuntimePolicy.emitsEvents !== false) errors.push('workflow runtime must not emit events');
  if (syntheticWorkflowRuntimePolicy.consumesEvents !== false) errors.push('workflow runtime must not consume events');
  if (syntheticWorkflowRuntimePolicy.advancesWorkflowFromEvents !== false) errors.push('workflow runtime must not advance from events');
  if (syntheticWorkflowRuntimePolicy.performsWorkflowRouting !== false) errors.push('workflow runtime must not route workflows');
  if (syntheticWorkflowRuntimePolicy.persistsWorkflowRecords !== false) errors.push('workflow runtime must not persist workflow records');
  if (syntheticWorkflowRuntimePolicy.persistsAuditRecords !== false) errors.push('workflow runtime must not persist audit records');
  if (syntheticWorkflowRuntimePolicy.performsDatabaseAccess !== false) errors.push('workflow runtime must not access databases');
  if (syntheticWorkflowRuntimePolicy.callsApis !== false) errors.push('workflow runtime must not call APIs');
  if (syntheticWorkflowRuntimePolicy.callsExternalSystems !== false) errors.push('workflow runtime must not call external systems');
  if (syntheticWorkflowRuntimePolicy.sendsPatientCommunications !== false) errors.push('workflow runtime must not send patient communications');
  if (syntheticWorkflowRuntimePolicy.performsWriteback !== false) errors.push('workflow runtime must not perform writeback');
  if (syntheticWorkflowRuntimePolicy.performsClinicalDecisioning !== false) errors.push('workflow runtime must not perform clinical decisioning');
  if (syntheticWorkflowRuntimePolicy.performsBillingCodingOrClaimActions !== false) errors.push('workflow runtime must not perform billing, coding, or claim actions');
  if (syntheticWorkflowRuntimePolicy.performsInfectionControlDecisioning !== false) errors.push('workflow runtime must not perform infection-control decisioning');
  if (syntheticWorkflowRuntimePolicy.performsAiBehavior !== false) errors.push('workflow runtime must not perform AI behavior');
  if (snapshot.storeType !== 'process_local_in_memory_synthetic_workflow_store') errors.push('snapshot store type mismatch');
  if (snapshot.eventCorrelationLabels.some((event) => event.emitted || event.consumed)) errors.push('event correlation labels must remain display-only');

  return Object.freeze({
    ok: errors.length === 0,
    errors: Object.freeze(errors),
    specGapId: syntheticWorkflowRuntimePolicy.specGapId,
    moduleId: syntheticWorkflowRuntimePolicy.moduleId,
    workflowDefinitionCount: snapshot.workflowDefinitions.length,
    workflowRunCount: snapshot.workflowRuns.length,
    taskCount: snapshot.tasks.length,
    eventCorrelationLabelCount: snapshot.eventCorrelationLabels.length,
    importOnlyRuntimeImplemented: syntheticWorkflowRuntimePolicy.importOnlyRuntimeImplemented,
    eventBehaviorImplemented: false,
    workflowRoutingImplemented: false,
    productBehaviorImplemented: false
  });
}

export function buildSyntheticWorkflowRuntimeReport() {
  const snapshot = processLocalSyntheticWorkflowSnapshot;
  const knownWorkflowResponse = handleSyntheticWorkflowRuntimeRequest({
    action: 'start_synthetic_workflow_preview',
    workflowKey: 'm04.previsit-readiness-preview',
    requestId: 'synthetic-workflow-report',
    tenantLabel: 'synthetic_tenant_reference_site',
    actorRoleLabel: 'M04 workflow reviewer'
  });
  const knownTaskResponse = handleSyntheticWorkflowRuntimeRequest({
    action: 'complete_synthetic_task',
    taskKey: 'm04-task-previsit-records-ready',
    outcomeLabel: 'staff_ready_for_human_review'
  });
  const unknownTaskResponse = handleSyntheticWorkflowRuntimeRequest({
    action: 'complete_synthetic_task',
    taskKey: 'patient Jane Doe MRN 123'
  });
  processLocalSyntheticWorkflowSnapshot = snapshot;

  return deepFreeze({
    policy: syntheticWorkflowRuntimePolicy,
    snapshot,
    validation: validateSyntheticWorkflowRuntime(),
    knownWorkflowResponse,
    knownTaskResponse,
    unknownTaskResponse
  });
}

const m04SyntheticWorkflowSourceSqlObjects = Object.freeze([
  'aura.m04_workflow_definition',
  'aura.m04_workflow_run',
  'aura.m04_task',
  'aura.m04_task_assignment',
  'aura.m04_task_outcome'
]);

export const m04SyntheticWorkflowPersistenceDecisionSafety = Object.freeze({
  syntheticDataOnly: true,
  decisionPacketImplemented: true,
  databasePersistenceImplemented: false,
  databaseClientConfigured: false,
  liveDatabaseConnectionConfigured: false,
  sqlMigrationAdded: false,
  sqlStatementExecuted: false,
  performsDatabaseAccess: false,
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
  startsServer: false,
  listensOnPort: false,
  startsWorker: false,
  registersQueueRunner: false,
  registersScheduler: false,
  emitsEvents: false,
  consumesEvents: false,
  advancesWorkflowFromEvents: false,
  performsWorkflowRouting: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  callsApis: false,
  callsExternalSystems: false,
  sendsPatientCommunications: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const m04SyntheticWorkflowPersistenceDecisionPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1143',
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M04',
  selectedTarget: 'm04_synthetic_workflow_task_state',
  implementation: 'database_backed_synthetic_workflow_persistence_decision_packet_only',
  sourceSqlObjects: m04SyntheticWorkflowSourceSqlObjects,
  predecessorRuntimeSpecGapId: syntheticWorkflowRuntimePolicy.specGapId,
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  workflowWorkerAuthorized: false,
  databasePersistencePilotAuthorized: false,
  implementationAuthorized: false,
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1143-m04-synthetic-workflow-task-persistence-decision.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_workflow_definition',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_workflow_run',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task_assignment',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task_outcome',
    'packages/workflows/src/index.mjs'
  ]),
  safety: m04SyntheticWorkflowPersistenceDecisionSafety
});

export const m04SyntheticWorkflowPersistenceDecisionMatrix = deepFreeze([
  {
    category: 'schema_usage',
    currentDecision: 'source_object_labels_only',
    sourceReferences: m04SyntheticWorkflowSourceSqlObjects,
    currentStatus: 'decision_ready_future_implementation_blocked',
    blocksCurrentDurableWrite: true
  },
  {
    category: 'tenant_labels',
    currentDecision: 'synthetic_tenant_reference_site_label_only',
    sourceReferences: Object.freeze(['tenant_id', 'site_id']),
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  },
  {
    category: 'idempotency',
    currentDecision: 'process_local_synthetic_idempotency_keys_only',
    sourceReferences: Object.freeze(['workflowRunKey', 'taskKey', 'ownerRoleLabel', 'outcomeLabel']),
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  },
  {
    category: 'reset_seed_policy',
    currentDecision: 'deterministic_process_local_seed_reset_only',
    sourceReferences: Object.freeze(['synthetic workflow definitions', 'synthetic task rows']),
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  },
  {
    category: 'audit_boundaries',
    currentDecision: 'auditRef_remains_not_persisted',
    sourceReferences: Object.freeze(['auditRef']),
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  },
  {
    category: 'rollback_policy',
    currentDecision: 'process_local_snapshot_restore_probe_only',
    sourceReferences: Object.freeze(['rollback probe label']),
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  },
  {
    category: 'no_worker_policy',
    currentDecision: 'workers_queue_runners_schedulers_and_routing_blocked',
    sourceReferences: Object.freeze(['packages/workflows/src/index.mjs']),
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  }
]);

export const m04SyntheticWorkflowPersistenceAcceptanceCriteria = deepFreeze([
  { criterionId: 'M04_DB_DECISION_SOURCE_OBJECTS', expectedValue: 5, actualValue: m04SyntheticWorkflowSourceSqlObjects.length },
  { criterionId: 'M04_DB_DECISION_AUDIT_REF', expectedValue: 'not_persisted', actualValue: 'not_persisted' },
  { criterionId: 'M04_DB_DECISION_WORKERS', expectedValue: false, actualValue: false },
  { criterionId: 'M04_DB_DECISION_DATABASE_ACCESS', expectedValue: false, actualValue: false },
  { criterionId: 'M04_DB_DECISION_EVENT_EMISSION', expectedValue: false, actualValue: false },
  { criterionId: 'M04_DB_DECISION_WORKFLOW_ROUTING', expectedValue: false, actualValue: false },
  { criterionId: 'M04_DB_DECISION_PRODUCT_BEHAVIOR', expectedValue: false, actualValue: false }
]);

export function buildM04SyntheticWorkflowPersistenceDecisionReport() {
  const runtimeValidation = validateSyntheticWorkflowRuntime();
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN 123', 'DOB', 'SSN', 'phone', 'email', 'secret', 'token', 'clinical text', 'billing text']);
  const serialized = JSON.stringify({
    policy: m04SyntheticWorkflowPersistenceDecisionPolicy,
    decisionMatrix: m04SyntheticWorkflowPersistenceDecisionMatrix,
    acceptanceCriteria: m04SyntheticWorkflowPersistenceAcceptanceCriteria
  });

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: m04SyntheticWorkflowPersistenceDecisionPolicy,
    selectedTarget: m04SyntheticWorkflowPersistenceDecisionPolicy.selectedTarget,
    sourceSqlObjects: m04SyntheticWorkflowSourceSqlObjects,
    decisionMatrix: m04SyntheticWorkflowPersistenceDecisionMatrix,
    acceptanceCriteria: m04SyntheticWorkflowPersistenceAcceptanceCriteria,
    runtimeValidation,
    nextRequiredDecisions: Object.freeze([
      'synthetic_tenant_and_site_seed_mapping',
      'workflow_run_idempotency_and_concurrency_policy',
      'task_assignment_and_outcome_persistence_policy',
      'reset_seed_cleanup_policy',
      'audit_access_log_boundary',
      'transaction_rollback_and_migration_policy',
      'workflow_worker_activation_policy'
    ]),
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => serialized.toLowerCase().includes(substring.toLowerCase()))),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    safety: m04SyntheticWorkflowPersistenceDecisionSafety
  });
}

export function validateM04SyntheticWorkflowPersistenceDecision() {
  const report = buildM04SyntheticWorkflowPersistenceDecisionReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M04 workflow persistence decision policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1143') errors.push('M04 workflow persistence decision must cite SPEC_GAP-1143');
  if (report.sourceSqlObjects.length !== 5) errors.push('M04 workflow persistence decision must cite five source SQL objects');
  if (report.decisionMatrix.length !== 7) errors.push('M04 workflow persistence decision matrix must cover seven categories');
  if (report.runtimeValidation.ok !== true) errors.push('M04 workflow runtime validation must pass');
  if (report.policy.workflowWorkerAuthorized !== false) errors.push('workflow workers must remain blocked');
  if (report.policy.databasePersistencePilotAuthorized !== false) errors.push('database pilot must remain blocked');
  if (report.policy.implementationAuthorized !== false) errors.push('database implementation must remain blocked');
  if (report.acceptanceCriteria.some((criterion) => criterion.actualValue !== criterion.expectedValue)) {
    errors.push('M04 workflow persistence acceptance criteria must match expected values');
  }
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible role scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`M04 workflow persistence decision echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(m04SyntheticWorkflowPersistenceDecisionSafety)) {
    if (key === 'syntheticDataOnly' || key === 'decisionPacketImplemented') {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  return deepFreeze({
    ok: errors.length === 0,
    errors,
    report
  });
}

function workflowDatabaseDisabledBehaviorFlags() {
  return Object.freeze({
    liveDatabaseConnection: false,
    externalDatabaseAccess: false,
    databaseClientConfigured: false,
    sqlMigrationAdded: false,
    sqlStatementExecution: false,
    startsWorker: false,
    registersQueueRunner: false,
    registersScheduler: false,
    emitsEvents: false,
    consumesEvents: false,
    advancesWorkflowFromEvents: false,
    routesRealWorkflows: false,
    auditPersistence: false,
    rbacEnforcement: false,
    callsApis: false,
    callsExternalSystems: false,
    ehrPmWriteback: false,
    payerCalls: false,
    patientMessaging: false,
    aiExecution: false,
    clinicalBehavior: false,
    billingBehavior: false,
    infectionControlBehavior: false,
    productionBehaviorImplemented: false,
    productBehaviorImplemented: false
  });
}

function buildM04SyntheticWorkflowDatabaseInitialSnapshot() {
  const runtimeSnapshot = buildInitialSyntheticWorkflowSnapshot();
  return deepFreeze({
    version: 1,
    seedVersion: 'm04_synthetic_workflow_task_seed_v1',
    moduleId: 'M04',
    sourceSqlObjects: m04SyntheticWorkflowSourceSqlObjects,
    storeScope: 'm04_synthetic_workflow_database_harness',
    storeType: 'process_local_synthetic_database_harness',
    workflowDefinitionRows: runtimeSnapshot.workflowDefinitions.map((definition) =>
      Object.freeze({
        syntheticRowKey: `m04-definition-${definition.workflowKey}`,
        sourceSqlObject: 'aura.m04_workflow_definition',
        workflowKey: definition.workflowKey,
        workflowLabel: definition.workflowLabel,
        queueLabel: definition.queueLabel,
        tenantLabel: 'synthetic_tenant_reference_site',
        status: 'active_preview',
        sourceReferences: definition.sourceReferences,
        productBehaviorImplemented: false
      })
    ),
    workflowRunRows: Object.freeze([]),
    taskRows: runtimeSnapshot.tasks.map((task) =>
      Object.freeze({
        syntheticRowKey: `m04-task-row-${task.taskKey}`,
        sourceSqlObject: 'aura.m04_task',
        taskKey: task.taskKey,
        workflowKey: task.workflowKey,
        taskLabel: task.taskLabel,
        queueLabel: task.queueLabel,
        ownerRoleLabel: task.ownerRoleLabel,
        dueWindowLabel: task.dueWindowLabel,
        statusLabel: task.statusLabel,
        tenantLabel: 'synthetic_tenant_reference_site',
        rowVersion: 1,
        sourceReferences: task.sourceReferences,
        auditRef: 'not_persisted',
        productBehaviorImplemented: false
      })
    ),
    assignmentRows: Object.freeze([]),
    outcomeRows: Object.freeze([]),
    idempotencyRecords: Object.freeze([]),
    auditRef: 'not_persisted'
  });
}

let m04SyntheticWorkflowDatabaseSnapshot = buildM04SyntheticWorkflowDatabaseInitialSnapshot();

function workflowDatabaseDefinitionForKey(workflowKey) {
  return m04SyntheticWorkflowDatabaseSnapshot.workflowDefinitionRows.find((row) => row.workflowKey === workflowKey);
}

function workflowDatabaseTaskForKey(taskKey) {
  return m04SyntheticWorkflowDatabaseSnapshot.taskRows.find((row) => row.taskKey === taskKey);
}

function workflowDatabaseRecordForKey(idempotencyKey) {
  return m04SyntheticWorkflowDatabaseSnapshot.idempotencyRecords.find((record) => record.idempotencyKey === idempotencyKey);
}

function replaceWorkflowDatabaseTask(nextTaskRow) {
  m04SyntheticWorkflowDatabaseSnapshot = deepFreeze({
    ...m04SyntheticWorkflowDatabaseSnapshot,
    taskRows: m04SyntheticWorkflowDatabaseSnapshot.taskRows.map((taskRow) =>
      taskRow.taskKey === nextTaskRow.taskKey ? nextTaskRow : taskRow
    )
  });
  return m04SyntheticWorkflowDatabaseSnapshot;
}

function addWorkflowDatabaseIdempotencyRecord(record) {
  m04SyntheticWorkflowDatabaseSnapshot = deepFreeze({
    ...m04SyntheticWorkflowDatabaseSnapshot,
    idempotencyRecords: [...m04SyntheticWorkflowDatabaseSnapshot.idempotencyRecords, record]
  });
  return m04SyntheticWorkflowDatabaseSnapshot;
}

function workflowDatabaseIdempotencyKey(request, action, subjectKey) {
  const provided = sanitizeSafeToken(request.idempotencyKey, '');
  if (provided) return provided;
  return `m04:${request.tenantLabel ?? 'synthetic_tenant_reference_site'}:${action}:${subjectKey}:v${request.clientStateVersion ?? 'synthetic'}`;
}

function startWorkflowDatabasePreview(request) {
  const definition = workflowDatabaseDefinitionForKey(request.workflowKey);
  if (!definition) return m04SyntheticWorkflowDatabaseSnapshot;
  const workflowRunKey = sanitizeSafeToken(request.workflowRunKey, workflowRunKeyForWorkflow(request.workflowKey));
  const idempotencyKey = workflowDatabaseIdempotencyKey(request, 'start_synthetic_workflow_preview', workflowRunKey);
  if (workflowDatabaseRecordForKey(idempotencyKey)) return m04SyntheticWorkflowDatabaseSnapshot;
  if (m04SyntheticWorkflowDatabaseSnapshot.workflowRunRows.some((row) => row.workflowRunKey === workflowRunKey)) return m04SyntheticWorkflowDatabaseSnapshot;

  m04SyntheticWorkflowDatabaseSnapshot = deepFreeze({
    ...m04SyntheticWorkflowDatabaseSnapshot,
    workflowRunRows: [
      ...m04SyntheticWorkflowDatabaseSnapshot.workflowRunRows,
      Object.freeze({
        syntheticRowKey: `m04-run-row-${workflowRunKey}`,
        sourceSqlObject: 'aura.m04_workflow_run',
        workflowRunKey,
        workflowKey: request.workflowKey,
        queueLabel: definition.queueLabel,
        statusLabel: 'preview_started',
        tenantLabel: sanitizeLabel(request.tenantLabel, 'synthetic_tenant_reference_site', allowedTenantLabels),
        sourceReferences,
        auditRef: 'not_persisted',
        disabledBehaviorFlags: workflowDatabaseDisabledBehaviorFlags()
      })
    ]
  });
  return addWorkflowDatabaseIdempotencyRecord(
    Object.freeze({
      idempotencyKey,
      action: 'start_synthetic_workflow_preview',
      subjectKey: workflowRunKey,
      resultLabel: 'workflow_preview_started_once',
      auditRef: 'not_persisted'
    })
  );
}

function assignWorkflowDatabaseTask(request) {
  const task = workflowDatabaseTaskForKey(request.taskKey);
  if (!task) return m04SyntheticWorkflowDatabaseSnapshot;
  const ownerRoleLabel = sanitizeLabel(request.ownerRoleLabel, 'Synthetic workflow reviewer', allowedOwnerRoleLabels);
  const idempotencyKey = workflowDatabaseIdempotencyKey(request, 'assign_synthetic_task', `${request.taskKey}:${ownerRoleLabel}`);
  if (workflowDatabaseRecordForKey(idempotencyKey)) return m04SyntheticWorkflowDatabaseSnapshot;

  replaceWorkflowDatabaseTask(
    Object.freeze({
      ...task,
      ownerRoleLabel,
      statusLabel: task.statusLabel === 'completed' ? 'completed' : 'assigned_locally',
      rowVersion: task.statusLabel === 'completed' ? task.rowVersion : task.rowVersion + 1,
      auditRef: 'not_persisted'
    })
  );
  m04SyntheticWorkflowDatabaseSnapshot = deepFreeze({
    ...m04SyntheticWorkflowDatabaseSnapshot,
    assignmentRows: [
      ...m04SyntheticWorkflowDatabaseSnapshot.assignmentRows,
      Object.freeze({
        syntheticRowKey: `m04-assignment-row-${request.taskKey}-${ownerRoleLabel.replaceAll(' ', '-')}`,
        sourceSqlObject: 'aura.m04_task_assignment',
        taskKey: request.taskKey,
        ownerRoleLabel,
        assignmentStatusLabel: 'assigned_locally',
        auditRef: 'not_persisted'
      })
    ]
  });
  return addWorkflowDatabaseIdempotencyRecord(
    Object.freeze({
      idempotencyKey,
      action: 'assign_synthetic_task',
      subjectKey: request.taskKey,
      resultLabel: 'task_assignment_recorded_once',
      auditRef: 'not_persisted'
    })
  );
}

function completeWorkflowDatabaseTask(request) {
  const task = workflowDatabaseTaskForKey(request.taskKey);
  if (!task) return m04SyntheticWorkflowDatabaseSnapshot;
  const outcomeLabel = sanitizeLabel(request.outcomeLabel, 'synthetic_task_completed', allowedOutcomeLabels);
  const idempotencyKey = workflowDatabaseIdempotencyKey(request, 'complete_synthetic_task', `${request.taskKey}:${outcomeLabel}`);
  if (workflowDatabaseRecordForKey(idempotencyKey)) return m04SyntheticWorkflowDatabaseSnapshot;

  replaceWorkflowDatabaseTask(
    Object.freeze({
      ...task,
      statusLabel: 'completed',
      rowVersion: task.statusLabel === 'completed' ? task.rowVersion : task.rowVersion + 1,
      auditRef: 'not_persisted'
    })
  );
  m04SyntheticWorkflowDatabaseSnapshot = deepFreeze({
    ...m04SyntheticWorkflowDatabaseSnapshot,
    outcomeRows: [
      ...m04SyntheticWorkflowDatabaseSnapshot.outcomeRows,
      Object.freeze({
        syntheticRowKey: `m04-outcome-row-${request.taskKey}-${outcomeLabel}`,
        sourceSqlObject: 'aura.m04_task_outcome',
        taskKey: request.taskKey,
        outcomeLabel,
        outcomeStatusLabel: 'completed_locally',
        auditRef: 'not_persisted'
      })
    ]
  });
  return addWorkflowDatabaseIdempotencyRecord(
    Object.freeze({
      idempotencyKey,
      action: 'complete_synthetic_task',
      subjectKey: request.taskKey,
      resultLabel: 'task_completion_recorded_once',
      auditRef: 'not_persisted'
    })
  );
}

export function resetM04SyntheticWorkflowDatabaseRepository() {
  m04SyntheticWorkflowDatabaseSnapshot = buildM04SyntheticWorkflowDatabaseInitialSnapshot();
  return m04SyntheticWorkflowDatabaseSnapshot;
}

function buildM04SyntheticWorkflowDatabaseErrors(request, action) {
  const errors = buildErrors(request, action);
  for (const key of Object.keys(request)) {
    if (![...allowedRequestLabels, 'idempotencyKey'].includes(key)) {
      errors.push(
        Object.freeze({
          code: 'M04_SYNTHETIC_WORKFLOW_DB_UNSUPPORTED_FIELD',
          fieldPath: '$.request',
          message: 'Unsupported request label for M04 synthetic workflow database harness',
          rawValueEchoed: false
        })
      );
    }
  }
  return errors;
}

function buildM04SyntheticWorkflowDatabaseEnvelope({ request, action, snapshot, errors }) {
  const completedTaskCount = snapshot.taskRows.filter((task) => task.statusLabel === 'completed').length;
  const openTaskCount = snapshot.taskRows.filter((task) => task.statusLabel !== 'completed').length;

  return deepFreeze({
    requestId: sanitizeSafeToken(request.requestId, 'request-label-not-provided'),
    tenantId: sanitizeLabel(request.tenantLabel, 'synthetic_tenant_reference_site', allowedTenantLabels),
    data:
      errors.length === 0
        ? {
            moduleId: 'M04',
            actionLabel: action,
            storeScope: snapshot.storeScope,
            storeType: snapshot.storeType,
            seedVersion: snapshot.seedVersion,
            sourceSqlObjects: snapshot.sourceSqlObjects,
            workflowDefinitionRowCount: snapshot.workflowDefinitionRows.length,
            workflowRunRowCount: snapshot.workflowRunRows.length,
            taskRowCount: snapshot.taskRows.length,
            assignmentRowCount: snapshot.assignmentRows.length,
            outcomeRowCount: snapshot.outcomeRows.length,
            idempotencyRecordCount: snapshot.idempotencyRecords.length,
            openTaskCount,
            completedTaskCount,
            workflowDefinitionRows: snapshot.workflowDefinitionRows,
            workflowRunRows: snapshot.workflowRunRows,
            taskRows: snapshot.taskRows,
            assignmentRows: snapshot.assignmentRows,
            outcomeRows: snapshot.outcomeRows,
            idempotencyRecords: snapshot.idempotencyRecords,
            sourceLabels: m04SyntheticWorkflowPersistenceDecisionPolicy.sourceArtifacts,
            disabledBehaviorFlags: workflowDatabaseDisabledBehaviorFlags()
          }
        : null,
    warnings: Object.freeze([
      Object.freeze({
        code: 'M04_SYNTHETIC_WORKFLOW_DB_HARNESS_ONLY',
        message: 'Synthetic workflow/task database persistence uses an in-process harness and is not a live database connection'
      }),
      Object.freeze({
        code: 'M04_SYNTHETIC_WORKFLOW_NO_WORKERS',
        message: 'Workflow workers, queue runners, schedulers, routing, and event advancement remain disabled'
      })
    ]),
    errors: Object.freeze(errors),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false,
      actorRoleLabel: sanitizeLabel(request.actorRoleLabel, 'synthetic_workflow_reviewer', allowedActorRoleLabels)
    })
  });
}

export const m04SyntheticWorkflowDatabaseRepositorySafety = Object.freeze({
  syntheticDataOnly: true,
  databaseBackedSyntheticPersistenceImplemented: true,
  usesSyntheticDatabaseHarness: true,
  sourceSqlObjectsMapped: true,
  deterministicSeedImplemented: true,
  deterministicResetImplemented: true,
  idempotencyImplemented: true,
  rollbackProbeImplemented: true,
  liveDatabaseConnectionConfigured: false,
  externalDatabaseAccess: false,
  databaseClientConfigured: false,
  sqlMigrationAdded: false,
  sqlStatementExecuted: false,
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  startsWorker: false,
  registersQueueRunner: false,
  registersScheduler: false,
  emitsEvents: false,
  consumesEvents: false,
  advancesWorkflowFromEvents: false,
  performsWorkflowRouting: false,
  callsApis: false,
  callsExternalSystems: false,
  performsWriteback: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const m04SyntheticWorkflowDatabaseRepositoryPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1144',
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M04',
  repositoryName: 'M04 process-local synthetic workflow/task database harness',
  sourceSqlObjects: m04SyntheticWorkflowSourceSqlObjects,
  canonicalEnvelopeFields: canonicalRuntimeEnvelopeFields,
  allowedActions,
  allowedRequestLabels: Object.freeze([...allowedRequestLabels, 'idempotencyKey']),
  storeBoundary: 'process_local_synthetic_database_harness',
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  safety: m04SyntheticWorkflowDatabaseRepositorySafety
});

export const m04SyntheticWorkflowDatabaseRepository = Object.freeze({
  storeScope: 'm04_synthetic_workflow_database_harness',
  storeType: 'process_local_synthetic_database_harness',
  readSnapshot: () => m04SyntheticWorkflowDatabaseSnapshot,
  reset: resetM04SyntheticWorkflowDatabaseRepository
});

export function handleM04SyntheticWorkflowDatabaseRequest(request = {}) {
  const action = typeof request.action === 'string' ? request.action : 'read_workflow_snapshot';
  const errors = buildM04SyntheticWorkflowDatabaseErrors(request, action);
  let snapshot = m04SyntheticWorkflowDatabaseSnapshot;

  if (errors.length === 0 && action === 'start_synthetic_workflow_preview') {
    snapshot = startWorkflowDatabasePreview(request);
  } else if (errors.length === 0 && action === 'assign_synthetic_task') {
    snapshot = assignWorkflowDatabaseTask(request);
  } else if (errors.length === 0 && action === 'complete_synthetic_task') {
    snapshot = completeWorkflowDatabaseTask(request);
  } else if (errors.length === 0 && action === 'reset_synthetic_workflows') {
    snapshot = resetM04SyntheticWorkflowDatabaseRepository();
  }

  return buildM04SyntheticWorkflowDatabaseEnvelope({ request, action, snapshot, errors });
}

export function runM04SyntheticWorkflowDatabaseRollbackProbe() {
  const before = m04SyntheticWorkflowDatabaseSnapshot;
  const probeTask = before.taskRows.find((task) => task.statusLabel !== 'completed') ?? before.taskRows[0];
  const beforeCompletedTaskCount = before.taskRows.filter((task) => task.statusLabel === 'completed').length;
  const completeResponse = handleM04SyntheticWorkflowDatabaseRequest({
    action: 'complete_synthetic_task',
    taskKey: probeTask.taskKey,
    outcomeLabel: 'rollback_probe_local_restore',
    idempotencyKey: `m04-rollback-probe-${probeTask.taskKey}-${before.idempotencyRecords.length}`
  });
  const afterMutation = m04SyntheticWorkflowDatabaseSnapshot;
  m04SyntheticWorkflowDatabaseSnapshot = before;
  return deepFreeze({
    ok:
      completeResponse.errors.length === 0 &&
      afterMutation.taskRows.filter((task) => task.statusLabel === 'completed').length === beforeCompletedTaskCount + (probeTask.statusLabel === 'completed' ? 0 : 1) &&
      m04SyntheticWorkflowDatabaseSnapshot === before,
    sourceSqlObjects: m04SyntheticWorkflowSourceSqlObjects,
    rollbackMode: 'process_local_snapshot_restore_probe_only',
    durableRollbackExecuted: false,
    performsDatabaseAccess: false,
    auditRef: 'not_persisted'
  });
}

export function buildM04SyntheticWorkflowDatabaseRepositoryReport() {
  resetM04SyntheticWorkflowDatabaseRepository();
  const readResponse = handleM04SyntheticWorkflowDatabaseRequest({ action: 'read_workflow_snapshot' });
  const startResponse = handleM04SyntheticWorkflowDatabaseRequest({
    action: 'start_synthetic_workflow_preview',
    workflowKey: 'm04.previsit-readiness-preview',
    workflowRunKey: 'm04-db-run-previsit',
    idempotencyKey: 'm04-db-start-previsit',
    actorRoleLabel: 'M04 workflow reviewer',
    tenantLabel: 'synthetic_tenant_reference_site'
  });
  const repeatedStartResponse = handleM04SyntheticWorkflowDatabaseRequest({
    action: 'start_synthetic_workflow_preview',
    workflowKey: 'm04.previsit-readiness-preview',
    workflowRunKey: 'm04-db-run-previsit',
    idempotencyKey: 'm04-db-start-previsit'
  });
  const assignResponse = handleM04SyntheticWorkflowDatabaseRequest({
    action: 'assign_synthetic_task',
    taskKey: 'm04-task-previsit-records-ready',
    ownerRoleLabel: 'MA Pod 2',
    idempotencyKey: 'm04-db-assign-records',
    actorRoleLabel: 'M04 workflow reviewer'
  });
  const completeResponse = handleM04SyntheticWorkflowDatabaseRequest({
    action: 'complete_synthetic_task',
    taskKey: 'm04-task-previsit-records-ready',
    outcomeLabel: 'staff_ready_for_human_review',
    idempotencyKey: 'm04-db-complete-records'
  });
  const repeatedCompleteResponse = handleM04SyntheticWorkflowDatabaseRequest({
    action: 'complete_synthetic_task',
    taskKey: 'm04-task-previsit-records-ready',
    outcomeLabel: 'staff_ready_for_human_review',
    idempotencyKey: 'm04-db-complete-records'
  });
  const unknownTaskResponse = handleM04SyntheticWorkflowDatabaseRequest({
    action: 'complete_synthetic_task',
    taskKey: 'patient Jane Doe MRN 123'
  });
  const unsupportedActionResponse = handleM04SyntheticWorkflowDatabaseRequest({
    action: 'route_real_workflow',
    taskKey: 'm04-task-previsit-records-ready'
  });
  const unsupportedFieldResponse = handleM04SyntheticWorkflowDatabaseRequest({
    action: 'read_workflow_snapshot',
    patientName: 'Jane Doe'
  });
  const rollbackProbe = runM04SyntheticWorkflowDatabaseRollbackProbe();
  const resetResponse = handleM04SyntheticWorkflowDatabaseRequest({ action: 'reset_synthetic_workflows' });
  const forbiddenSubstrings = Object.freeze([
    'Jane Doe',
    'MRN 123',
    'DOB',
    'SSN',
    'patientName',
    'route_real_workflow',
    'secret',
    'token',
    'clinical free text',
    'billing free text'
  ]);
  const serializedUnsafe = JSON.stringify({ unknownTaskResponse, unsupportedActionResponse, unsupportedFieldResponse });

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: m04SyntheticWorkflowDatabaseRepositoryPolicy,
    readResponse,
    startResponse,
    repeatedStartResponse,
    assignResponse,
    completeResponse,
    repeatedCompleteResponse,
    resetResponse,
    unknownTaskResponse,
    unsupportedActionResponse,
    unsupportedFieldResponse,
    rollbackProbe,
    sourceSqlObjects: m04SyntheticWorkflowSourceSqlObjects,
    workflowDefinitionRowCount: readResponse.data.workflowDefinitionRowCount,
    workflowRunRowCountAfterRepeat: repeatedStartResponse.data.workflowRunRowCount,
    taskRowCount: readResponse.data.taskRowCount,
    assignmentRowCountAfterAssign: assignResponse.data.assignmentRowCount,
    outcomeRowCountAfterRepeat: repeatedCompleteResponse.data.outcomeRowCount,
    idempotencyRecordCountAfterRepeat: repeatedCompleteResponse.data.idempotencyRecordCount,
    resetCompletedTaskCount: resetResponse.data.completedTaskCount,
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => serializedUnsafe.toLowerCase().includes(substring.toLowerCase()))),
    safety: m04SyntheticWorkflowDatabaseRepositorySafety
  });
}

export function validateM04SyntheticWorkflowDatabaseRepository() {
  const report = buildM04SyntheticWorkflowDatabaseRepositoryReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M04 workflow DB repository policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1144') errors.push('M04 workflow DB repository must cite SPEC_GAP-1144');
  if (report.sourceSqlObjects.length !== 5) errors.push('M04 workflow DB repository must map five source SQL objects');
  if (report.workflowDefinitionRowCount !== 2) errors.push('M04 workflow DB repository must seed two workflow definitions');
  if (report.taskRowCount !== 3) errors.push('M04 workflow DB repository must seed three synthetic tasks');
  if (report.workflowRunRowCountAfterRepeat !== 1) errors.push('workflow start must be idempotent');
  if (report.assignmentRowCountAfterAssign !== 1) errors.push('task assignment must create one synthetic assignment row');
  if (report.outcomeRowCountAfterRepeat !== 1) errors.push('task completion must be idempotent');
  if (report.idempotencyRecordCountAfterRepeat !== 3) errors.push('idempotency records must cover start, assign, and complete only once');
  if (report.resetCompletedTaskCount !== 0) errors.push('reset must clear completed task state');
  if (report.rollbackProbe.ok !== true) errors.push('rollback probe must pass');
  if (report.unknownTaskResponse.data !== null) errors.push('unknown task response must not include data');
  if (report.unsupportedActionResponse.data !== null) errors.push('unsupported action response must not include data');
  if (report.unsupportedFieldResponse.data !== null) errors.push('unsupported field response must not include data');
  if (report.forbiddenMatches.length !== 0) errors.push(`M04 workflow DB repository echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);
  if (report.completeResponse.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.completeResponse.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible role scaffolding only');

  for (const [key, value] of Object.entries(m04SyntheticWorkflowDatabaseRepositorySafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'databaseBackedSyntheticPersistenceImplemented' ||
      key === 'usesSyntheticDatabaseHarness' ||
      key === 'sourceSqlObjectsMapped' ||
      key === 'deterministicSeedImplemented' ||
      key === 'deterministicResetImplemented' ||
      key === 'idempotencyImplemented' ||
      key === 'rollbackProbeImplemented'
    ) {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  return deepFreeze({
    ok: errors.length === 0,
    errors,
    report
  });
}

export const m04WorkflowDbSchemaDecisionSafety = Object.freeze({
  syntheticDataOnly: true,
  schemaDecisionImplemented: true,
  sourceSqlObjectsLocked: true,
  tenantLabelsDefined: true,
  idempotencyLabelsDefined: true,
  rollbackBoundaryDefined: true,
  noWorkerPolicyDefined: true,
  databasePersistenceImplemented: false,
  liveDatabaseConnectionConfigured: false,
  externalDatabaseAccess: false,
  databaseClientConfigured: false,
  sqlMigrationAdded: false,
  sqlStatementGenerated: false,
  sqlStatementExecuted: false,
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
  startsWorker: false,
  registersQueueRunner: false,
  registersScheduler: false,
  emitsEvents: false,
  consumesEvents: false,
  advancesWorkflowFromEvents: false,
  performsWorkflowRouting: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  callsApis: false,
  callsExternalSystems: false,
  sendsPatientCommunications: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const m04WorkflowDbSchemaDecisionPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1161',
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M04',
  checkpoint: 70,
  decision: 'lock_existing_source_backed_workflow_task_schema_labels_only',
  selectedSourceSqlObjects: m04SyntheticWorkflowSourceSqlObjects,
  deferredSourceSqlObjects: Object.freeze(['aura.m04_queue', 'aura.m04_sla_policy', 'aura.m04_escalation_rule']),
  tenantMapping: 'synthetic_tenant_reference_site_label_only',
  siteMapping: 'Reference Site 01 label only',
  idempotencyPolicy: 'idempotencyKey_label_plus_action_subject_owner_outcome_client_version_for_process_local_harness_only',
  auditPolicy: 'auditRef_not_persisted',
  rollbackPolicy: 'process_local_snapshot_restore_probe_only',
  noWorkerPolicy: 'workers_queue_runners_schedulers_and_workflow_routing_blocked',
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1161-m04-workflow-db-schema-decision.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_workflow_definition',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_workflow_run',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task_assignment',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task_outcome',
    'packages/workflows/src/index.mjs'
  ]),
  durablePersistenceAuthorized: false,
  liveDatabaseAccessAuthorized: false,
  workflowWorkerAuthorized: false,
  implementationAuthorized: false,
  safety: m04WorkflowDbSchemaDecisionSafety
});

export const m04WorkflowSqlMigrationDecisionSafety = Object.freeze({
  syntheticDataOnly: true,
  sqlMigrationDecisionImplemented: true,
  migrationFileAdded: false,
  migrationScaffoldAdded: false,
  sqlStatementGenerated: false,
  sqlStatementExecuted: false,
  liveDatabaseConnectionConfigured: false,
  externalDatabaseAccess: false,
  databaseClientConfigured: false,
  durableDatabasePersistenceImplemented: false,
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
  startsWorker: false,
  registersQueueRunner: false,
  registersScheduler: false,
  emitsEvents: false,
  consumesEvents: false,
  advancesWorkflowFromEvents: false,
  performsWorkflowRouting: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  callsApis: false,
  callsExternalSystems: false,
  sendsPatientCommunications: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const m04WorkflowSqlMigrationDecisionPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1162',
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M04',
  checkpoint: 71,
  predecessorSpecGapId: m04WorkflowDbSchemaDecisionPolicy.specGapId,
  decision: 'do_not_add_sql_migration_or_migration_scaffold_in_this_tranche',
  selectedSourceSqlObjects: m04SyntheticWorkflowSourceSqlObjects,
  futureMigrationPrerequisites: Object.freeze([
    'synthetic_environment_database_target',
    'tenant_site_seed_identity_policy',
    'workflow_run_task_assignment_outcome_transaction_policy',
    'audit_access_log_boundary',
    'rollback_and_cleanup_plan',
    'migration_test_database_policy',
    'worker_activation_and_no_worker_transition_policy'
  ]),
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1162-m04-workflow-sql-migration-decision.md',
    'docs/spec-gaps/SPEC_GAP-1161-m04-workflow-db-schema-decision.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M04',
    'packages/workflows/src/index.mjs'
  ]),
  implementationAuthorized: false,
  safety: m04WorkflowSqlMigrationDecisionSafety
});

function workflowDbAdapterPreviewDisabledBehaviorFlags() {
  return Object.freeze({
    opensDatabaseConnection: false,
    executesSql: false,
    generatesSql: false,
    readsLiveDatabase: false,
    writesLiveDatabase: false,
    persistsWorkflowRecords: false,
    startsWorker: false,
    registersQueueRunner: false,
    registersScheduler: false,
    routesWorkflow: false,
    emitsEvents: false,
    consumesEvents: false,
    persistsAuditRecords: false,
    enforcesRbac: false,
    callsApis: false,
    callsExternalSystems: false,
    productBehaviorImplemented: false,
    productionBehaviorImplemented: false
  });
}

const m04WorkflowDbAdapterAllowedPreviewMethods = Object.freeze([
  'read_snapshot_preview',
  'seed_reset_preview',
  'idempotency_preview',
  'rollback_probe_preview'
]);

const m04WorkflowDbAdapterBlockedMethods = Object.freeze([
  'connect',
  'query',
  'executeSql',
  'insertWorkflowRun',
  'updateTaskRow',
  'persistAssignment',
  'persistOutcome',
  'persistAuditRecord',
  'startWorker',
  'registerQueueRunner',
  'routeWorkflow'
]);

function safeWorkflowAdapterMethodName(input) {
  if (typeof input !== 'string') return 'unknown_method';
  if (m04WorkflowDbAdapterAllowedPreviewMethods.includes(input)) return input;
  if (m04WorkflowDbAdapterBlockedMethods.includes(input)) return input;
  return 'unknown_method';
}

export const m04WorkflowDbAdapterPreviewSafety = Object.freeze({
  syntheticDataOnly: true,
  adapterPreviewImplemented: true,
  usesProcessLocalSyntheticDatabaseHarness: true,
  liveDatabaseConnectionConfigured: false,
  externalDatabaseAccess: false,
  databaseClientConfigured: false,
  sqlMigrationAdded: false,
  sqlStatementGenerated: false,
  sqlStatementExecuted: false,
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
  persistsWorkflowRecords: false,
  startsWorker: false,
  registersQueueRunner: false,
  registersScheduler: false,
  emitsEvents: false,
  consumesEvents: false,
  advancesWorkflowFromEvents: false,
  performsWorkflowRouting: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  callsApis: false,
  callsExternalSystems: false,
  sendsPatientCommunications: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const m04WorkflowDbAdapterPreviewPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1163',
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M04',
  checkpoint: 72,
  predecessorSpecGapIds: Object.freeze([m04WorkflowDbSchemaDecisionPolicy.specGapId, m04WorkflowSqlMigrationDecisionPolicy.specGapId]),
  previewKind: 'import_only_adapter_preview_over_process_local_synthetic_workflow_database_harness',
  selectedSourceSqlObjects: m04SyntheticWorkflowSourceSqlObjects,
  allowedPreviewMethods: m04WorkflowDbAdapterAllowedPreviewMethods,
  blockedExecutableMethods: m04WorkflowDbAdapterBlockedMethods,
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1163-m04-workflow-db-adapter-preview.md',
    'docs/spec-gaps/SPEC_GAP-1161-m04-workflow-db-schema-decision.md',
    'docs/spec-gaps/SPEC_GAP-1162-m04-workflow-sql-migration-decision.md',
    'packages/workflows/src/index.mjs'
  ]),
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  implementationAuthorized: true,
  executableDatabaseAdapterAuthorized: false,
  safety: m04WorkflowDbAdapterPreviewSafety
});

export function previewM04WorkflowDatabaseAdapterCall(input = {}) {
  const methodName = safeWorkflowAdapterMethodName(input.methodName);
  const repositorySnapshot = m04SyntheticWorkflowDatabaseRepository.readSnapshot();
  const isAllowedPreviewMethod = m04WorkflowDbAdapterAllowedPreviewMethods.includes(methodName);
  const isBlockedExecutableMethod = m04WorkflowDbAdapterBlockedMethods.includes(methodName);

  return deepFreeze({
    ok: isAllowedPreviewMethod,
    methodName: isAllowedPreviewMethod || isBlockedExecutableMethod ? methodName : 'unknown_method',
    moduleId: 'M04',
    previewKind: m04WorkflowDbAdapterPreviewPolicy.previewKind,
    sourceSqlObjects: m04SyntheticWorkflowSourceSqlObjects,
    rowCounts: Object.freeze({
      workflowDefinitionRows: repositorySnapshot.workflowDefinitionRows.length,
      workflowRunRows: repositorySnapshot.workflowRunRows.length,
      taskRows: repositorySnapshot.taskRows.length,
      assignmentRows: repositorySnapshot.assignmentRows.length,
      outcomeRows: repositorySnapshot.outcomeRows.length,
      idempotencyRecords: repositorySnapshot.idempotencyRecords.length
    }),
    errorCode: isAllowedPreviewMethod ? null : 'M04_WORKFLOW_DB_ADAPTER_METHOD_BLOCKED',
    rawValueEchoed: false,
    disabledBehaviorFlags: workflowDbAdapterPreviewDisabledBehaviorFlags(),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    })
  });
}

function forbiddenWorkflowRuntimeMatches(value) {
  const serialized = JSON.stringify(value);
  const forbiddenSubstrings = Object.freeze([
    'Jane Doe',
    'MRN 123',
    'DOB',
    'SSN',
    'phone',
    'email',
    'address',
    'secret-token',
    'payload snippet',
    'clinical free text',
    'billing free text',
    'live patient'
  ]);
  return Object.freeze(forbiddenSubstrings.filter((substring) => serialized.toLowerCase().includes(substring.toLowerCase())));
}

export function buildM04RuntimeTransitionCheckpoints70to72Report() {
  const repositoryValidation = validateM04SyntheticWorkflowDatabaseRepository();
  const repositoryReport = buildM04SyntheticWorkflowDatabaseRepositoryReport();
  const readSnapshotPreview = previewM04WorkflowDatabaseAdapterCall({ methodName: 'read_snapshot_preview' });
  const rollbackProbePreview = previewM04WorkflowDatabaseAdapterCall({ methodName: 'rollback_probe_preview' });
  const blockedExecutionPreview = previewM04WorkflowDatabaseAdapterCall({ methodName: 'executeSql' });
  const unknownUnsafePreview = previewM04WorkflowDatabaseAdapterCall({ methodName: 'patient Jane Doe MRN 123' });

  const report = deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    checkpointRange: '70-72',
    checkpointOrders: Object.freeze([70, 71, 72]),
    specGapIds: Object.freeze([
      m04WorkflowDbSchemaDecisionPolicy.specGapId,
      m04WorkflowSqlMigrationDecisionPolicy.specGapId,
      m04WorkflowDbAdapterPreviewPolicy.specGapId
    ]),
    schemaDecision: m04WorkflowDbSchemaDecisionPolicy,
    sqlMigrationDecision: m04WorkflowSqlMigrationDecisionPolicy,
    adapterPreview: m04WorkflowDbAdapterPreviewPolicy,
    repositoryValidationOk: repositoryValidation.ok,
    repositoryRowCounts: Object.freeze({
      workflowDefinitionRows: repositoryReport.workflowDefinitionRowCount,
      taskRows: repositoryReport.taskRowCount,
      workflowRunRowsAfterRepeat: repositoryReport.workflowRunRowCountAfterRepeat,
      assignmentRowsAfterAssign: repositoryReport.assignmentRowCountAfterAssign,
      outcomeRowsAfterRepeat: repositoryReport.outcomeRowCountAfterRepeat,
      idempotencyRecordsAfterRepeat: repositoryReport.idempotencyRecordCountAfterRepeat
    }),
    readSnapshotPreview,
    rollbackProbePreview,
    blockedExecutionPreview,
    unknownUnsafePreview,
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    safety: Object.freeze({
      schemaDecision: m04WorkflowDbSchemaDecisionSafety,
      sqlMigrationDecision: m04WorkflowSqlMigrationDecisionSafety,
      adapterPreview: m04WorkflowDbAdapterPreviewSafety
    })
  });

  return deepFreeze({
    ...report,
    forbiddenMatches: forbiddenWorkflowRuntimeMatches(report)
  });
}

export function validateM04RuntimeTransitionCheckpoints70to72() {
  const report = buildM04RuntimeTransitionCheckpoints70to72Report();
  const errors = [];

  if (report.specGapIds.join(',') !== 'SPEC_GAP-1161,SPEC_GAP-1162,SPEC_GAP-1163') {
    errors.push('checkpoint 70-72 report must cite SPEC_GAP-1161 through SPEC_GAP-1163');
  }
  if (report.schemaDecision.selectedSourceSqlObjects.length !== 5) errors.push('schema decision must lock five selected source SQL objects');
  if (report.schemaDecision.deferredSourceSqlObjects.length !== 3) errors.push('schema decision must defer queue, SLA, and escalation source objects');
  if (report.schemaDecision.liveDatabaseAccessAuthorized !== false) errors.push('live database access must remain unauthorized');
  if (report.schemaDecision.workflowWorkerAuthorized !== false) errors.push('workflow workers must remain unauthorized');
  if (report.sqlMigrationDecision.safety.migrationFileAdded !== false) errors.push('SQL migration file must not be added');
  if (report.sqlMigrationDecision.safety.sqlStatementGenerated !== false) errors.push('SQL statements must not be generated');
  if (report.sqlMigrationDecision.safety.sqlStatementExecuted !== false) errors.push('SQL statements must not be executed');
  if (report.adapterPreview.executableDatabaseAdapterAuthorized !== false) errors.push('executable database adapter must remain unauthorized');
  if (report.repositoryValidationOk !== true) errors.push('existing M04 synthetic workflow DB harness validation must pass');
  if (report.repositoryRowCounts.workflowDefinitionRows !== 2) errors.push('adapter preview must observe two workflow definitions');
  if (report.repositoryRowCounts.taskRows !== 3) errors.push('adapter preview must observe three synthetic task rows');
  if (report.readSnapshotPreview.ok !== true) errors.push('read snapshot adapter preview must be allowed');
  if (report.rollbackProbePreview.ok !== true) errors.push('rollback probe adapter preview must be allowed');
  if (report.blockedExecutionPreview.ok !== false) errors.push('executeSql preview must be blocked');
  if (report.blockedExecutionPreview.disabledBehaviorFlags.executesSql !== false) errors.push('executeSql preview must not execute SQL');
  if (report.unknownUnsafePreview.methodName !== 'unknown_method') errors.push('unknown unsafe adapter method must be sanitized');
  if (report.unknownUnsafePreview.rawValueEchoed !== false) errors.push('unknown unsafe adapter method must not echo raw values');
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible role scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`checkpoint 70-72 report echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const safety of [m04WorkflowDbSchemaDecisionSafety, m04WorkflowSqlMigrationDecisionSafety, m04WorkflowDbAdapterPreviewSafety]) {
    for (const [key, value] of Object.entries(safety)) {
      const allowedTrue = new Set([
        'syntheticDataOnly',
        'schemaDecisionImplemented',
        'sourceSqlObjectsLocked',
        'tenantLabelsDefined',
        'idempotencyLabelsDefined',
        'rollbackBoundaryDefined',
        'noWorkerPolicyDefined',
        'sqlMigrationDecisionImplemented',
        'adapterPreviewImplemented',
        'usesProcessLocalSyntheticDatabaseHarness'
      ]);
      if (allowedTrue.has(key)) {
        if (value !== true) errors.push(`${key} must remain true`);
      } else if (value !== false) {
        errors.push(`${key} must remain false`);
      }
    }
  }

  return deepFreeze({
    ok: errors.length === 0,
    errors,
    report
  });
}

export const m04SyntheticEventWorkflowCorrelationDecisionSafety = Object.freeze({
  syntheticDataOnly: true,
  decisionPacketImplemented: true,
  correlationLabelsDefined: true,
  eventEmissionImplemented: false,
  eventConsumptionImplemented: false,
  workflowAdvancementImplemented: false,
  workflowTaskCreationFromEventsImplemented: false,
  startsWorker: false,
  registersQueueRunner: false,
  registersScheduler: false,
  emitsEvents: false,
  consumesEvents: false,
  advancesWorkflowFromEvents: false,
  performsWorkflowRouting: false,
  persistsEventEnvelopes: false,
  persistsWorkflowRecords: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  callsApis: false,
  callsExternalSystems: false,
  sendsPatientCommunications: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const m04SyntheticEventWorkflowCorrelationDecisionPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1151',
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M04',
  implementation: 'metadata_only_event_to_workflow_correlation_decision',
  eventSource: 'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M04',
  workflowSource: 'packages/workflows/src/index.mjs',
  correlationBoundary: 'labels_only_no_event_consumption_no_workflow_advancement',
  eventCorrelationLabelCount: m04EventCorrelationLabels.length,
  workflowDefinitionCount: workflowDefinitions.length,
  taskLabelCount: initialTasks().length,
  implementationAuthorized: false,
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1151-event-to-workflow-correlation-decision.md',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M04',
    'packages/events/src/index.mjs',
    'packages/workflows/src/index.mjs'
  ]),
  safety: m04SyntheticEventWorkflowCorrelationDecisionSafety
});

export const m04SyntheticEventWorkflowCorrelationMatrix = deepFreeze(
  m04EventCorrelationLabels.map((eventLabel) => ({
    eventName: eventLabel.eventName,
    moduleId: eventLabel.moduleId,
    schemaVersion: eventLabel.schemaVersion,
    correlationOnly: true,
    workflowLabels: workflowDefinitions.map((definition) => definition.workflowKey),
    taskLabels: initialTasks()
      .filter((task) => task.workflowKey === 'm04.previsit-readiness-preview' || eventLabel.eventName.includes('task'))
      .map((task) => task.taskKey),
    emitsEvent: false,
    consumesEvent: false,
    advancesWorkflow: false,
    createsWorkflowTask: false,
    persistsCorrelation: false
  }))
);

export function buildM04SyntheticEventWorkflowCorrelationDecisionReport() {
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN 123', 'DOB', 'SSN', 'phone', 'email', 'secret', 'token', 'clinical text', 'billing text']);
  const serialized = JSON.stringify({
    policy: m04SyntheticEventWorkflowCorrelationDecisionPolicy,
    matrix: m04SyntheticEventWorkflowCorrelationMatrix
  });

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: m04SyntheticEventWorkflowCorrelationDecisionPolicy,
    correlationMatrix: m04SyntheticEventWorkflowCorrelationMatrix,
    eventCorrelationLabelCount: m04SyntheticEventWorkflowCorrelationMatrix.length,
    workflowDefinitionCount: workflowDefinitions.length,
    taskLabelCount: initialTasks().length,
    nextRequiredDecisions: Object.freeze([
      'event_consumption_authorization',
      'workflow_advancement_authorization',
      'task_creation_from_event_policy',
      'audit_persistence_policy',
      'idempotent_correlation_storage_policy',
      'worker_queue_runner_scheduler_policy'
    ]),
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => serialized.toLowerCase().includes(substring.toLowerCase()))),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    safety: m04SyntheticEventWorkflowCorrelationDecisionSafety
  });
}

export function validateM04SyntheticEventWorkflowCorrelationDecision() {
  const report = buildM04SyntheticEventWorkflowCorrelationDecisionReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M04 event-workflow correlation decision policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1151') errors.push('M04 event-workflow correlation decision must cite SPEC_GAP-1151');
  if (report.eventCorrelationLabelCount !== m04EventCorrelationLabels.length) errors.push('event correlation label count must match M04 event catalog labels');
  if (report.workflowDefinitionCount !== 2) errors.push('M04 correlation decision must include two workflow definitions');
  if (report.taskLabelCount !== 3) errors.push('M04 correlation decision must include three task labels');
  if (report.correlationMatrix.some((row) => row.emitsEvent || row.consumesEvent || row.advancesWorkflow || row.createsWorkflowTask || row.persistsCorrelation)) {
    errors.push('correlation matrix must remain labels-only');
  }
  if (report.policy.implementationAuthorized !== false) errors.push('event-workflow implementation must remain unauthorized');
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible role scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`M04 event-workflow correlation decision echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(m04SyntheticEventWorkflowCorrelationDecisionSafety)) {
    if (key === 'syntheticDataOnly' || key === 'decisionPacketImplemented' || key === 'correlationLabelsDefined') {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  return deepFreeze({
    ok: errors.length === 0,
    errors,
    report
  });
}

export const m04SyntheticEventWorkflowCorrelationPreviewSafety = Object.freeze({
  syntheticDataOnly: true,
  importOnlyPreviewImplemented: true,
  linksEventWorkflowAndTaskLabels: true,
  eventEmissionImplemented: false,
  eventConsumptionImplemented: false,
  workflowAdvancementImplemented: false,
  workflowTaskCreationFromEventsImplemented: false,
  persistsCorrelation: false,
  startsWorker: false,
  registersQueueRunner: false,
  registersScheduler: false,
  emitsEvents: false,
  consumesEvents: false,
  advancesWorkflowFromEvents: false,
  performsWorkflowRouting: false,
  persistsEventEnvelopes: false,
  persistsWorkflowRecords: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  callsApis: false,
  callsExternalSystems: false,
  sendsPatientCommunications: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const m04SyntheticEventWorkflowCorrelationPreviewPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1152',
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M04',
  implementation: 'import_only_event_to_workflow_correlation_preview',
  predecessorSpecGapId: m04SyntheticEventWorkflowCorrelationDecisionPolicy.specGapId,
  correlationBoundary: 'preview_labels_only_no_event_consumption_no_workflow_advancement',
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1152-event-to-workflow-correlation-preview.md',
    'docs/spec-gaps/SPEC_GAP-1151-event-to-workflow-correlation-decision.md',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M04',
    'packages/events/src/index.mjs',
    'packages/workflows/src/index.mjs'
  ]),
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  implementationAuthorized: false,
  safety: m04SyntheticEventWorkflowCorrelationPreviewSafety
});

function correlationPreviewDisabledBehaviorFlags() {
  return Object.freeze({
    emitsEvents: false,
    consumesEvents: false,
    advancesWorkflowFromEvents: false,
    createsWorkflowTask: false,
    persistsCorrelation: false,
    persistsEventEnvelopes: false,
    persistsWorkflowRecords: false,
    persistsAuditRecords: false,
    startsWorker: false,
    routesWorkflow: false,
    callsApis: false,
    callsExternalSystems: false,
    productBehaviorImplemented: false,
    productionBehaviorImplemented: false
  });
}

export const m04SyntheticEventWorkflowCorrelationPreviewRows = deepFreeze(
  m04SyntheticEventWorkflowCorrelationMatrix.map((row) => ({
    previewKey: `m04-correlation-preview-${row.eventName.replaceAll('.', '-')}`,
    eventName: row.eventName,
    moduleId: row.moduleId,
    schemaVersion: row.schemaVersion,
    workflowLabels: row.workflowLabels,
    taskLabels: row.taskLabels,
    sourceReferences: m04SyntheticEventWorkflowCorrelationDecisionPolicy.sourceArtifacts,
    disabledBehaviorFlags: correlationPreviewDisabledBehaviorFlags(),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    })
  }))
);

export function previewM04SyntheticEventWorkflowCorrelation(input = {}) {
  const eventName = typeof input.eventName === 'string' ? input.eventName : '';
  const previewRow = m04SyntheticEventWorkflowCorrelationPreviewRows.find((row) => row.eventName === eventName);
  if (!previewRow) {
    return deepFreeze({
      ok: false,
      eventName: 'unknown_event',
      moduleId: 'M04',
      previewKey: 'unknown_correlation_preview',
      workflowLabels: Object.freeze([]),
      taskLabels: Object.freeze([]),
      sourceReferences: m04SyntheticEventWorkflowCorrelationPreviewPolicy.sourceArtifacts,
      disabledBehaviorFlags: correlationPreviewDisabledBehaviorFlags(),
      rawValueEchoed: false,
      auditRef: 'not_persisted',
      permissions: Object.freeze({
        mode: 'visible_role_scaffolding_only',
        enforcesRbac: false
      })
    });
  }

  return deepFreeze({
    ok: true,
    ...previewRow,
    rawValueEchoed: false
  });
}

export function buildM04SyntheticEventWorkflowCorrelationPreviewReport() {
  const knownEventName = m04SyntheticEventWorkflowCorrelationPreviewRows[0]?.eventName ?? 'unknown_event';
  const knownPreview = previewM04SyntheticEventWorkflowCorrelation({ eventName: knownEventName });
  const unknownPreview = previewM04SyntheticEventWorkflowCorrelation({ eventName: 'patient Jane Doe MRN 123' });
  const predecessorDecisionValidation = validateM04SyntheticEventWorkflowCorrelationDecision();
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN 123', 'DOB', 'SSN', 'phone', 'email', 'secret', 'token', 'clinical text', 'billing text']);
  const serializedUnsafe = JSON.stringify({ unknownPreview });

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: m04SyntheticEventWorkflowCorrelationPreviewPolicy,
    predecessorDecisionValidationOk: predecessorDecisionValidation.ok,
    previewRows: m04SyntheticEventWorkflowCorrelationPreviewRows,
    previewRowCount: m04SyntheticEventWorkflowCorrelationPreviewRows.length,
    workflowDefinitionCount: workflowDefinitions.length,
    taskLabelCount: initialTasks().length,
    knownPreview,
    unknownPreview,
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => serializedUnsafe.toLowerCase().includes(substring.toLowerCase()))),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    safety: m04SyntheticEventWorkflowCorrelationPreviewSafety
  });
}

export function validateM04SyntheticEventWorkflowCorrelationPreview() {
  const report = buildM04SyntheticEventWorkflowCorrelationPreviewReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M04 event-workflow correlation preview policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1152') errors.push('M04 event-workflow correlation preview must cite SPEC_GAP-1152');
  if (report.predecessorDecisionValidationOk !== true) errors.push('correlation decision validation must pass before preview');
  if (report.previewRowCount !== m04SyntheticEventWorkflowCorrelationMatrix.length) errors.push('preview row count must match correlation matrix count');
  if (report.workflowDefinitionCount !== 2) errors.push('preview must include two workflow definitions');
  if (report.taskLabelCount !== 3) errors.push('preview must include three task labels');
  if (report.knownPreview.ok !== true) errors.push('known event preview must pass');
  if (report.unknownPreview.ok !== false) errors.push('unknown event preview must fail safely');
  if (report.unknownPreview.rawValueEchoed !== false) errors.push('unknown event preview must not echo raw values');
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible role scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`M04 event-workflow correlation preview echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const row of report.previewRows) {
    if (row.disabledBehaviorFlags.emitsEvents !== false) errors.push(`${row.previewKey} must not emit events`);
    if (row.disabledBehaviorFlags.consumesEvents !== false) errors.push(`${row.previewKey} must not consume events`);
    if (row.disabledBehaviorFlags.advancesWorkflowFromEvents !== false) {
      errors.push(`${row.previewKey} must not advance workflow from events`);
    }
    if (row.disabledBehaviorFlags.persistsCorrelation !== false) errors.push(`${row.previewKey} must not persist correlation`);
    if (row.permissions.enforcesRbac !== false) errors.push(`${row.previewKey} must not enforce RBAC`);
    if (row.auditRef !== 'not_persisted') errors.push(`${row.previewKey} auditRef must remain not_persisted`);
  }

  for (const [key, value] of Object.entries(m04SyntheticEventWorkflowCorrelationPreviewSafety)) {
    if (key === 'syntheticDataOnly' || key === 'importOnlyPreviewImplemented' || key === 'linksEventWorkflowAndTaskLabels') {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  return deepFreeze({
    ok: errors.length === 0,
    errors,
    report
  });
}

export const m04EventWorkflowCorrelationPersistenceDecisionSafety = Object.freeze({
  syntheticDataOnly: true,
  decisionPacketImplemented: true,
  correlationStorageBoundaryDefined: true,
  idempotencyBoundaryDefined: true,
  auditBoundaryDefined: true,
  noAdvancementPolicyDefined: true,
  correlationPersistenceImplemented: false,
  persistsCorrelation: false,
  readsCorrelationRecords: false,
  writesCorrelationRecords: false,
  updatesCorrelationRecords: false,
  deletesCorrelationRecords: false,
  startsWorker: false,
  registersQueueRunner: false,
  registersScheduler: false,
  emitsEvents: false,
  consumesEvents: false,
  advancesWorkflowFromEvents: false,
  createsWorkflowTask: false,
  performsWorkflowRouting: false,
  persistsEventEnvelopes: false,
  persistsWorkflowRecords: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  callsApis: false,
  callsExternalSystems: false,
  sendsPatientCommunications: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const m04EventWorkflowCorrelationPersistenceDecisionPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1171',
  predecessorSpecGapIds: Object.freeze(['SPEC_GAP-1151', 'SPEC_GAP-1152', 'SPEC_GAP-1161', 'SPEC_GAP-1162', 'SPEC_GAP-1163']),
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M04',
  implementation: 'metadata_only_event_workflow_correlation_persistence_decision',
  correlationStorageBoundary: 'source_labels_only_no_persisted_correlation_records',
  selectedSourceLabels: Object.freeze([
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M04',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.workflow_run',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.task'
  ]),
  idempotencyBoundary: 'future_event_workflow_correlation_key_policy_required_before_storage',
  auditBoundary: 'auditRef_not_persisted',
  noAdvancementPolicy: 'correlation_records_do_not_advance_workflows',
  correlationStorageAuthorized: false,
  eventConsumptionAuthorized: false,
  workflowAdvancementAuthorized: false,
  liveDatabaseAccessAuthorized: false,
  implementationAuthorized: false,
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1171-event-workflow-correlation-persistence-decision.md',
    'docs/spec-gaps/SPEC_GAP-1151-event-to-workflow-correlation-decision.md',
    'docs/spec-gaps/SPEC_GAP-1152-event-to-workflow-correlation-preview.md',
    'packages/events/src/index.mjs',
    'packages/workflows/src/index.mjs'
  ]),
  safety: m04EventWorkflowCorrelationPersistenceDecisionSafety
});

export const m04EventWorkflowCorrelationPersistenceDecisionMatrix = deepFreeze([
  {
    category: 'correlation_storage',
    sourceReference: 'M04 event labels plus workflow/task labels',
    currentDecision: 'source_labels_only_no_persisted_correlation_rows',
    currentStatus: 'blocked_until_future_spec_gap'
  },
  {
    category: 'idempotency',
    sourceReference: 'future_event_workflow_correlation_key',
    currentDecision: 'idempotency_policy_required_before_storage',
    currentStatus: 'blocked_until_future_spec_gap'
  },
  {
    category: 'audit',
    sourceReference: 'auditRef',
    currentDecision: 'auditRef_not_persisted_no_audit_access_log_write',
    currentStatus: 'blocked_until_future_spec_gap'
  },
  {
    category: 'event_runtime',
    sourceReference: 'Event catalog M04 labels',
    currentDecision: 'no_event_consumption_no_event_emission',
    currentStatus: 'blocked_until_future_spec_gap'
  },
  {
    category: 'workflow_runtime',
    sourceReference: 'M04 workflow/task labels',
    currentDecision: 'no_workflow_advancement_no_task_creation_from_events',
    currentStatus: 'blocked_until_future_spec_gap'
  }
]);

export function buildM04EventWorkflowCorrelationPersistenceDecisionReport() {
  const correlationDecision = validateM04SyntheticEventWorkflowCorrelationDecision();
  const correlationPreview = validateM04SyntheticEventWorkflowCorrelationPreview();
  const workflowDbSchema = buildM04RuntimeTransitionCheckpoints70to72Report();
  const serialized = JSON.stringify({
    policy: m04EventWorkflowCorrelationPersistenceDecisionPolicy,
    matrix: m04EventWorkflowCorrelationPersistenceDecisionMatrix
  });
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN 123', 'DOB', 'SSN', 'phone', 'email', 'secret', 'token', 'clinical text', 'billing text']);

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: m04EventWorkflowCorrelationPersistenceDecisionPolicy,
    decisionMatrix: m04EventWorkflowCorrelationPersistenceDecisionMatrix,
    predecessorValidations: Object.freeze({
      correlationDecision: correlationDecision.ok,
      correlationPreview: correlationPreview.ok,
      workflowDbCheckpoints70to72: workflowDbSchema.repositoryValidationOk === true
    }),
    eventCorrelationLabelCount: m04EventCorrelationLabels.length,
    workflowDefinitionCount: workflowDefinitions.length,
    taskLabelCount: initialTasks().length,
    nextRequiredDecisions: Object.freeze([
      'correlation_storage_schema_policy',
      'event_consumption_authorization',
      'workflow_advancement_authorization',
      'idempotent_correlation_key_policy',
      'audit_persistence_policy',
      'rollback_policy'
    ]),
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => serialized.toLowerCase().includes(substring.toLowerCase()))),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    safety: m04EventWorkflowCorrelationPersistenceDecisionSafety
  });
}

export function validateM04EventWorkflowCorrelationPersistenceDecision() {
  const report = buildM04EventWorkflowCorrelationPersistenceDecisionReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M04 event-workflow correlation persistence decision must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1171') errors.push('M04 event-workflow correlation persistence decision must cite SPEC_GAP-1171');
  if (report.decisionMatrix.length !== 5) errors.push('M04 event-workflow correlation persistence matrix must cover five categories');
  if (Object.values(report.predecessorValidations).some((ok) => ok !== true)) errors.push('predecessor validations must pass');
  if (report.eventCorrelationLabelCount !== m04EventCorrelationLabels.length) errors.push('event correlation label count must match M04 labels');
  if (report.workflowDefinitionCount !== 2) errors.push('M04 workflow definition count must remain two');
  if (report.taskLabelCount !== 3) errors.push('M04 task label count must remain three');
  if (report.policy.correlationStorageAuthorized !== false) errors.push('correlation storage must remain blocked');
  if (report.policy.eventConsumptionAuthorized !== false) errors.push('event consumption must remain blocked');
  if (report.policy.workflowAdvancementAuthorized !== false) errors.push('workflow advancement must remain blocked');
  if (report.policy.liveDatabaseAccessAuthorized !== false) errors.push('live database access must remain blocked');
  if (report.policy.implementationAuthorized !== false) errors.push('correlation persistence implementation must remain blocked');
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`M04 event-workflow correlation persistence decision echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(m04EventWorkflowCorrelationPersistenceDecisionSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'decisionPacketImplemented' ||
      key === 'correlationStorageBoundaryDefined' ||
      key === 'idempotencyBoundaryDefined' ||
      key === 'auditBoundaryDefined' ||
      key === 'noAdvancementPolicyDefined'
    ) {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  return deepFreeze({
    ok: errors.length === 0,
    errors,
    report
  });
}

export const m04WorkflowWorkerActivationDecisionSafety = Object.freeze({
  syntheticDataOnly: true,
  decisionPacketImplemented: true,
  workerPrerequisitesDefined: true,
  noWorkerPolicyDefined: true,
  startsWorker: false,
  registersWorkflowWorker: false,
  registersQueueRunner: false,
  registersScheduler: false,
  schedulesJobs: false,
  startsTemporalRuntime: false,
  consumesEvents: false,
  emitsEvents: false,
  advancesWorkflowFromEvents: false,
  performsWorkflowRouting: false,
  createsWorkflowTask: false,
  persistsWorkflowRecords: false,
  persistsEventEnvelopes: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  callsApis: false,
  callsExternalSystems: false,
  sendsPatientCommunications: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const m04WorkflowWorkerActivationDecisionPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1172',
  predecessorSpecGapIds: Object.freeze(['SPEC_GAP-1171', 'SPEC_GAP-1132', 'SPEC_GAP-1143', 'SPEC_GAP-1144']),
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M04',
  implementation: 'metadata_only_workflow_worker_activation_decision',
  workerActivationBoundary: 'workers_queue_runners_schedulers_temporal_runtime_and_event_driven_advancement_blocked',
  workerActivationAuthorized: false,
  queueRunnerAuthorized: false,
  schedulerAuthorized: false,
  temporalRuntimeAuthorized: false,
  eventDrivenAdvancementAuthorized: false,
  workflowRoutingAuthorized: false,
  liveDatabaseAccessAuthorized: false,
  implementationAuthorized: false,
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1172-workflow-worker-activation-decision.md',
    'docs/spec-gaps/SPEC_GAP-1171-event-workflow-correlation-persistence-decision.md',
    'packages/workflows/src/index.mjs'
  ]),
  safety: m04WorkflowWorkerActivationDecisionSafety
});

export const m04WorkflowWorkerActivationPrerequisiteMatrix = deepFreeze([
  {
    prerequisite: 'database_persistence',
    currentStatus: 'blocked_until_future_spec_gap',
    requiredBeforeActivation: true,
    currentEvidence: 'process_local_synthetic_database_harness_only'
  },
  {
    prerequisite: 'rbac_enforcement',
    currentStatus: 'blocked_until_future_spec_gap',
    requiredBeforeActivation: true,
    currentEvidence: 'visible_role_scaffolding_only'
  },
  {
    prerequisite: 'audit_persistence',
    currentStatus: 'blocked_until_future_spec_gap',
    requiredBeforeActivation: true,
    currentEvidence: 'auditRef_not_persisted'
  },
  {
    prerequisite: 'event_consumption_policy',
    currentStatus: 'blocked_until_future_spec_gap',
    requiredBeforeActivation: true,
    currentEvidence: 'event_labels_only_no_event_consumption'
  },
  {
    prerequisite: 'workflow_side_effect_policy',
    currentStatus: 'blocked_until_future_spec_gap',
    requiredBeforeActivation: true,
    currentEvidence: 'no_workers_no_routing_no_external_calls'
  },
  {
    prerequisite: 'healthcare_safety_review',
    currentStatus: 'human_review_required',
    requiredBeforeActivation: true,
    currentEvidence: 'synthetic_runtime_foundation_only'
  }
]);

export function buildM04WorkflowWorkerActivationDecisionReport() {
  const correlationPersistence = validateM04EventWorkflowCorrelationPersistenceDecision();
  const workflowRuntime = validateSyntheticWorkflowRuntime();
  const workflowDbHarness = validateM04SyntheticWorkflowDatabaseRepository();
  const serialized = JSON.stringify({
    policy: m04WorkflowWorkerActivationDecisionPolicy,
    matrix: m04WorkflowWorkerActivationPrerequisiteMatrix
  });
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN 123', 'DOB', 'SSN', 'phone', 'email', 'secret', 'token', 'clinical text', 'billing text']);

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: m04WorkflowWorkerActivationDecisionPolicy,
    prerequisiteMatrix: m04WorkflowWorkerActivationPrerequisiteMatrix,
    predecessorValidations: Object.freeze({
      correlationPersistenceDecision: correlationPersistence.ok,
      workflowRuntime: workflowRuntime.ok,
      workflowDatabaseHarness: workflowDbHarness.ok
    }),
    blockedWorkerSurfaceCount: m04WorkflowWorkerActivationPrerequisiteMatrix.length,
    nextRequiredDecisions: Object.freeze([
      'workflow_worker_runtime_selection',
      'queue_runner_scheduler_policy',
      'durable_database_repository_policy',
      'event_consumption_policy',
      'rbac_enforcement_policy',
      'audit_persistence_policy',
      'healthcare_safety_release_gate'
    ]),
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => serialized.toLowerCase().includes(substring.toLowerCase()))),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    safety: m04WorkflowWorkerActivationDecisionSafety
  });
}

export function validateM04WorkflowWorkerActivationDecision() {
  const report = buildM04WorkflowWorkerActivationDecisionReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M04 workflow worker activation decision must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1172') errors.push('M04 workflow worker activation decision must cite SPEC_GAP-1172');
  if (report.prerequisiteMatrix.length !== 6) errors.push('worker activation prerequisite matrix must cover six prerequisites');
  if (Object.values(report.predecessorValidations).some((ok) => ok !== true)) errors.push('predecessor validations must pass');
  if (report.policy.workerActivationAuthorized !== false) errors.push('worker activation must remain blocked');
  if (report.policy.queueRunnerAuthorized !== false) errors.push('queue runner must remain blocked');
  if (report.policy.schedulerAuthorized !== false) errors.push('scheduler must remain blocked');
  if (report.policy.temporalRuntimeAuthorized !== false) errors.push('Temporal runtime must remain blocked');
  if (report.policy.eventDrivenAdvancementAuthorized !== false) errors.push('event-driven advancement must remain blocked');
  if (report.policy.workflowRoutingAuthorized !== false) errors.push('workflow routing must remain blocked');
  if (report.policy.liveDatabaseAccessAuthorized !== false) errors.push('live database access must remain blocked');
  if (report.policy.implementationAuthorized !== false) errors.push('worker implementation must remain blocked');
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`M04 workflow worker activation decision echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(m04WorkflowWorkerActivationDecisionSafety)) {
    if (key === 'syntheticDataOnly' || key === 'decisionPacketImplemented' || key === 'workerPrerequisitesDefined' || key === 'noWorkerPolicyDefined') {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  return deepFreeze({
    ok: errors.length === 0,
    errors,
    report
  });
}

export default Object.freeze({
  syntheticWorkflowRuntimePolicy,
  syntheticWorkflowRuntimeStore,
  handleSyntheticWorkflowRuntimeRequest,
  resetSyntheticWorkflowRuntimeStore,
  buildSyntheticWorkflowRuntimeReport,
  validateSyntheticWorkflowRuntime,
  m04SyntheticWorkflowPersistenceDecisionPolicy,
  m04SyntheticWorkflowPersistenceDecisionSafety,
  m04SyntheticWorkflowPersistenceDecisionMatrix,
  m04SyntheticWorkflowPersistenceAcceptanceCriteria,
  buildM04SyntheticWorkflowPersistenceDecisionReport,
  validateM04SyntheticWorkflowPersistenceDecision,
  m04SyntheticWorkflowDatabaseRepositoryPolicy,
  m04SyntheticWorkflowDatabaseRepositorySafety,
  m04SyntheticWorkflowDatabaseRepository,
  handleM04SyntheticWorkflowDatabaseRequest,
  resetM04SyntheticWorkflowDatabaseRepository,
  runM04SyntheticWorkflowDatabaseRollbackProbe,
  buildM04SyntheticWorkflowDatabaseRepositoryReport,
  validateM04SyntheticWorkflowDatabaseRepository,
  m04WorkflowDbSchemaDecisionPolicy,
  m04WorkflowDbSchemaDecisionSafety,
  m04WorkflowSqlMigrationDecisionPolicy,
  m04WorkflowSqlMigrationDecisionSafety,
  m04WorkflowDbAdapterPreviewPolicy,
  m04WorkflowDbAdapterPreviewSafety,
  previewM04WorkflowDatabaseAdapterCall,
  buildM04RuntimeTransitionCheckpoints70to72Report,
  validateM04RuntimeTransitionCheckpoints70to72,
  m04SyntheticEventWorkflowCorrelationDecisionPolicy,
  m04SyntheticEventWorkflowCorrelationDecisionSafety,
  m04SyntheticEventWorkflowCorrelationMatrix,
  buildM04SyntheticEventWorkflowCorrelationDecisionReport,
  validateM04SyntheticEventWorkflowCorrelationDecision,
  m04SyntheticEventWorkflowCorrelationPreviewPolicy,
  m04SyntheticEventWorkflowCorrelationPreviewSafety,
  m04SyntheticEventWorkflowCorrelationPreviewRows,
  previewM04SyntheticEventWorkflowCorrelation,
  buildM04SyntheticEventWorkflowCorrelationPreviewReport,
  validateM04SyntheticEventWorkflowCorrelationPreview,
  m04EventWorkflowCorrelationPersistenceDecisionPolicy,
  m04EventWorkflowCorrelationPersistenceDecisionSafety,
  m04EventWorkflowCorrelationPersistenceDecisionMatrix,
  buildM04EventWorkflowCorrelationPersistenceDecisionReport,
  validateM04EventWorkflowCorrelationPersistenceDecision,
  m04WorkflowWorkerActivationDecisionPolicy,
  m04WorkflowWorkerActivationDecisionSafety,
  m04WorkflowWorkerActivationPrerequisiteMatrix,
  buildM04WorkflowWorkerActivationDecisionReport,
  validateM04WorkflowWorkerActivationDecision
});
