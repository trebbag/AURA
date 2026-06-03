import {
  m07SyntheticTaskStateDatabaseRepositoryPolicy,
  m07SyntheticTaskStateDatabaseRepositorySafety,
  resetM07SyntheticTaskStateDatabaseRepository,
  validateM07SyntheticTaskStateDatabaseRepository
} from './m07-synthetic-task-state-db-repository.mjs';

const sourceSqlObject = 'aura.m07_visit_prep_task';
const seedVersion = 'm07_synthetic_task_state_seed_v1';
const canonicalEnvelopeFields = Object.freeze(['requestId', 'tenantId', 'data', 'warnings', 'errors', 'auditRef', 'permissions']);

function deepFreeze(value) {
  if (!value || typeof value !== 'object' || Object.isFrozen(value)) return value;
  Object.freeze(value);
  for (const child of Object.values(value)) deepFreeze(child);
  return value;
}

export const m07SyntheticTaskStateDbSeedResetPolicySafety = Object.freeze({
  syntheticDataOnly: true,
  seedResetPolicyDefined: true,
  deterministicSeedPolicyDefined: true,
  deterministicResetPolicyDefined: true,
  tenantLabelPolicyDefined: true,
  idempotencyPolicyDefined: true,
  rollbackPolicyDefined: true,
  auditBoundaryDefined: true,
  liveDatabaseConnectionConfigured: false,
  databaseClientConfigured: false,
  externalDatabaseAccess: false,
  sqlMigrationAdded: false,
  sqlStatementExecuted: false,
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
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

export const m07SyntheticTaskStateDbSeedResetPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1141',
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M07',
  policyName: 'M07 synthetic task-state seed and reset policy',
  sourceSqlObject,
  predecessorRepositorySpecGapId: m07SyntheticTaskStateDatabaseRepositoryPolicy.specGapId,
  seedVersion,
  seedScope: 'five_source_backed_synthetic_task_rows',
  seedRowCount: 5,
  resetScope: 'process_local_synthetic_harness_only',
  resetBehavior: 'restore_seed_rows_clear_review_state_clear_idempotency_records',
  tenantPolicy: 'tenant_labels_only_no_real_tenant_ids',
  allowedTenantLabels: Object.freeze(['synthetic_tenant_reference_site', 'Reference Site 01', 'tenant-label-only']),
  idempotencyPolicy: 'explicit_idempotency_key_or_tenant_task_action_actor_client_version_label',
  rollbackPolicy: 'process_local_snapshot_restore_probe_only',
  auditRefPolicy: 'not_persisted',
  canonicalEnvelopeFields,
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1141-m07-synthetic-persistence-seed-reset-policy.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task',
    'apps/api/src/m07-synthetic-task-state-db-repository.mjs'
  ]),
  blockedBehaviors: Object.freeze([
    'live_database_connection',
    'external_database_access',
    'sql_migration',
    'sql_execution',
    'durable_persistence',
    'audit_persistence',
    'rbac_enforcement',
    'event_emission',
    'workflow_routing',
    'ehr_pm_writeback',
    'payer_call',
    'patient_message',
    'ai_execution',
    'clinical_behavior',
    'billing_behavior',
    'infection_control_behavior',
    'production_behavior'
  ]),
  safety: m07SyntheticTaskStateDbSeedResetPolicySafety
});

export function buildM07SyntheticTaskStateDbSeedResetReport() {
  const repositoryValidation = validateM07SyntheticTaskStateDatabaseRepository();
  const resetSnapshot = resetM07SyntheticTaskStateDatabaseRepository();

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: m07SyntheticTaskStateDbSeedResetPolicy,
    repositoryValidationOk: repositoryValidation.ok,
    sourceSqlObject,
    seedVersion: resetSnapshot.seedVersion,
    rowCountAfterReset: resetSnapshot.rows.length,
    reviewedRowCountAfterReset: resetSnapshot.rows.filter((row) => row.status === 'reviewed').length,
    idempotencyRecordCountAfterReset: resetSnapshot.idempotencyRecords.length,
    rowKeys: resetSnapshot.rows.map((row) => row.taskKey),
    auditRef: resetSnapshot.auditRef,
    predecessorRepositorySafety: m07SyntheticTaskStateDatabaseRepositorySafety,
    safety: m07SyntheticTaskStateDbSeedResetPolicySafety
  });
}

export function validateM07SyntheticTaskStateDbSeedResetPolicy() {
  const report = buildM07SyntheticTaskStateDbSeedResetReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M07 seed/reset policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1141') errors.push('M07 seed/reset policy must cite SPEC_GAP-1141');
  if (report.repositoryValidationOk !== true) errors.push('M07 synthetic database repository validation must pass');
  if (report.sourceSqlObject !== sourceSqlObject) errors.push('seed/reset policy must cite aura.m07_visit_prep_task');
  if (report.seedVersion !== seedVersion) errors.push('seed version must match the synthetic database harness seed');
  if (report.rowCountAfterReset !== 5) errors.push('reset must restore five synthetic rows');
  if (report.reviewedRowCountAfterReset !== 0) errors.push('reset must clear reviewed rows');
  if (report.idempotencyRecordCountAfterReset !== 0) errors.push('reset must clear idempotency records');
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  for (const field of canonicalEnvelopeFields) {
    if (!report.policy.canonicalEnvelopeFields.includes(field)) errors.push(`canonical envelope field missing ${field}`);
  }

  for (const [key, value] of Object.entries(m07SyntheticTaskStateDbSeedResetPolicySafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'seedResetPolicyDefined' ||
      key === 'deterministicSeedPolicyDefined' ||
      key === 'deterministicResetPolicyDefined' ||
      key === 'tenantLabelPolicyDefined' ||
      key === 'idempotencyPolicyDefined' ||
      key === 'rollbackPolicyDefined' ||
      key === 'auditBoundaryDefined'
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

