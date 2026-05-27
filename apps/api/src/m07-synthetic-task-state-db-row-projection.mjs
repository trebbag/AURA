import {
  m07SyntheticTaskStatePersistenceBlockerRegister,
  m07SyntheticTaskStatePersistenceFieldMap,
  m07SyntheticTaskStatePersistenceReadinessPolicy,
  m07SyntheticTaskStatePersistenceReadinessSafety,
  m07SyntheticTaskStatePersistenceRepositoryContract,
  validateM07SyntheticTaskStatePersistenceReadiness
} from './m07-synthetic-task-state-persistence-readiness.mjs';
import {
  m07SyntheticTaskStateRuntimePolicy,
  m07SyntheticTaskStateStore,
  resetM07SyntheticTaskStateStore
} from './m07-synthetic-task-state-runtime.mjs';

const sourceSqlObject = 'aura.m07_visit_prep_task';
const projectionStatuses = Object.freeze(['projection_preview_only', 'blocked_required_identity_missing', 'blocked_required_policy_missing']);
const requiredBlockedColumnNames = Object.freeze(['tenant_id', 'patient_id', 'appointment_id', 'visit_id', 'owner_user_id']);
const allowedPreviewTaskKeys = new Set(['synthetic-task-a', 'synthetic-task-b', 'synthetic-task-c', 'synthetic-task-d', 'synthetic-task-e']);

export const m07SyntheticTaskStateDbRowProjectionSafety = Object.freeze({
  syntheticDataOnly: true,
  rowProjectionPreviewImplemented: true,
  projectionMetadataOnly: true,
  databasePersistenceImplemented: false,
  databaseClientConfigured: false,
  repositoryAdapterConfigured: false,
  sqlMigrationAdded: false,
  performsDatabaseAccess: false,
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  emitsEvents: false,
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

export const m07SyntheticTaskStateDbRowProjectionPolicy = Object.freeze({
  specGapRange: 'SPEC_GAP-1111..SPEC_GAP-1130',
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M07',
  projectionName: 'M07 synthetic task-state database row projection preview',
  implementation: 'non_persistent_row_projection_preview',
  sourceSqlObject,
  predecessorReadinessSpecGapRange: m07SyntheticTaskStatePersistenceReadinessPolicy.specGapRange,
  predecessorRuntimeSpecGapRange: m07SyntheticTaskStateRuntimePolicy.specGapRange,
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task',
    'apps/api/src/m07-synthetic-task-state-runtime.mjs',
    'apps/api/src/m07-synthetic-task-state-persistence-readiness.mjs',
    'docs/spec-gaps/SPEC_GAP-1071-m07-db-persistence-readiness-source-lock.md',
    'docs/spec-gaps/SPEC_GAP-1110-m07-db-human-review-checkpoint.md'
  ]),
  rowCountSource: 'process_local_synthetic_task_snapshot',
  allowedProjectionStatuses: projectionStatuses,
  requiredBlockedColumnNames,
  projectionBoundary:
    'Build PHI-safe candidate row labels for review only; do not insert, update, query, migrate, connect, persist, audit, emit, route, write back, or execute product behavior.',
  safety: m07SyntheticTaskStateDbRowProjectionSafety
});

function previewStatusForTask(taskState) {
  if (!taskState?.taskKey || !allowedPreviewTaskKeys.has(taskState.taskKey)) return 'blocked_required_identity_missing';
  return 'blocked_required_policy_missing';
}

function buildCandidateRow(taskState, ordinal) {
  const stateLabel = taskState.reviewed === true ? 'reviewed_preview' : 'open_preview';

  return Object.freeze({
    sourceSqlObject,
    projectionStatus: previewStatusForTask(taskState),
    projectionOrdinal: ordinal + 1,
    durableWriteAuthorized: false,
    databaseAction: 'none',
    sqlStatementGenerated: false,
    taskKey: allowedPreviewTaskKeys.has(taskState.taskKey) ? taskState.taskKey : 'unknown_task_key',
    requiredBlockedColumns: requiredBlockedColumnNames,
    candidateColumnLabels: Object.freeze({
      module_code: 'M07',
      object_type: 'VisitPrepTask',
      status: stateLabel,
      state: taskState.reviewMarkerLabel === 'process_local_review_marker' ? 'human_review_preview' : 'open_preview',
      priority: 'normal',
      source_system: 'synthetic_previsit_process_local_task_state',
      source_links: 'source_labels_only',
      human_review_status: taskState.reviewed === true ? 'reviewed_preview_not_persisted' : 'human_review_required',
      ai_generated: false,
      writeback_status: 'not_authorized',
      sensitivity_classification: 'operational',
      payload_json: 'blocked_no_payload_serialization',
      metadata_json: 'source_and_safety_labels_only',
      row_version: 'blocked_concurrency_policy_missing'
    }),
    blockedReasonCodes: Object.freeze([
      'M07_DB_TENANT_IDENTITY_UNRESOLVED',
      'M07_DB_PATIENT_VISIT_IDS_NOT_ALLOWED_IN_SYNTHETIC_SLICE',
      'M07_DB_USER_ID_MAPPING_UNRESOLVED',
      'M07_DB_AUDIT_PERSISTENCE_UNRESOLVED',
      'M07_DB_IDEMPOTENCY_AND_CONCURRENCY_UNRESOLVED'
    ]),
    rawValueEchoed: false,
    productBehaviorImplemented: false
  });
}

function safeTaskKey(value) {
  return typeof value === 'string' && allowedPreviewTaskKeys.has(value) ? value : 'unknown_task_key';
}

export function previewM07SyntheticTaskStateDbRowProjectionInput(input = {}) {
  const taskKey = safeTaskKey(input.taskKey);

  return Object.freeze({
    specGapRange: m07SyntheticTaskStateDbRowProjectionPolicy.specGapRange,
    ok: taskKey !== 'unknown_task_key',
    taskKey,
    sourceSqlObject,
    projectionStatus: taskKey === 'unknown_task_key' ? 'blocked_required_identity_missing' : 'blocked_required_policy_missing',
    rawInputEchoed: false,
    databasePersistenceImplemented: false,
    productBehaviorImplemented: false
  });
}

export function buildM07SyntheticTaskStateCandidateRows() {
  const snapshot = m07SyntheticTaskStateStore.readSnapshot();
  return Object.freeze(snapshot.taskStates.map((taskState, index) => buildCandidateRow(taskState, index)));
}

export function buildM07SyntheticTaskStateDbRowProjectionReport() {
  resetM07SyntheticTaskStateStore();
  const readinessValidation = validateM07SyntheticTaskStatePersistenceReadiness();
  const candidateRows = buildM07SyntheticTaskStateCandidateRows();
  const unknownInputPreview = previewM07SyntheticTaskStateDbRowProjectionInput({
    taskKey: 'Synthetic Patient Jane MRN 123'
  });
  const serializedPreview = JSON.stringify({
    policy: m07SyntheticTaskStateDbRowProjectionPolicy,
    candidateRows,
    unknownInputPreview
  });
  const forbiddenSubstrings = Object.freeze([
    'Synthetic Patient Jane',
    'MRN 123',
    'DOB',
    'SSN',
    'diagnosis',
    'clinical text',
    'billing text',
    'claim id',
    'secret',
    'token',
    'payload snippet'
  ]);

  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    }),
    policy: m07SyntheticTaskStateDbRowProjectionPolicy,
    readinessValidationOk: readinessValidation.ok,
    sourceSqlObject,
    candidateRowCount: candidateRows.length,
    candidateRows,
    requiredBlockedColumnNames,
    fieldMapColumnCount: m07SyntheticTaskStatePersistenceFieldMap.length,
    unresolvedBlockerCount: m07SyntheticTaskStatePersistenceBlockerRegister.length,
    repositoryCallableMethodCount: m07SyntheticTaskStatePersistenceRepositoryContract.currentlyCallableMethods.length,
    unknownInputPreview,
    forbiddenMatches: Object.freeze(
      forbiddenSubstrings.filter((substring) => serializedPreview.toLowerCase().includes(substring.toLowerCase()))
    ),
    predecessorReadinessSafety: m07SyntheticTaskStatePersistenceReadinessSafety,
    safety: m07SyntheticTaskStateDbRowProjectionSafety
  });
}

export function validateM07SyntheticTaskStateDbRowProjection() {
  const report = buildM07SyntheticTaskStateDbRowProjectionReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M07 DB row projection policy must be resolved');
  if (report.policy.specGapRange !== 'SPEC_GAP-1111..SPEC_GAP-1130') errors.push('M07 DB row projection must cite SPEC_GAP-1111..SPEC_GAP-1130');
  if (report.readinessValidationOk !== true) errors.push('predecessor persistence readiness validation must pass');
  if (report.sourceSqlObject !== sourceSqlObject) errors.push('row projection must cite aura.m07_visit_prep_task');
  if (report.candidateRowCount !== 5) errors.push('row projection must produce five synthetic candidate rows');
  if (report.fieldMapColumnCount !== 30) errors.push('row projection must use the 30-column persistence readiness field map');
  if (report.repositoryCallableMethodCount !== 0) errors.push('repository callable method count must remain zero');
  if (report.unknownInputPreview.rawInputEchoed !== false) errors.push('unknown task row projection input must not echo raw values');
  if (report.forbiddenMatches.length !== 0) errors.push(`M07 DB row projection echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const row of report.candidateRows) {
    if (row.durableWriteAuthorized !== false) errors.push(`${row.taskKey} must not authorize durable writes`);
    if (row.sqlStatementGenerated !== false) errors.push(`${row.taskKey} must not generate SQL statements`);
    if (!projectionStatuses.includes(row.projectionStatus)) errors.push(`${row.taskKey} has invalid projection status`);
    for (const columnName of requiredBlockedColumnNames) {
      if (!row.requiredBlockedColumns.includes(columnName)) errors.push(`${row.taskKey} missing blocked column ${columnName}`);
    }
  }

  for (const [key, value] of Object.entries(m07SyntheticTaskStateDbRowProjectionSafety)) {
    if (key === 'syntheticDataOnly' || key === 'rowProjectionPreviewImplemented' || key === 'projectionMetadataOnly') {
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
