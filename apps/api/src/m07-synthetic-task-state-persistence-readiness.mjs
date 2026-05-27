import {
  buildM07SyntheticTaskStateRuntimeReport,
  m07SyntheticTaskStateRuntimePolicy,
  m07SyntheticTaskStateRuntimeSafety,
  m07SyntheticTaskStateStore
} from './m07-synthetic-task-state-runtime.mjs';

const sqlObjectName = 'aura.m07_visit_prep_task';

const canonicalEnvelopeFields = Object.freeze(['requestId', 'tenantId', 'data', 'warnings', 'errors', 'auditRef', 'permissions']);

const sqlColumnInventory = Object.freeze([
  Object.freeze({ columnName: 'id', persistenceStatus: 'database_generated_uuid', syntheticRuntimeMapping: 'not_mapped' }),
  Object.freeze({ columnName: 'tenant_id', persistenceStatus: 'blocked_requires_tenant_resolution', syntheticRuntimeMapping: 'tenantLabel' }),
  Object.freeze({ columnName: 'site_id', persistenceStatus: 'blocked_requires_site_resolution', syntheticRuntimeMapping: 'sourceVisitKey' }),
  Object.freeze({ columnName: 'patient_id', persistenceStatus: 'blocked_no_patient_identity_in_synthetic_slice', syntheticRuntimeMapping: 'not_mapped' }),
  Object.freeze({ columnName: 'appointment_id', persistenceStatus: 'blocked_no_appointment_identity_in_synthetic_slice', syntheticRuntimeMapping: 'not_mapped' }),
  Object.freeze({ columnName: 'visit_id', persistenceStatus: 'blocked_no_visit_identity_in_synthetic_slice', syntheticRuntimeMapping: 'sourceVisitKey' }),
  Object.freeze({ columnName: 'module_code', persistenceStatus: 'source_backed_static_label', syntheticRuntimeMapping: 'moduleId' }),
  Object.freeze({ columnName: 'object_type', persistenceStatus: 'source_backed_static_label', syntheticRuntimeMapping: 'VisitPrepTask' }),
  Object.freeze({ columnName: 'status', persistenceStatus: 'candidate_mapping_only', syntheticRuntimeMapping: 'stateLabel' }),
  Object.freeze({ columnName: 'state', persistenceStatus: 'candidate_mapping_only', syntheticRuntimeMapping: 'reviewMarkerLabel' }),
  Object.freeze({ columnName: 'owner_user_id', persistenceStatus: 'blocked_requires_user_resolution', syntheticRuntimeMapping: 'ownerRoleLabel' }),
  Object.freeze({ columnName: 'priority', persistenceStatus: 'candidate_mapping_only', syntheticRuntimeMapping: 'priorityLabel' }),
  Object.freeze({ columnName: 'due_at', persistenceStatus: 'blocked_requires_timestamp_policy', syntheticRuntimeMapping: 'dueWindowLabel' }),
  Object.freeze({ columnName: 'source_system', persistenceStatus: 'candidate_mapping_only', syntheticRuntimeMapping: 'sourceLabel' }),
  Object.freeze({ columnName: 'source_record_id', persistenceStatus: 'blocked_no_external_ids_in_synthetic_slice', syntheticRuntimeMapping: 'not_mapped' }),
  Object.freeze({ columnName: 'source_links', persistenceStatus: 'candidate_mapping_only', syntheticRuntimeMapping: 'sourceLabels' }),
  Object.freeze({ columnName: 'confidence_score', persistenceStatus: 'blocked_no_runtime_scoring_in_synthetic_slice', syntheticRuntimeMapping: 'not_mapped' }),
  Object.freeze({ columnName: 'human_review_status', persistenceStatus: 'candidate_mapping_only', syntheticRuntimeMapping: 'reviewMarkerLabel' }),
  Object.freeze({ columnName: 'reviewed_by', persistenceStatus: 'blocked_requires_user_resolution', syntheticRuntimeMapping: 'reviewerRoleLabel' }),
  Object.freeze({ columnName: 'reviewed_at', persistenceStatus: 'blocked_requires_timestamp_policy', syntheticRuntimeMapping: 'not_mapped' }),
  Object.freeze({ columnName: 'ai_generated', persistenceStatus: 'source_backed_false_label', syntheticRuntimeMapping: 'false' }),
  Object.freeze({ columnName: 'writeback_status', persistenceStatus: 'blocked_writeback_not_authorized', syntheticRuntimeMapping: 'not_mapped' }),
  Object.freeze({ columnName: 'sensitivity_classification', persistenceStatus: 'source_backed_static_label', syntheticRuntimeMapping: 'operational' }),
  Object.freeze({ columnName: 'payload_json', persistenceStatus: 'blocked_requires_payload_redaction_policy', syntheticRuntimeMapping: 'taskStateLabelsOnly' }),
  Object.freeze({ columnName: 'metadata_json', persistenceStatus: 'candidate_mapping_only', syntheticRuntimeMapping: 'sourceAndSafetyLabelsOnly' }),
  Object.freeze({ columnName: 'created_by', persistenceStatus: 'blocked_requires_user_resolution', syntheticRuntimeMapping: 'not_mapped' }),
  Object.freeze({ columnName: 'updated_by', persistenceStatus: 'blocked_requires_user_resolution', syntheticRuntimeMapping: 'not_mapped' }),
  Object.freeze({ columnName: 'created_at', persistenceStatus: 'database_generated_timestamp', syntheticRuntimeMapping: 'not_mapped' }),
  Object.freeze({ columnName: 'updated_at', persistenceStatus: 'database_generated_timestamp', syntheticRuntimeMapping: 'not_mapped' }),
  Object.freeze({ columnName: 'row_version', persistenceStatus: 'blocked_requires_concurrency_policy', syntheticRuntimeMapping: 'clientStateVersion' })
]);

const sqlIndexInventory = Object.freeze([
  'idx_m07_visit_prep_task_tenant',
  'idx_m07_visit_prep_task_patient',
  'idx_m07_visit_prep_task_visit',
  'idx_m07_visit_prep_task_status',
  'idx_m07_visit_prep_task_owner'
]);

export const m07SyntheticTaskStatePersistenceReadinessSafety = Object.freeze({
  syntheticDataOnly: true,
  readinessMetadataOnly: true,
  repositoryContractDefined: true,
  databasePersistenceImplemented: false,
  repositoryAdapterConfigured: false,
  databaseClientConfigured: false,
  sqlMigrationAdded: false,
  performsDatabaseAccess: false,
  performsDatabaseWrites: false,
  performsDatabaseReads: false,
  startsServer: false,
  listensOnPort: false,
  registersEndpointHandlers: false,
  exposesHttpEndpoint: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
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

export const m07SyntheticTaskStatePersistenceReadinessPolicy = Object.freeze({
  specGapRange: 'SPEC_GAP-1071..SPEC_GAP-1110',
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M07',
  runtimeName: 'M07 synthetic task-state database persistence readiness',
  implementation: 'database_persistence_readiness_metadata_only',
  sourceSqlObject: sqlObjectName,
  sourceSqlColumnCount: sqlColumnInventory.length,
  sourceSqlIndexCount: sqlIndexInventory.length,
  canonicalEnvelopeFields,
  predecessorRuntime: m07SyntheticTaskStateRuntimePolicy.runtimeName,
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task',
    'apps/api/src/m07-synthetic-task-state-runtime.mjs',
    'apps/api/src/m07-dev-synthetic-task-state-listener.mjs',
    'docs/spec-gaps/SPEC_GAP-1004-m07-database-persistence-blocker.md',
    'docs/spec-gaps/SPEC_GAP-1028-m07-database-persistence-next-decision.md',
    'docs/spec-gaps/SPEC_GAP-1051-m07-dev-task-state-no-database.md'
  ]),
  allowedOutputLabels: Object.freeze([
    'table name',
    'column name',
    'index name',
    'synthetic task key count',
    'repository method label',
    'blocker code',
    'SPEC_GAP ID',
    'disabled behavior flag'
  ]),
  runtimeBoundary:
    'readiness metadata only for future database-backed synthetic M07 task-state persistence; no SQL migration, database client, repository adapter, durable read/write, auth enforcement, audit persistence, events, workflow, writeback, or product behavior',
  safety: m07SyntheticTaskStatePersistenceReadinessSafety
});

export const m07SyntheticTaskStatePersistenceFieldMap = Object.freeze(
  sqlColumnInventory.map((column) =>
    Object.freeze({
      ...column,
      sourceObject: sqlObjectName,
      mappingAuthority: 'source_mapping_only_not_persistence',
      rawValueEchoed: false
    })
  )
);

export const m07SyntheticTaskStatePersistenceRepositoryContract = Object.freeze({
  repositoryName: 'M07SyntheticTaskStatePersistenceRepository',
  sourceObject: sqlObjectName,
  implementationStatus: 'not_implemented_blocked_until_future_spec_gap',
  adapterStatus: 'not_configured',
  connectionStatus: 'not_configured',
  allowedFutureMethods: Object.freeze([
    Object.freeze({ methodName: 'readSyntheticTaskSnapshot', currentStatus: 'blocked_metadata_only' }),
    Object.freeze({ methodName: 'markSyntheticTaskReviewed', currentStatus: 'blocked_metadata_only' }),
    Object.freeze({ methodName: 'resetSyntheticTaskState', currentStatus: 'blocked_metadata_only' })
  ]),
  currentlyCallableMethods: Object.freeze([]),
  performsDatabaseAccess: false,
  performsDatabaseWrites: false,
  performsDatabaseReads: false,
  persistsAuditRecords: false,
  productBehaviorImplemented: false
});

export const m07SyntheticTaskStatePersistenceBlockerRegister = Object.freeze([
  Object.freeze({ blockerCode: 'M07_DB_TENANT_IDENTITY_UNRESOLVED', status: 'blocked_until_future_spec_gap', sourceColumn: 'tenant_id' }),
  Object.freeze({ blockerCode: 'M07_DB_PATIENT_VISIT_IDS_NOT_ALLOWED_IN_SYNTHETIC_SLICE', status: 'blocked_until_future_spec_gap', sourceColumn: 'patient_id|appointment_id|visit_id' }),
  Object.freeze({ blockerCode: 'M07_DB_USER_ID_MAPPING_UNRESOLVED', status: 'blocked_until_future_spec_gap', sourceColumn: 'owner_user_id|reviewed_by|created_by|updated_by' }),
  Object.freeze({ blockerCode: 'M07_DB_AUTH_RBAC_ENFORCEMENT_UNRESOLVED', status: 'blocked_until_future_spec_gap', sourceColumn: 'permissions' }),
  Object.freeze({ blockerCode: 'M07_DB_AUDIT_PERSISTENCE_UNRESOLVED', status: 'blocked_until_future_spec_gap', sourceColumn: 'auditRef' }),
  Object.freeze({ blockerCode: 'M07_DB_IDEMPOTENCY_AND_CONCURRENCY_UNRESOLVED', status: 'blocked_until_future_spec_gap', sourceColumn: 'row_version' }),
  Object.freeze({ blockerCode: 'M07_DB_TRANSACTION_ROLLBACK_POLICY_UNRESOLVED', status: 'blocked_until_future_spec_gap', sourceColumn: 'database_transaction' }),
  Object.freeze({ blockerCode: 'M07_DB_PAYLOAD_REDACTION_POLICY_UNRESOLVED', status: 'blocked_until_future_spec_gap', sourceColumn: 'payload_json|metadata_json' }),
  Object.freeze({ blockerCode: 'M07_DB_CONNECTION_AND_SECRET_POLICY_UNRESOLVED', status: 'blocked_until_future_spec_gap', sourceColumn: 'connection_configuration' }),
  Object.freeze({ blockerCode: 'M07_DB_MIGRATION_TEST_HARNESS_UNRESOLVED', status: 'blocked_until_future_spec_gap', sourceColumn: 'migration_harness' })
]);

export const m07SyntheticTaskStatePersistenceDecisionRecommendation = Object.freeze({
  recommendationId: 'M07_SYNTHETIC_DB_PERSISTENCE_DECISION_NEXT',
  currentDecision: 'do_not_implement_database_persistence_in_this_tranche',
  recommendedNextSpecGap:
    'Authorize a synthetic-only database persistence pilot only after tenant identity, auth/RBAC, audit, idempotency, migration rollback, and test harness decisions are resolved.',
  implementationAuthorized: false,
  databasePersistenceAuthorized: false,
  productBehaviorImplemented: false
});

function safeInputLabel(value, allowedValues, fallback) {
  return typeof value === 'string' && allowedValues.has(value) ? value : fallback;
}

const allowedColumnNames = new Set(sqlColumnInventory.map((column) => column.columnName));
const allowedBlockerCodes = new Set(m07SyntheticTaskStatePersistenceBlockerRegister.map((blocker) => blocker.blockerCode));

export function previewM07SyntheticTaskStatePersistenceInput(input = {}) {
  const sourceColumn = safeInputLabel(input.sourceColumn, allowedColumnNames, 'unknown_source_column');
  const blockerCode = safeInputLabel(input.blockerCode, allowedBlockerCodes, 'unknown_blocker_code');

  return Object.freeze({
    specGapRange: m07SyntheticTaskStatePersistenceReadinessPolicy.specGapRange,
    ok: sourceColumn !== 'unknown_source_column' || blockerCode !== 'unknown_blocker_code',
    sourceColumn,
    blockerCode,
    mappingStatus:
      sourceColumn === 'unknown_source_column'
        ? 'not_mapped_unknown_input_redacted'
        : m07SyntheticTaskStatePersistenceFieldMap.find((field) => field.columnName === sourceColumn)?.persistenceStatus,
    rawInputEchoed: false,
    databasePersistenceImplemented: false,
    productBehaviorImplemented: false
  });
}

export function buildM07SyntheticTaskStatePersistenceReadinessReport() {
  const predecessorReport = buildM07SyntheticTaskStateRuntimeReport();
  const unknownInputPreview = previewM07SyntheticTaskStatePersistenceInput({
    sourceColumn: 'patient Jane Doe MRN 123',
    blockerCode: 'secret-token'
  });
  const serializedReportPreview = JSON.stringify({
    policy: m07SyntheticTaskStatePersistenceReadinessPolicy,
    fieldMap: m07SyntheticTaskStatePersistenceFieldMap,
    repositoryContract: m07SyntheticTaskStatePersistenceRepositoryContract,
    blockerRegister: m07SyntheticTaskStatePersistenceBlockerRegister,
    recommendation: m07SyntheticTaskStatePersistenceDecisionRecommendation,
    unknownInputPreview
  });
  const forbiddenSubstrings = Object.freeze([
    'Jane Doe',
    'MRN 123',
    'DOB',
    'SSN',
    'diagnosis',
    'clinical text',
    'billing text',
    'claim id',
    'secret-token',
    'payload snippet'
  ]);

  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    }),
    policy: m07SyntheticTaskStatePersistenceReadinessPolicy,
    predecessorRuntime: Object.freeze({
      specGapRange: m07SyntheticTaskStateRuntimePolicy.specGapRange,
      recognizedTaskKeyCount: m07SyntheticTaskStateStore.recognizedTaskKeyCount,
      validationOk: predecessorReport.sourceHealth.generatedSpecGaps === 0 && predecessorReport.safety.productBehaviorImplemented === false,
      processLocalStoreImplemented: m07SyntheticTaskStateRuntimeSafety.processLocalSyntheticStoreImplemented,
      performsDatabaseAccess: m07SyntheticTaskStateRuntimeSafety.performsDatabaseAccess
    }),
    sourceSqlObject: sqlObjectName,
    sourceSqlColumnCount: m07SyntheticTaskStatePersistenceFieldMap.length,
    sourceSqlIndexCount: sqlIndexInventory.length,
    sqlIndexes: sqlIndexInventory,
    fieldMap: m07SyntheticTaskStatePersistenceFieldMap,
    repositoryContract: m07SyntheticTaskStatePersistenceRepositoryContract,
    blockerRegister: m07SyntheticTaskStatePersistenceBlockerRegister,
    unresolvedBlockerCount: m07SyntheticTaskStatePersistenceBlockerRegister.length,
    recommendation: m07SyntheticTaskStatePersistenceDecisionRecommendation,
    unknownInputPreview,
    forbiddenMatches: Object.freeze(
      forbiddenSubstrings.filter((substring) => serializedReportPreview.toLowerCase().includes(substring.toLowerCase()))
    ),
    safety: m07SyntheticTaskStatePersistenceReadinessSafety
  });
}

export function validateM07SyntheticTaskStatePersistenceReadiness() {
  const report = buildM07SyntheticTaskStatePersistenceReadinessReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M07 persistence readiness policy must be resolved');
  if (report.policy.specGapRange !== 'SPEC_GAP-1071..SPEC_GAP-1110') errors.push('M07 persistence readiness must cite SPEC_GAP-1071..SPEC_GAP-1110');
  if (report.sourceSqlObject !== sqlObjectName) errors.push('M07 persistence readiness must cite aura.m07_visit_prep_task');
  if (report.sourceSqlColumnCount !== 30) errors.push('M07 visit prep task source column count must remain 30');
  if (report.sourceSqlIndexCount !== 5) errors.push('M07 visit prep task source index count must remain 5');
  if (report.predecessorRuntime.recognizedTaskKeyCount !== 5) errors.push('predecessor runtime must still recognize five synthetic task keys');
  if (report.repositoryContract.currentlyCallableMethods.length !== 0) errors.push('repository contract must not expose callable methods');
  if (report.repositoryContract.performsDatabaseAccess !== false) errors.push('repository contract must not perform database access');
  if (report.unresolvedBlockerCount < 8) errors.push('database persistence blocker register must remain explicit');
  if (report.recommendation.implementationAuthorized !== false) errors.push('database persistence recommendation must not authorize implementation');
  if (report.unknownInputPreview.rawInputEchoed !== false) errors.push('unknown persistence inputs must not echo raw values');
  if (report.forbiddenMatches.length !== 0) errors.push(`M07 persistence readiness report echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(m07SyntheticTaskStatePersistenceReadinessSafety)) {
    if (key === 'syntheticDataOnly' || key === 'readinessMetadataOnly' || key === 'repositoryContractDefined') {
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
