import {
  buildM07SyntheticTaskStateCandidateRows,
  validateM07SyntheticTaskStateDbRowProjection
} from './m07-synthetic-task-state-db-row-projection.mjs';
import {
  m07SyntheticTaskStateDatabasePersistenceDecisionPolicy,
  validateM07SyntheticTaskStateDatabasePersistenceDecision
} from './m07-synthetic-task-state-db-persistence-decision.mjs';
import { m07SyntheticTaskStateStore, resetM07SyntheticTaskStateStore } from './m07-synthetic-task-state-runtime.mjs';

const sourceSqlObject = 'aura.m07_visit_prep_task';
const canonicalEnvelopeFields = Object.freeze(['requestId', 'tenantId', 'data', 'warnings', 'errors', 'auditRef', 'permissions']);
const allowedActions = Object.freeze(['read_snapshot', 'mark_reviewed', 'reset_synthetic_state']);
const allowedTenantLabels = new Set(['synthetic_tenant_reference_site', 'Reference Site 01', 'tenant-label-only']);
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

function sanitizeSafeToken(value, fallback) {
  if (typeof value !== 'string') return fallback;
  return /^[a-z0-9_.:-]{1,80}$/iu.test(value) ? value : `${fallback}_redacted`;
}

function sanitizeRequestId(value) {
  return sanitizeSafeToken(value, 'request_label_not_provided');
}

function sanitizeTenantLabel(value) {
  return typeof value === 'string' && allowedTenantLabels.has(value) ? value : 'synthetic_tenant_reference_site';
}

function sanitizeActorRoleLabel(value) {
  return typeof value === 'string' && allowedActorRoleLabels.has(value) ? value : 'synthetic_staff_reviewer';
}

function sourceTaskRows() {
  resetM07SyntheticTaskStateStore();
  const taskStates = m07SyntheticTaskStateStore.readSnapshot().taskStates;
  const candidateRows = buildM07SyntheticTaskStateCandidateRows();

  return taskStates.map((taskState, index) => {
    const candidate = candidateRows[index];
    return deepFreeze({
      syntheticRowKey: `m07-row-${taskState.taskKey}`,
      sourceSqlObject,
      taskKey: taskState.taskKey,
      sourceVisitKey: taskState.sourceVisitKey,
      tenantLabel: 'synthetic_tenant_reference_site',
      siteLabel: 'Reference Site 01',
      module_code: 'M07',
      object_type: 'VisitPrepTask',
      status: 'open',
      state: 'human_review_required',
      ownerRoleLabel: taskState.ownerRoleLabel,
      priority: 'normal',
      dueWindowLabel: index < 2 ? 'tomorrow_08_00' : 'huddle_window',
      source_system: 'synthetic_previsit_task_state',
      source_record_id: 'synthetic_key_label_only',
      source_links: candidate.sourceSqlObject,
      confidence_score: null,
      human_review_status: 'human_review_required',
      reviewed_by: null,
      reviewed_at: null,
      ai_generated: false,
      writeback_status: 'not_authorized',
      sensitivity_classification: 'operational',
      payload_json: 'blocked_no_payload_serialization',
      metadata_json: 'source_and_safety_labels_only',
      row_version: 1,
      auditRef: 'not_persisted',
      productBehaviorImplemented: false
    });
  });
}

function initialSyntheticDatabaseSnapshot() {
  return deepFreeze({
    version: 1,
    seedVersion: 'm07_synthetic_task_state_seed_v1',
    moduleId: 'M07',
    sourceSqlObject,
    storeScope: 'm07_synthetic_task_state_database_harness',
    storeType: 'process_local_synthetic_database_harness',
    rowCount: 5,
    rows: sourceTaskRows(),
    idempotencyRecords: [],
    auditRef: 'not_persisted'
  });
}

let syntheticDatabaseSnapshot = initialSyntheticDatabaseSnapshot();

function rowForTask(taskKey) {
  return syntheticDatabaseSnapshot.rows.find((row) => row.taskKey === taskKey);
}

function idempotencyKeyFor(request, actorRoleLabel, tenantLabel) {
  const provided = sanitizeSafeToken(request.idempotencyKey, '');
  if (provided) return provided;
  return `m07:${tenantLabel}:${request.taskKey}:mark_reviewed:${actorRoleLabel}:v${request.clientStateVersion ?? 'synthetic'}`;
}

function replaceRow(nextRow) {
  syntheticDatabaseSnapshot = deepFreeze({
    ...syntheticDatabaseSnapshot,
    rows: syntheticDatabaseSnapshot.rows.map((row) => (row.taskKey === nextRow.taskKey ? nextRow : row))
  });
  return syntheticDatabaseSnapshot;
}

function addIdempotencyRecord(record) {
  syntheticDatabaseSnapshot = deepFreeze({
    ...syntheticDatabaseSnapshot,
    idempotencyRecords: [...syntheticDatabaseSnapshot.idempotencyRecords, record]
  });
  return syntheticDatabaseSnapshot;
}

function markReviewed(request) {
  const tenantLabel = sanitizeTenantLabel(request.tenantLabel);
  const actorRoleLabel = sanitizeActorRoleLabel(request.actorRoleLabel);
  const row = rowForTask(request.taskKey);
  if (!row) return syntheticDatabaseSnapshot;

  const idempotencyKey = idempotencyKeyFor(request, actorRoleLabel, tenantLabel);
  const existingIdempotencyRecord = syntheticDatabaseSnapshot.idempotencyRecords.find((record) => record.idempotencyKey === idempotencyKey);
  if (existingIdempotencyRecord) return syntheticDatabaseSnapshot;

  const nextRow = deepFreeze({
    ...row,
    tenantLabel,
    status: 'reviewed',
    state: 'human_review_preview',
    human_review_status: 'reviewed_preview_not_persisted',
    reviewed_by: actorRoleLabel,
    reviewed_at: 'synthetic_time_label',
    row_version: row.status === 'reviewed' ? row.row_version : row.row_version + 1,
    auditRef: 'not_persisted'
  });

  replaceRow(nextRow);
  addIdempotencyRecord(
    deepFreeze({
      idempotencyKey,
      taskKey: row.taskKey,
      action: 'mark_reviewed',
      resultLabel: row.status === 'reviewed' ? 'already_reviewed_no_duplicate_row' : 'reviewed_once',
      tenantLabel,
      actorRoleLabel,
      auditRef: 'not_persisted'
    })
  );

  return syntheticDatabaseSnapshot;
}

function resetSyntheticDatabaseSnapshot() {
  syntheticDatabaseSnapshot = initialSyntheticDatabaseSnapshot();
  return syntheticDatabaseSnapshot;
}

function buildErrors(request, action) {
  const errors = [];
  if (!allowedActions.includes(action)) {
    errors.push(
      Object.freeze({
        code: 'M07_SYNTHETIC_DB_UNSUPPORTED_ACTION',
        fieldPath: 'action',
        message: 'Unsupported M07 synthetic database task-state action',
        rawValueEchoed: false
      })
    );
  }
  if (action === 'mark_reviewed' && typeof request.taskKey !== 'string') {
    errors.push(
      Object.freeze({
        code: 'M07_SYNTHETIC_DB_TASK_KEY_REQUIRED',
        fieldPath: 'taskKey',
        message: 'Synthetic task key is required',
        rawValueEchoed: false
      })
    );
  } else if (action === 'mark_reviewed' && typeof request.taskKey === 'string' && !rowForTask(request.taskKey)) {
    errors.push(
      Object.freeze({
        code: 'M07_SYNTHETIC_DB_UNKNOWN_TASK_KEY',
        fieldPath: 'taskKey',
        message: 'Synthetic task key is not recognized',
        rawValueEchoed: false
      })
    );
  }
  for (const key of Object.keys(request)) {
    if (!allowedRequestLabels.includes(key)) {
      errors.push(
        Object.freeze({
          code: 'M07_SYNTHETIC_DB_UNSUPPORTED_FIELD',
          fieldPath: '$.request',
          message: 'Unsupported request label for M07 synthetic database task state',
          rawValueEchoed: false
        })
      );
    }
  }
  return errors;
}

function disabledBehaviorFlags() {
  return Object.freeze({
    liveDatabaseConnection: false,
    externalDatabaseAccess: false,
    sqlMigrationAdded: false,
    sqlStatementExecution: false,
    auditPersistence: false,
    rbacEnforcement: false,
    eventEmission: false,
    eventConsumption: false,
    workflowRouting: false,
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

function buildEnvelope({ request, action, snapshot, errors }) {
  const reviewedRowCount = snapshot.rows.filter((row) => row.status === 'reviewed').length;

  return deepFreeze({
    requestId: sanitizeRequestId(request.requestId),
    tenantId: sanitizeTenantLabel(request.tenantLabel),
    data:
      errors.length === 0
        ? {
            moduleId: 'M07',
            sourceSqlObject,
            actionLabel: action,
            storeScope: snapshot.storeScope,
            storeType: snapshot.storeType,
            seedVersion: snapshot.seedVersion,
            rowCount: snapshot.rows.length,
            reviewedRowCount,
            idempotencyRecordCount: snapshot.idempotencyRecords.length,
            rows: snapshot.rows,
            idempotencyRecords: snapshot.idempotencyRecords,
            sourceLabels: [
              'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task',
              'apps/api/src/m07-synthetic-task-state-runtime.mjs',
              'docs/spec-gaps/SPEC_GAP-1135-m07-database-backed-synthetic-task-state-persistence-foundation.md'
            ],
            disabledBehaviorFlags: disabledBehaviorFlags()
          }
        : null,
    warnings: [
      {
        code: 'M07_SYNTHETIC_DB_HARNESS_ONLY',
        message: 'Synthetic task-state database persistence uses an in-process harness and is not a live database connection'
      }
    ],
    errors,
    auditRef: 'not_persisted',
    permissions: {
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false,
      actorRoleLabel: sanitizeActorRoleLabel(request.actorRoleLabel)
    }
  });
}

export const m07SyntheticTaskStateDatabaseRepositorySafety = Object.freeze({
  syntheticDataOnly: true,
  databaseBackedSyntheticPersistenceImplemented: true,
  usesSyntheticDatabaseHarness: true,
  sourceSqlObjectMapped: true,
  deterministicSeedImplemented: true,
  deterministicResetImplemented: true,
  idempotencyImplemented: true,
  rollbackProbeImplemented: true,
  liveDatabaseConnectionConfigured: false,
  externalDatabaseAccess: false,
  databaseClientConfigured: false,
  sqlMigrationAdded: false,
  sqlStatementExecuted: false,
  persistsAuditRecords: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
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

export const m07SyntheticTaskStateDatabaseRepositoryPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1135',
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M07',
  repositoryName: 'M07 synthetic task-state database repository',
  sourceSqlObject,
  predecessorDecisionSpecGapId: m07SyntheticTaskStateDatabasePersistenceDecisionPolicy.specGapId,
  storeBoundary: 'process_local_synthetic_database_harness',
  canonicalEnvelopeFields,
  allowedActions,
  allowedRequestLabels,
  seedPolicy: 'deterministic_five_source_backed_synthetic_rows',
  resetPolicy: 'reset_harness_to_seed_rows_only',
  idempotencyPolicy: 'tenant_task_action_actor_client_version_or_explicit_idempotency_key',
  rollbackPolicy: 'in_process_snapshot_restore_probe_only',
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  sourceArtifacts: [
    'AGENTS.md',
    'docs/spec-gaps/SPEC_GAP-1135-m07-database-backed-synthetic-task-state-persistence-foundation.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task',
    'apps/api/src/m07-synthetic-task-state-runtime.mjs',
    'apps/api/src/m07-synthetic-task-state-db-row-projection.mjs'
  ],
  safety: m07SyntheticTaskStateDatabaseRepositorySafety
});

export function resetM07SyntheticTaskStateDatabaseRepository() {
  return resetSyntheticDatabaseSnapshot();
}

export const m07SyntheticTaskStateDatabaseRepository = Object.freeze({
  sourceSqlObject,
  storeType: 'process_local_synthetic_database_harness',
  readSnapshot: () => syntheticDatabaseSnapshot,
  reset: resetM07SyntheticTaskStateDatabaseRepository,
  handleRequest: handleM07SyntheticTaskStateDatabaseRequest,
  runRollbackProbe: runM07SyntheticTaskStateDatabaseRollbackProbe
});

export function handleM07SyntheticTaskStateDatabaseRequest(request = {}) {
  const input = request && typeof request === 'object' && !Array.isArray(request) ? request : {};
  const action = typeof input.action === 'string' ? input.action : 'read_snapshot';
  const errors = buildErrors(input, action);
  let snapshot = syntheticDatabaseSnapshot;

  if (errors.length === 0 && action === 'mark_reviewed') snapshot = markReviewed(input);
  if (errors.length === 0 && action === 'reset_synthetic_state') snapshot = resetSyntheticDatabaseSnapshot();

  return deepFreeze({
    specGapId: m07SyntheticTaskStateDatabaseRepositoryPolicy.specGapId,
    ok: errors.length === 0,
    repositoryName: m07SyntheticTaskStateDatabaseRepositoryPolicy.repositoryName,
    actionLabel: allowedActions.includes(action) ? action : 'unsupported_action',
    sourceSqlObject,
    rawInputEchoed: false,
    syntheticDatabaseHarnessOnly: true,
    envelope: buildEnvelope({ request: input, action: allowedActions.includes(action) ? action : 'unsupported_action', snapshot, errors }),
    safety: m07SyntheticTaskStateDatabaseRepositorySafety
  });
}

export function runM07SyntheticTaskStateDatabaseRollbackProbe() {
  resetSyntheticDatabaseSnapshot();
  const beforeSnapshot = syntheticDatabaseSnapshot;
  const beforeSerialized = JSON.stringify(beforeSnapshot);
  const markResponse = handleM07SyntheticTaskStateDatabaseRequest({
    action: 'mark_reviewed',
    taskKey: 'synthetic-task-a',
    actorRoleLabel: 'MA Pod 1',
    tenantLabel: 'Reference Site 01',
    idempotencyKey: 'rollback-probe-key'
  });
  const mutatedReviewedRowCount = markResponse.envelope.data.reviewedRowCount;
  syntheticDatabaseSnapshot = beforeSnapshot;
  const afterSerialized = JSON.stringify(syntheticDatabaseSnapshot);

  return deepFreeze({
    ok: beforeSerialized === afterSerialized && mutatedReviewedRowCount === 1,
    sourceSqlObject,
    rollbackScope: 'process_local_synthetic_database_harness',
    beforeRowCount: beforeSnapshot.rows.length,
    afterRowCount: syntheticDatabaseSnapshot.rows.length,
    mutatedReviewedRowCount,
    restoredReviewedRowCount: syntheticDatabaseSnapshot.rows.filter((row) => row.status === 'reviewed').length,
    auditRef: 'not_persisted',
    productBehaviorImplemented: false
  });
}

export function buildM07SyntheticTaskStateDatabaseRepositoryReport() {
  resetSyntheticDatabaseSnapshot();
  const initialSnapshotResponse = handleM07SyntheticTaskStateDatabaseRequest({ action: 'read_snapshot', requestId: 'db-harness-read' });
  const markReviewedResponse = handleM07SyntheticTaskStateDatabaseRequest({
    action: 'mark_reviewed',
    taskKey: 'synthetic-task-a',
    actorRoleLabel: 'MA Pod 1',
    tenantLabel: 'Reference Site 01',
    idempotencyKey: 'synthetic-task-a-review-key',
    requestId: 'db-harness-mark'
  });
  const repeatedMarkReviewedResponse = handleM07SyntheticTaskStateDatabaseRequest({
    action: 'mark_reviewed',
    taskKey: 'synthetic-task-a',
    actorRoleLabel: 'MA Pod 1',
    tenantLabel: 'Reference Site 01',
    idempotencyKey: 'synthetic-task-a-review-key',
    requestId: 'db-harness-mark-repeat'
  });
  const unknownTaskResponse = handleM07SyntheticTaskStateDatabaseRequest({
    action: 'mark_reviewed',
    taskKey: 'patient Jane Doe MRN 123',
    requestId: 'unsafe request label'
  });
  const unsupportedActionResponse = handleM07SyntheticTaskStateDatabaseRequest({
    action: 'send_patient_message',
    taskKey: 'synthetic-task-a'
  });
  const rollbackProbe = runM07SyntheticTaskStateDatabaseRollbackProbe();
  const resetResponse = handleM07SyntheticTaskStateDatabaseRequest({ action: 'reset_synthetic_state', requestId: 'db-harness-reset' });
  const decisionValidation = validateM07SyntheticTaskStateDatabasePersistenceDecision();
  const rowProjectionValidation = validateM07SyntheticTaskStateDbRowProjection();
  const serializedUnsafeResponses = JSON.stringify({
    unknownTaskResponse,
    unsupportedActionResponse
  });
  const forbiddenSubstrings = Object.freeze([
    'Jane Doe',
    'MRN 123',
    'DOB',
    'SSN',
    'phone',
    'email',
    'secret',
    'token',
    'send_patient_message',
    'clinical free text',
    'billing free text',
    'claim id'
  ]);

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: m07SyntheticTaskStateDatabaseRepositoryPolicy,
    decisionValidationOk: decisionValidation.ok,
    rowProjectionValidationOk: rowProjectionValidation.ok,
    initialSnapshotResponse,
    markReviewedResponse,
    repeatedMarkReviewedResponse,
    unknownTaskResponse,
    unsupportedActionResponse,
    rollbackProbe,
    resetResponse,
    rowCount: initialSnapshotResponse.envelope.data.rowCount,
    reviewedRowCountAfterMark: markReviewedResponse.envelope.data.reviewedRowCount,
    idempotencyRecordCountAfterRepeat: repeatedMarkReviewedResponse.envelope.data.idempotencyRecordCount,
    resetReviewedRowCount: resetResponse.envelope.data.reviewedRowCount,
    forbiddenMatches: forbiddenSubstrings.filter((substring) => serializedUnsafeResponses.toLowerCase().includes(substring.toLowerCase())),
    safety: m07SyntheticTaskStateDatabaseRepositorySafety
  });
}

export function validateM07SyntheticTaskStateDatabaseRepository() {
  const report = buildM07SyntheticTaskStateDatabaseRepositoryReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M07 synthetic database repository policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1135') errors.push('M07 synthetic database repository must cite SPEC_GAP-1135');
  if (report.decisionValidationOk !== true) errors.push('predecessor DB decision validation must pass');
  if (report.rowProjectionValidationOk !== true) errors.push('row projection validation must pass');
  if (report.rowCount !== 5) errors.push('M07 synthetic database harness must seed five task rows');
  if (report.initialSnapshotResponse.envelope.data.sourceSqlObject !== sourceSqlObject) errors.push('source SQL object must be aura.m07_visit_prep_task');
  if (report.markReviewedResponse.ok !== true) errors.push('mark_reviewed must succeed for a recognized task');
  if (report.reviewedRowCountAfterMark !== 1) errors.push('mark_reviewed must review exactly one row');
  if (report.repeatedMarkReviewedResponse.ok !== true) errors.push('repeated mark_reviewed must succeed idempotently');
  if (report.idempotencyRecordCountAfterRepeat !== 1) errors.push('repeated mark_reviewed must not create duplicate idempotency records');
  if (report.unknownTaskResponse.ok !== false) errors.push('unknown task key must fail safely');
  if (report.unsupportedActionResponse.ok !== false) errors.push('unsupported action must fail safely');
  if (report.rollbackProbe.ok !== true) errors.push('rollback probe must restore the synthetic database snapshot');
  if (report.resetReviewedRowCount !== 0) errors.push('reset must restore all rows to unreviewed state');
  if (report.markReviewedResponse.envelope.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.markReviewedResponse.envelope.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`M07 synthetic database repository echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const field of canonicalEnvelopeFields) {
    if (!Object.hasOwn(report.markReviewedResponse.envelope, field)) errors.push(`canonical envelope missing ${field}`);
  }

  for (const [key, value] of Object.entries(m07SyntheticTaskStateDatabaseRepositorySafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'databaseBackedSyntheticPersistenceImplemented' ||
      key === 'usesSyntheticDatabaseHarness' ||
      key === 'sourceSqlObjectMapped' ||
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

  return Object.freeze({
    ok: errors.length === 0,
    errors: Object.freeze(errors),
    report
  });
}
