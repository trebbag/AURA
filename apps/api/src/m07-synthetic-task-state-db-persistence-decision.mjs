import {
  buildM07SyntheticTaskStateDbRowProjectionReport,
  m07SyntheticTaskStateDbRowProjectionPolicy,
  m07SyntheticTaskStateDbRowProjectionSafety,
  validateM07SyntheticTaskStateDbRowProjection
} from './m07-synthetic-task-state-db-row-projection.mjs';
import {
  buildM07SyntheticTaskStatePersistenceReadinessReport,
  m07SyntheticTaskStatePersistenceDecisionRecommendation,
  m07SyntheticTaskStatePersistenceReadinessPolicy,
  m07SyntheticTaskStatePersistenceReadinessSafety,
  validateM07SyntheticTaskStatePersistenceReadiness
} from './m07-synthetic-task-state-persistence-readiness.mjs';
import { m07SyntheticTaskStateRuntimePolicy, m07SyntheticTaskStateStore } from './m07-synthetic-task-state-runtime.mjs';

const sourceSqlObject = 'aura.m07_visit_prep_task';
const decisionCategories = Object.freeze([
  'schema_usage',
  'tenant_labels',
  'idempotency',
  'reset_seed_policy',
  'audit_boundaries',
  'rollback_policy'
]);

export const m07SyntheticTaskStateDatabasePersistenceDecisionSafety = Object.freeze({
  syntheticDataOnly: true,
  decisionPacketImplemented: true,
  databasePersistenceImplemented: false,
  repositoryAdapterConfigured: false,
  databaseClientConfigured: false,
  sqlMigrationAdded: false,
  performsDatabaseAccess: false,
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
  performsSqlGeneration: false,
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

export const m07SyntheticTaskStateDatabasePersistenceDecisionPolicy = Object.freeze({
  specGapId: 'SPEC_GAP-1133',
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M07',
  selectedTarget: 'm07_synthetic_task_state',
  selectedSourceSqlObject: sourceSqlObject,
  implementation: 'database_backed_synthetic_persistence_decision_packet_only',
  predecessorRuntimeSpecGapRange: m07SyntheticTaskStateRuntimePolicy.specGapRange,
  predecessorReadinessSpecGapRange: m07SyntheticTaskStatePersistenceReadinessPolicy.specGapRange,
  predecessorProjectionSpecGapRange: m07SyntheticTaskStateDbRowProjectionPolicy.specGapRange,
  decisionCategories,
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/spec-gaps/SPEC_GAP-1133-m07-database-backed-synthetic-task-state-persistence-decision.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task',
    'apps/api/src/m07-synthetic-task-state-runtime.mjs',
    'apps/api/src/m07-synthetic-task-state-persistence-readiness.mjs',
    'apps/api/src/m07-synthetic-task-state-db-row-projection.mjs'
  ]),
  decisionSummary:
    'Select M07 synthetic task state as the first database-backed persistence candidate, but keep this tranche decision-only with no database access.',
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  databasePersistencePilotAuthorized: false,
  implementationAuthorized: false,
  safety: m07SyntheticTaskStateDatabasePersistenceDecisionSafety
});

export const m07SyntheticTaskStateDatabasePersistenceDecisionMatrix = Object.freeze([
  Object.freeze({
    category: 'schema_usage',
    currentDecision: 'use_existing_source_object_only_for_future_candidate',
    sourceReference: sourceSqlObject,
    futureImplementationRequirement:
      'Use the source-backed aura.m07_visit_prep_task table without adding a new table unless a later migration SPEC_GAP authorizes it.',
    currentStatus: 'decision_ready_future_implementation_blocked',
    blocksCurrentDurableWrite: true
  }),
  Object.freeze({
    category: 'tenant_labels',
    currentDecision: 'labels_only_until_tenant_identity_mapping_is_authorized',
    sourceReference: 'tenant_id',
    futureImplementationRequirement:
      'Resolve tenant_id and site_id mapping through synthetic seed identities before any database write.',
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  }),
  Object.freeze({
    category: 'idempotency',
    currentDecision: 'future_key_requires_task_action_actor_client_version_policy',
    sourceReference: 'row_version',
    futureImplementationRequirement:
      'Define deterministic idempotency and concurrency behavior for repeated mark-reviewed requests before persistence.',
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  }),
  Object.freeze({
    category: 'reset_seed_policy',
    currentDecision: 'future_seed_reset_must_be_synthetic_and_environment_scoped',
    sourceReference: 'created_at|updated_at',
    futureImplementationRequirement:
      'Define synthetic seed/reset ownership, environment scope, and rollback behavior before a test database harness is allowed.',
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  }),
  Object.freeze({
    category: 'audit_boundaries',
    currentDecision: 'auditRef_remains_not_persisted',
    sourceReference: 'auditRef',
    futureImplementationRequirement:
      'Decide whether synthetic persistence can write audit/access-log records or must remain auditRef not_persisted.',
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  }),
  Object.freeze({
    category: 'rollback_policy',
    currentDecision: 'future_transaction_rollback_and_migration_revert_policy_required',
    sourceReference: 'database_transaction|migration_rollback',
    futureImplementationRequirement:
      'Define transaction boundaries, rollback tests, cleanup policy, and migration revert expectations before DB implementation.',
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  })
]);

export const m07SyntheticTaskStateDatabasePersistenceAcceptanceCriteria = Object.freeze([
  Object.freeze({ criterionId: 'M07_DB_DECISION_TARGET', expectedValue: 'm07_synthetic_task_state', actualValue: 'm07_synthetic_task_state' }),
  Object.freeze({ criterionId: 'M07_DB_DECISION_SOURCE_OBJECT', expectedValue: sourceSqlObject, actualValue: sourceSqlObject }),
  Object.freeze({ criterionId: 'M07_DB_DECISION_SCHEMA_POLICY', expectedValue: 'source_object_only', actualValue: 'source_object_only' }),
  Object.freeze({ criterionId: 'M07_DB_DECISION_TENANT_POLICY', expectedValue: 'blocked_until_future_spec_gap', actualValue: 'blocked_until_future_spec_gap' }),
  Object.freeze({ criterionId: 'M07_DB_DECISION_IDEMPOTENCY_POLICY', expectedValue: 'blocked_until_future_spec_gap', actualValue: 'blocked_until_future_spec_gap' }),
  Object.freeze({ criterionId: 'M07_DB_DECISION_RESET_SEED_POLICY', expectedValue: 'blocked_until_future_spec_gap', actualValue: 'blocked_until_future_spec_gap' }),
  Object.freeze({ criterionId: 'M07_DB_DECISION_AUDIT_POLICY', expectedValue: 'not_persisted', actualValue: 'not_persisted' }),
  Object.freeze({ criterionId: 'M07_DB_DECISION_ROLLBACK_POLICY', expectedValue: 'blocked_until_future_spec_gap', actualValue: 'blocked_until_future_spec_gap' }),
  Object.freeze({ criterionId: 'M07_DB_DECISION_DATABASE_ACCESS', expectedValue: false, actualValue: false }),
  Object.freeze({ criterionId: 'M07_DB_DECISION_PRODUCT_BEHAVIOR', expectedValue: false, actualValue: false })
]);

export function buildM07SyntheticTaskStateDatabasePersistenceDecisionReport() {
  const readinessValidation = validateM07SyntheticTaskStatePersistenceReadiness();
  const rowProjectionValidation = validateM07SyntheticTaskStateDbRowProjection();
  const readinessReport = buildM07SyntheticTaskStatePersistenceReadinessReport();
  const rowProjectionReport = buildM07SyntheticTaskStateDbRowProjectionReport();
  const serializedReportPreview = JSON.stringify({
    policy: m07SyntheticTaskStateDatabasePersistenceDecisionPolicy,
    decisionMatrix: m07SyntheticTaskStateDatabasePersistenceDecisionMatrix,
    acceptanceCriteria: m07SyntheticTaskStateDatabasePersistenceAcceptanceCriteria,
    readinessSummary: {
      sourceSqlObject: readinessReport.sourceSqlObject,
      sourceSqlColumnCount: readinessReport.sourceSqlColumnCount,
      unresolvedBlockerCount: readinessReport.unresolvedBlockerCount
    },
    rowProjectionSummary: {
      sourceSqlObject: rowProjectionReport.sourceSqlObject,
      candidateRowCount: rowProjectionReport.candidateRowCount,
      durableWriteAuthorized: false
    }
  });
  const forbiddenSubstrings = Object.freeze([
    'Jane Doe',
    'MRN 123',
    'DOB',
    'SSN',
    'address',
    'phone',
    'email',
    'secret-token',
    'payload snippet',
    'clinical free text',
    'billing free text'
  ]);

  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    }),
    policy: m07SyntheticTaskStateDatabasePersistenceDecisionPolicy,
    selectedTarget: m07SyntheticTaskStateDatabasePersistenceDecisionPolicy.selectedTarget,
    selectedSourceSqlObject: sourceSqlObject,
    recognizedTaskKeyCount: m07SyntheticTaskStateStore.recognizedTaskKeyCount,
    decisionMatrix: m07SyntheticTaskStateDatabasePersistenceDecisionMatrix,
    acceptanceCriteria: m07SyntheticTaskStateDatabasePersistenceAcceptanceCriteria,
    predecessorReadiness: Object.freeze({
      validationOk: readinessValidation.ok,
      sourceSqlObject: readinessReport.sourceSqlObject,
      sourceSqlColumnCount: readinessReport.sourceSqlColumnCount,
      sourceSqlIndexCount: readinessReport.sourceSqlIndexCount,
      unresolvedBlockerCount: readinessReport.unresolvedBlockerCount,
      implementationAuthorized: m07SyntheticTaskStatePersistenceDecisionRecommendation.implementationAuthorized,
      safety: m07SyntheticTaskStatePersistenceReadinessSafety
    }),
    predecessorRowProjection: Object.freeze({
      validationOk: rowProjectionValidation.ok,
      sourceSqlObject: rowProjectionReport.sourceSqlObject,
      candidateRowCount: rowProjectionReport.candidateRowCount,
      durableWriteAuthorized: false,
      sqlStatementGenerated: false,
      safety: m07SyntheticTaskStateDbRowProjectionSafety
    }),
    nextRequiredDecisions: Object.freeze([
      'synthetic_tenant_and_site_seed_mapping',
      'idempotency_and_concurrency_policy',
      'reset_seed_and_cleanup_policy',
      'audit_access_log_boundary',
      'transaction_rollback_and_migration_policy',
      'test_database_harness_policy'
    ]),
    forbiddenMatches: Object.freeze(
      forbiddenSubstrings.filter((substring) => serializedReportPreview.toLowerCase().includes(substring.toLowerCase()))
    ),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    safety: m07SyntheticTaskStateDatabasePersistenceDecisionSafety
  });
}

export function validateM07SyntheticTaskStateDatabasePersistenceDecision() {
  const report = buildM07SyntheticTaskStateDatabasePersistenceDecisionReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M07 DB persistence decision policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1133') errors.push('M07 DB persistence decision must cite SPEC_GAP-1133');
  if (report.selectedTarget !== 'm07_synthetic_task_state') errors.push('M07 must be the selected first synthetic DB persistence target');
  if (report.selectedSourceSqlObject !== sourceSqlObject) errors.push('M07 DB persistence decision must cite aura.m07_visit_prep_task');
  if (report.recognizedTaskKeyCount !== 5) errors.push('M07 DB persistence decision must preserve five synthetic task keys');
  if (report.decisionMatrix.length !== decisionCategories.length) errors.push('M07 DB persistence decision matrix must cover all required categories');
  for (const category of decisionCategories) {
    if (!report.decisionMatrix.some((decision) => decision.category === category)) {
      errors.push(`M07 DB persistence decision matrix missing ${category}`);
    }
  }
  if (report.predecessorReadiness.validationOk !== true) errors.push('M07 persistence readiness validation must pass');
  if (report.predecessorRowProjection.validationOk !== true) errors.push('M07 row projection validation must pass');
  if (report.predecessorReadiness.implementationAuthorized !== false) errors.push('M07 DB implementation must remain unauthorized');
  if (report.policy.databasePersistencePilotAuthorized !== false) errors.push('M07 DB pilot must remain unauthorized in this tranche');
  if (report.policy.implementationAuthorized !== false) errors.push('M07 DB implementation must remain blocked');
  if (report.acceptanceCriteria.some((criterion) => criterion.actualValue !== criterion.expectedValue)) {
    errors.push('M07 DB persistence acceptance criteria must match expected values');
  }
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible role scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`M07 DB persistence decision echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(m07SyntheticTaskStateDatabasePersistenceDecisionSafety)) {
    if (key === 'syntheticDataOnly' || key === 'decisionPacketImplemented') {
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
