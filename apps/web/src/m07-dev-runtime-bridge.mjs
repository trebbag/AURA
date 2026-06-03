const routePath = '/__aura/dev/m07/synthetic-task-state-db';
const allowedActions = Object.freeze(['read_snapshot', 'mark_reviewed', 'reset_synthetic_state']);
const allowedTaskKeys = Object.freeze(['synthetic-task-a', 'synthetic-task-b', 'synthetic-task-c', 'synthetic-task-d', 'synthetic-task-e']);
const allowedRequestLabels = Object.freeze([
  'action',
  'taskKey',
  'requestId',
  'tenantLabel',
  'actorRoleLabel',
  'idempotencyKey',
  'clientStateVersion'
]);

function deepFreeze(value) {
  if (!value || typeof value !== 'object' || Object.isFrozen(value)) return value;
  Object.freeze(value);
  for (const child of Object.values(value)) deepFreeze(child);
  return value;
}

function safeActionLabel(value) {
  return allowedActions.includes(value) ? value : 'unsupported_action';
}

function safeTaskKey(value) {
  return allowedTaskKeys.includes(value) ? value : 'unknown_task_key';
}

export const m07DevRuntimeBridgeSafety = Object.freeze({
  syntheticDataOnly: true,
  browserBridgeMetadataDefined: true,
  localFallbackRemainsDefault: true,
  browserTransportConfigured: false,
  performsNetworkCalls: false,
  callsApi: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  persistsAuditRecords: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  sendsPatientMessages: false,
  callsPayerSystems: false,
  performsAiExecution: false,
  finalizesClinicalOrders: false,
  finalizesDiagnosis: false,
  finalizesCoding: false,
  finalizesChargeOrClaim: false,
  releasesInfectionControlRoom: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const m07DevRuntimeBridgePolicy = deepFreeze({
  specGapIds: ['SPEC_GAP-1139', 'SPEC_GAP-1140'],
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M07',
  bridgeName: 'M07 browser dev-runtime bridge status',
  routePath,
  routeLabel: 'Dev-only task-state route',
  sourceSqlObject: 'aura.m07_visit_prep_task',
  browserIntegration: 'static_status_and_local_reducer_context_only',
  browserTransportConfigured: false,
  localFallbackState: 'synthetic_in_memory_previsit_store',
  allowedActions,
  allowedRequestLabels,
  sourceArtifacts: [
    'docs/spec-gaps/SPEC_GAP-1139-m07-browser-dev-runtime-integration-decision.md',
    'docs/spec-gaps/SPEC_GAP-1140-m07-browser-dev-runtime-integration.md',
    'apps/api/src/m07-dev-synthetic-task-state-db-listener.mjs',
    'apps/web/src/state/useSyntheticPreVisitStore.js'
  ],
  safety: m07DevRuntimeBridgeSafety
});

export const m07BrowserDbBackedReviewPathSafety = Object.freeze({
  syntheticDataOnly: true,
  browserDbBackedReviewPathMetadataDefined: true,
  localFallbackRemainsDefault: true,
  devRuntimeStatusVisible: true,
  browserTransportConfigured: false,
  performsNetworkCalls: false,
  callsApi: false,
  performsDatabaseAccess: false,
  persistsAuditRecords: false,
  enforcesRbac: false,
  emitsEvents: false,
  consumesEvents: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  sendsPatientMessages: false,
  callsPayerSystems: false,
  performsAiExecution: false,
  finalizesClinicalOrders: false,
  finalizesDiagnosis: false,
  finalizesCoding: false,
  finalizesChargeOrClaim: false,
  releasesInfectionControlRoom: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const m07BrowserDbBackedReviewPathPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1160',
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M07',
  routePath,
  routeLabel: 'Dev-only DB-backed task-state review path',
  sourceSqlObject: 'aura.m07_visit_prep_task',
  browserIntegration: 'metadata_status_request_preview_and_local_fallback_only',
  browserTransportConfigured: false,
  localFallbackState: 'synthetic_in_memory_previsit_store',
  predecessorSpecGapIds: m07DevRuntimeBridgePolicy.specGapIds,
  sourceArtifacts: [
    'docs/spec-gaps/SPEC_GAP-1160-m07-browser-dev-runtime-db-backed-review-path.md',
    'apps/web/src/m07-dev-runtime-bridge.mjs',
    'apps/web/src/state/useSyntheticPreVisitStore.js',
    'apps/api/src/m07-dev-synthetic-task-state-db-listener.mjs'
  ],
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  safety: m07BrowserDbBackedReviewPathSafety
});

export function buildM07DevRuntimeBridgeStatus() {
  return deepFreeze({
    policy: m07DevRuntimeBridgePolicy,
    statusLabel: 'Runtime foundation available for review',
    routeLabel: m07DevRuntimeBridgePolicy.routeLabel,
    routePath,
    localFallbackLabel: 'Local fallback active',
    transportLabel: 'No browser network call configured',
    harnessLabel: 'Process-local synthetic database harness only',
    auditRef: 'not_persisted',
    permissions: {
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    },
    disabledBehaviorFlags: {
      browserTransportConfigured: false,
      performsNetworkCalls: false,
      performsDatabaseAccess: false,
      persistsAuditRecords: false,
      emitsEvents: false,
      performsWorkflowRouting: false,
      performsWriteback: false,
      sendsPatientMessages: false,
      performsAiExecution: false,
      productBehaviorImplemented: false
    },
    safety: m07DevRuntimeBridgeSafety
  });
}

export function buildM07DevRuntimeTaskStateRequest(action = 'read_snapshot', overrides = {}) {
  const safeAction = safeActionLabel(action);
  return deepFreeze({
    routePath,
    methodLabel: safeAction === 'read_snapshot' ? 'GET' : safeAction === 'reset_synthetic_state' ? 'DELETE' : 'POST',
    action: safeAction,
    taskKey: typeof overrides.taskKey === 'string' ? safeTaskKey(overrides.taskKey) : 'synthetic-task-a',
    requestId: typeof overrides.requestId === 'string' ? overrides.requestId : 'browser-preview-request',
    tenantLabel: typeof overrides.tenantLabel === 'string' ? overrides.tenantLabel : 'Reference Site 01',
    actorRoleLabel: typeof overrides.actorRoleLabel === 'string' ? overrides.actorRoleLabel : 'MA Pod 1',
    idempotencyKey: typeof overrides.idempotencyKey === 'string' ? overrides.idempotencyKey : 'browser-preview-idempotency-key',
    clientStateVersion: typeof overrides.clientStateVersion === 'string' ? overrides.clientStateVersion : 'synthetic-ui-v1',
    previewOnly: true,
    rawInputEchoed: false,
    performsNetworkCalls: false,
    productBehaviorImplemented: false
  });
}

export function buildM07BrowserDbBackedReviewPathReport() {
  const bridgeStatus = buildM07DevRuntimeBridgeStatus();
  const requestPreview = buildM07DevRuntimeTaskStateRequest('mark_reviewed', {
    taskKey: 'synthetic-task-b',
    requestId: 'browser-db-review-preview',
    tenantLabel: 'Reference Site 01',
    actorRoleLabel: 'MA Pod 1',
    idempotencyKey: 'browser-db-review-preview',
    clientStateVersion: 'synthetic-ui-v1'
  });

  return deepFreeze({
    policy: m07BrowserDbBackedReviewPathPolicy,
    bridgeStatus,
    requestPreview,
    routePath,
    sourceSqlObject: m07BrowserDbBackedReviewPathPolicy.sourceSqlObject,
    localFallbackLabel: 'Local fallback active',
    transportLabel: 'No browser network call configured',
    devRuntimeLabel: 'DB-backed synthetic route available for dev review only',
    auditRef: 'not_persisted',
    permissions: {
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    },
    disabledBehaviorFlags: {
      browserTransportConfigured: false,
      performsNetworkCalls: false,
      callsApi: false,
      performsDatabaseAccess: false,
      persistsAuditRecords: false,
      emitsEvents: false,
      performsWorkflowRouting: false,
      performsWriteback: false,
      sendsPatientMessages: false,
      performsAiExecution: false,
      productBehaviorImplemented: false
    },
    safety: m07BrowserDbBackedReviewPathSafety
  });
}

export function validateM07DevRuntimeBridge() {
  const status = buildM07DevRuntimeBridgeStatus();
  const requestPreview = buildM07DevRuntimeTaskStateRequest('mark_reviewed');
  const unsupportedPreview = buildM07DevRuntimeTaskStateRequest('send_patient_message', {
    taskKey: 'Patient Jane Doe MRN 123'
  });
  const serialized = JSON.stringify({ status, requestPreview, unsupportedPreview });
  const forbiddenSubstrings = Object.freeze([
    'Jane Doe',
    'MRN 123',
    'DOB',
    'SSN',
    'phone',
    'email',
    'secret',
    'token',
    'send_patient_message'
  ]);
  const errors = [];

  if (status.policy.status !== 'resolved') errors.push('M07 browser dev-runtime bridge policy must be resolved');
  if (!status.policy.specGapIds.includes('SPEC_GAP-1139')) errors.push('M07 browser bridge must cite SPEC_GAP-1139');
  if (!status.policy.specGapIds.includes('SPEC_GAP-1140')) errors.push('M07 browser bridge must cite SPEC_GAP-1140');
  if (status.routePath !== routePath) errors.push('M07 browser bridge route path must match dev DB listener path');
  if (status.localFallbackLabel !== 'Local fallback active') errors.push('local fallback must remain visible');
  if (status.disabledBehaviorFlags.performsNetworkCalls !== false) errors.push('browser bridge must not perform network calls');
  if (status.disabledBehaviorFlags.performsDatabaseAccess !== false) errors.push('browser bridge must not access databases');
  if (requestPreview.previewOnly !== true) errors.push('browser bridge request preview must remain preview-only');
  if (requestPreview.performsNetworkCalls !== false) errors.push('browser bridge request preview must not perform network calls');
  if (unsupportedPreview.action !== 'unsupported_action') errors.push('unsupported actions must be redacted to safe labels');

  for (const substring of forbiddenSubstrings) {
    if (serialized.toLowerCase().includes(substring.toLowerCase())) errors.push(`bridge output includes forbidden text ${substring}`);
  }

  for (const [key, value] of Object.entries(m07DevRuntimeBridgeSafety)) {
    if (key === 'syntheticDataOnly' || key === 'browserBridgeMetadataDefined' || key === 'localFallbackRemainsDefault') {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  return deepFreeze({
    ok: errors.length === 0,
    errors,
    status,
    requestPreview,
    unsupportedPreview
  });
}

export function validateM07BrowserDbBackedReviewPath() {
  const report = buildM07BrowserDbBackedReviewPathReport();
  const unsafePreview = buildM07DevRuntimeTaskStateRequest('send_patient_message', {
    taskKey: 'Patient Jane Doe MRN 123',
    requestId: 'unsafe request label'
  });
  const serialized = JSON.stringify({ report, unsafePreview });
  const forbiddenSubstrings = Object.freeze([
    'Jane Doe',
    'MRN 123',
    'DOB',
    'SSN',
    'phone',
    'email',
    'secret',
    'token',
    'send_patient_message'
  ]);
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M07 browser DB-backed review path policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1160') errors.push('M07 browser DB-backed review path must cite SPEC_GAP-1160');
  if (report.routePath !== routePath) errors.push('M07 browser DB-backed review path route path must match dev DB route');
  if (report.requestPreview.previewOnly !== true) errors.push('M07 browser DB-backed review request preview must remain preview-only');
  if (report.requestPreview.performsNetworkCalls !== false) errors.push('M07 browser DB-backed review request preview must not call network');
  if (report.disabledBehaviorFlags.browserTransportConfigured !== false) errors.push('M07 browser DB-backed review path must not configure browser transport');
  if (report.disabledBehaviorFlags.callsApi !== false) errors.push('M07 browser DB-backed review path must not call APIs');
  if (report.disabledBehaviorFlags.performsDatabaseAccess !== false) errors.push('M07 browser DB-backed review path must not access databases');
  if (report.auditRef !== 'not_persisted') errors.push('M07 browser DB-backed review path auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('M07 browser DB-backed review path must not enforce RBAC');
  if (unsafePreview.action !== 'unsupported_action') errors.push('unsafe browser action must redact to unsupported_action');

  for (const substring of forbiddenSubstrings) {
    if (serialized.toLowerCase().includes(substring.toLowerCase())) errors.push(`browser DB-backed review output includes forbidden text ${substring}`);
  }

  for (const [key, value] of Object.entries(m07BrowserDbBackedReviewPathSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'browserDbBackedReviewPathMetadataDefined' ||
      key === 'localFallbackRemainsDefault' ||
      key === 'devRuntimeStatusVisible'
    ) {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  return deepFreeze({
    ok: errors.length === 0,
    errors,
    report,
    unsafePreview
  });
}
