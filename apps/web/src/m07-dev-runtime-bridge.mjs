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
