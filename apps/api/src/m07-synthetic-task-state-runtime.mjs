const canonicalEnvelopeFields = Object.freeze(['requestId', 'tenantId', 'data', 'warnings', 'errors', 'auditRef', 'permissions']);

const syntheticTaskInventory = Object.freeze([
  Object.freeze({ taskKey: 'synthetic-task-a', sourceVisitKey: 'synthetic-visit-a', ownerRoleLabel: 'MA Pod 1' }),
  Object.freeze({ taskKey: 'synthetic-task-b', sourceVisitKey: 'synthetic-visit-a', ownerRoleLabel: 'Revenue readiness owner' }),
  Object.freeze({ taskKey: 'synthetic-task-c', sourceVisitKey: 'synthetic-visit-b', ownerRoleLabel: 'MA Pod 2' }),
  Object.freeze({ taskKey: 'synthetic-task-d', sourceVisitKey: 'synthetic-visit-b', ownerRoleLabel: 'NP Owner' }),
  Object.freeze({ taskKey: 'synthetic-task-e', sourceVisitKey: 'synthetic-visit-c', ownerRoleLabel: 'MA Pod 3' })
]);

const allowedTaskKeys = new Set(syntheticTaskInventory.map((task) => task.taskKey));
const allowedActions = Object.freeze(['read_snapshot', 'mark_reviewed', 'reset_synthetic_state']);
const allowedActorRoleLabels = new Set([
  'synthetic_staff_reviewer',
  'MA Pod 1',
  'MA Pod 2',
  'MA Pod 3',
  'MA Pod 4',
  'NP Owner',
  'Supervised NP 1',
  'Supervised NP 2',
  'Supervised NP 3'
]);
const allowedTenantLabels = new Set(['synthetic_tenant_reference_site', 'Reference Site 01', 'tenant-label-only']);

export const m07SyntheticTaskStateRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  importOnlyRuntimeImplemented: true,
  processLocalSyntheticStoreImplemented: true,
  canonicalEnvelopeImplemented: true,
  startsServer: false,
  listensOnPort: false,
  registersEndpointHandlers: false,
  registersRoutes: false,
  exposesHttpEndpoint: false,
  performsHttpRequests: false,
  performsAuthorization: false,
  enforcesRbac: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
  consumesEvents: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const m07SyntheticTaskStateRuntimePolicy = Object.freeze({
  specGapRange: 'SPEC_GAP-0991..SPEC_GAP-1030',
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M07',
  runtimeName: 'M07 import-only synthetic task state runtime foundation',
  storeBoundary: 'process_local_in_memory_synthetic_store',
  canonicalEnvelopeFields,
  allowedActions,
  allowedRequestLabels: Object.freeze(['taskKey', 'action', 'requestId', 'tenantLabel', 'actorRoleLabel', 'clientStateVersion']),
  recognizedTaskKeyCount: syntheticTaskInventory.length,
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#task.events',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M07',
    'apps/web/src/m07-synthetic-previsit-slice.mjs',
    'apps/web/src/m07-task-state-runtime.mjs'
  ]),
  blockedBehaviors: Object.freeze([
    'api_listener_exposure',
    'database_persistence',
    'auth_rbac_enforcement',
    'audit_persistence',
    'event_emission',
    'workflow_routing',
    'ehr_pm_writeback',
    'patient_messaging',
    'clinical_decisioning',
    'billing_coding_claim_actions',
    'infection_control_automation',
    'ai_execution',
    'production_behavior'
  ]),
  safety: m07SyntheticTaskStateRuntimeSafety
});

function freezeTaskState(task, override = {}) {
  const reviewed = override.reviewed === true || override.stateLabel === 'locally_reviewed';
  return Object.freeze({
    taskKey: task.taskKey,
    stateLabel: reviewed ? 'locally_reviewed' : 'open',
    reviewed,
    reviewMarkerLabel: reviewed ? 'process_local_review_marker' : 'not_reviewed',
    reviewerRoleLabel: allowedActorRoleLabels.has(override.reviewerRoleLabel) ? override.reviewerRoleLabel : 'none',
    sourceVisitKey: task.sourceVisitKey,
    ownerRoleLabel: task.ownerRoleLabel
  });
}

function buildInitialSnapshot() {
  return Object.freeze({
    version: 1,
    moduleId: 'M07',
    storeScope: 'synthetic_previsit_process_local_task_state',
    storeType: 'process_local_in_memory_synthetic_store',
    auditRef: 'not_persisted',
    taskStates: Object.freeze(syntheticTaskInventory.map((task) => freezeTaskState(task)))
  });
}

let processLocalSnapshot = buildInitialSnapshot();

function sanitizeActorRoleLabel(value) {
  return typeof value === 'string' && allowedActorRoleLabels.has(value) ? value : 'synthetic_staff_reviewer';
}

function sanitizeTenantLabel(value) {
  return typeof value === 'string' && allowedTenantLabels.has(value) ? value : 'synthetic_tenant_reference_site';
}

function sanitizeRequestId(value) {
  if (typeof value !== 'string') return 'request_label_not_provided';
  return /^[a-z0-9_-]{1,48}$/i.test(value) ? value : 'request_label_redacted';
}

function sanitizeAction(value) {
  return typeof value === 'string' && allowedActions.includes(value) ? value : 'unsupported_action';
}

function snapshotWithTask(taskKey, actorRoleLabel) {
  if (!allowedTaskKeys.has(taskKey)) return processLocalSnapshot;
  const nextStates = processLocalSnapshot.taskStates.map((taskState) =>
    taskState.taskKey === taskKey
      ? freezeTaskState(taskState, {
          stateLabel: 'locally_reviewed',
          reviewed: true,
          reviewerRoleLabel: actorRoleLabel
        })
      : taskState
  );

  processLocalSnapshot = Object.freeze({
    ...processLocalSnapshot,
    taskStates: Object.freeze(nextStates)
  });

  return processLocalSnapshot;
}

function resetSnapshot() {
  processLocalSnapshot = buildInitialSnapshot();
  return processLocalSnapshot;
}

function buildErrorsForRequest(request, action) {
  const errors = [];
  if (action === 'unsupported_action') {
    errors.push(
      Object.freeze({
        code: 'M07_TASK_STATE_UNSUPPORTED_ACTION',
        message: 'Unsupported synthetic task-state action',
        fieldPath: 'action',
        rawValueEchoed: false
      })
    );
  }
  if (action === 'mark_reviewed' && !allowedTaskKeys.has(request.taskKey)) {
    errors.push(
      Object.freeze({
        code: typeof request.taskKey === 'string' ? 'M07_TASK_STATE_UNKNOWN_TASK_KEY' : 'M07_TASK_STATE_TASK_KEY_REQUIRED',
        message: 'Synthetic task key is not recognized',
        fieldPath: 'taskKey',
        rawValueEchoed: false
      })
    );
  }
  return errors;
}

function buildEnvelope({ request, action, snapshot, errors }) {
  const safeRequestId = sanitizeRequestId(request.requestId);
  const tenantId = sanitizeTenantLabel(request.tenantLabel);
  const reviewedTaskCount = snapshot.taskStates.filter((taskState) => taskState.reviewed).length;

  return Object.freeze({
    requestId: safeRequestId,
    tenantId,
    data:
      errors.length === 0
        ? Object.freeze({
            moduleId: 'M07',
            storeScope: snapshot.storeScope,
            storeType: snapshot.storeType,
            actionLabel: action,
            taskCount: snapshot.taskStates.length,
            reviewedTaskCount,
            taskStates: snapshot.taskStates,
            sourceLabels: Object.freeze(['aura.m07_visit_prep_task', 'M07 synthetic PreVisit task inventory'])
          })
        : null,
    warnings: Object.freeze([
      Object.freeze({
        code: 'M07_TASK_STATE_SYNTHETIC_ONLY',
        message: 'Process-local synthetic task state is not durable production persistence'
      })
    ]),
    errors: Object.freeze(errors),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false,
      actorRoleLabel: sanitizeActorRoleLabel(request.actorRoleLabel)
    })
  });
}

export function buildM07SyntheticTaskStateEnvelope(request = {}) {
  return handleM07SyntheticTaskStateRequest(request).envelope;
}

export function handleM07SyntheticTaskStateRequest(request = {}) {
  const input = request && typeof request === 'object' ? request : {};
  const action = sanitizeAction(input.action);
  const errors = buildErrorsForRequest(input, action);
  const actorRoleLabel = sanitizeActorRoleLabel(input.actorRoleLabel);

  let snapshot = processLocalSnapshot;
  if (errors.length === 0 && action === 'mark_reviewed') snapshot = snapshotWithTask(input.taskKey, actorRoleLabel);
  if (errors.length === 0 && action === 'reset_synthetic_state') snapshot = resetSnapshot();

  return Object.freeze({
    specGapRange: m07SyntheticTaskStateRuntimePolicy.specGapRange,
    handlerName: 'handleM07SyntheticTaskStateRequest',
    ok: errors.length === 0,
    actionLabel: action,
    importOnly: true,
    sideEffectFreeOutsideProcessMemory: true,
    recognizedTaskKey: allowedTaskKeys.has(input.taskKey) ? input.taskKey : 'unknown_task_key',
    rawInputEchoed: false,
    envelope: buildEnvelope({ request: input, action, snapshot, errors }),
    safety: m07SyntheticTaskStateRuntimeSafety
  });
}

export function resetM07SyntheticTaskStateStore() {
  return resetSnapshot();
}

export const m07SyntheticTaskStateStore = Object.freeze({
  storeType: 'process_local_in_memory_synthetic_store',
  sourceObject: 'aura.m07_visit_prep_task',
  recognizedTaskKeyCount: syntheticTaskInventory.length,
  readSnapshot: () => processLocalSnapshot,
  resetSyntheticState: resetM07SyntheticTaskStateStore,
  markReviewed: (taskKey, actorRoleLabel = 'synthetic_staff_reviewer') => snapshotWithTask(taskKey, sanitizeActorRoleLabel(actorRoleLabel)),
  performsDatabaseAccess: false,
  persistsAuditRecords: false,
  emitsEvents: false,
  productBehaviorImplemented: false
});

export const m07SyntheticTaskStateHandlers = Object.freeze({
  read_snapshot: (request = {}) => handleM07SyntheticTaskStateRequest({ ...request, action: 'read_snapshot' }),
  mark_reviewed: (request = {}) => handleM07SyntheticTaskStateRequest({ ...request, action: 'mark_reviewed' }),
  reset_synthetic_state: (request = {}) => handleM07SyntheticTaskStateRequest({ ...request, action: 'reset_synthetic_state' })
});

export function buildM07SyntheticTaskStateRuntimeReport() {
  resetM07SyntheticTaskStateStore();
  const initialResponse = handleM07SyntheticTaskStateRequest({ action: 'read_snapshot', requestId: 'request-label-only' });
  const firstTaskKey = syntheticTaskInventory[0].taskKey;
  const reviewedOnce = handleM07SyntheticTaskStateRequest({
    action: 'mark_reviewed',
    taskKey: firstTaskKey,
    actorRoleLabel: 'MA Pod 1',
    tenantLabel: 'Reference Site 01',
    requestId: 'review-request-1'
  });
  const reviewedTwice = handleM07SyntheticTaskStateRequest({
    action: 'mark_reviewed',
    taskKey: firstTaskKey,
    actorRoleLabel: 'MA Pod 1',
    tenantLabel: 'Reference Site 01',
    requestId: 'review-request-2'
  });
  const unknownTask = handleM07SyntheticTaskStateRequest({
    action: 'mark_reviewed',
    taskKey: 'patient Jane Doe MRN 123',
    requestId: 'bad task key with raw text'
  });
  const unsupportedAction = handleM07SyntheticTaskStateRequest({
    action: 'send_patient_message',
    taskKey: firstTaskKey,
    requestId: 'unsupported-action'
  });
  const resetResponse = handleM07SyntheticTaskStateRequest({ action: 'reset_synthetic_state', requestId: 'reset-request' });
  const serializedResponseData = JSON.stringify({
    initialEnvelope: initialResponse.envelope,
    reviewedOnceEnvelope: reviewedOnce.envelope,
    reviewedTwiceEnvelope: reviewedTwice.envelope,
    unknownTaskEnvelope: unknownTask.envelope,
    unsupportedActionEnvelope: unsupportedAction.envelope,
    resetEnvelope: resetResponse.envelope
  });
  const forbiddenSubstrings = Object.freeze([
    'Jane Doe',
    'MRN 123',
    'DOB',
    'SSN',
    'diagnosis',
    'clinical text',
    'billing',
    'claim',
    'secret',
    'token',
    'send_patient_message'
  ]);

  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    }),
    policy: m07SyntheticTaskStateRuntimePolicy,
    recognizedTaskKeyCount: syntheticTaskInventory.length,
    allowedActions,
    initialResponse,
    reviewedOnce,
    reviewedTwice,
    unknownTask,
    unsupportedAction,
    resetResponse,
    idempotentReviewedCount:
      reviewedTwice.envelope.data?.taskStates.filter((taskState) => taskState.reviewed && taskState.taskKey === firstTaskKey).length ?? 0,
    forbiddenMatches: Object.freeze(
      forbiddenSubstrings.filter((substring) => serializedResponseData.toLowerCase().includes(substring.toLowerCase()))
    ),
    safety: m07SyntheticTaskStateRuntimeSafety
  });
}

export function validateM07SyntheticTaskStateRuntime() {
  const report = buildM07SyntheticTaskStateRuntimeReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M07 synthetic task-state runtime policy must be resolved');
  if (report.policy.specGapRange !== 'SPEC_GAP-0991..SPEC_GAP-1030') errors.push('M07 runtime must cite SPEC_GAP-0991..SPEC_GAP-1030');
  if (report.recognizedTaskKeyCount !== 5) errors.push('M07 runtime must recognize the five synthetic PreVisit task keys');
  if (report.initialResponse.ok !== true) errors.push('read_snapshot must succeed');
  if (report.reviewedOnce.ok !== true) errors.push('mark_reviewed must succeed for a recognized task');
  if (report.reviewedTwice.ok !== true) errors.push('repeated mark_reviewed must remain idempotent');
  if (report.idempotentReviewedCount !== 1) errors.push('repeated mark_reviewed must not create duplicate reviewed records');
  if (report.unknownTask.ok !== false) errors.push('unknown task key must fail safely');
  if (report.unsupportedAction.ok !== false) errors.push('unsupported action must fail safely');
  if (report.resetResponse.ok !== true) errors.push('reset_synthetic_state must succeed');
  if (report.forbiddenMatches.length !== 0) errors.push(`M07 task-state report echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);
  if (report.reviewedOnce.envelope.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.reviewedOnce.envelope.permissions.enforcesRbac !== false) errors.push('permissions must remain visible role scaffolding only');

  for (const field of canonicalEnvelopeFields) {
    if (!Object.hasOwn(report.reviewedOnce.envelope, field)) errors.push(`canonical envelope missing ${field}`);
  }

  for (const [key, value] of Object.entries(m07SyntheticTaskStateRuntimeSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'importOnlyRuntimeImplemented' ||
      key === 'processLocalSyntheticStoreImplemented' ||
      key === 'canonicalEnvelopeImplemented'
    ) {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  return Object.freeze({
    ok: errors.length === 0,
    errors: Object.freeze(errors),
    report
  });
}
