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

export default Object.freeze({
  syntheticWorkflowRuntimePolicy,
  syntheticWorkflowRuntimeStore,
  handleSyntheticWorkflowRuntimeRequest,
  resetSyntheticWorkflowRuntimeStore,
  buildSyntheticWorkflowRuntimeReport,
  validateSyntheticWorkflowRuntime
});
