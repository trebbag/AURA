import {
  buildM07SyntheticTaskStateDbSeedResetReport,
  m07SyntheticTaskStateDbSeedResetPolicy,
  m07SyntheticTaskStateDbSeedResetPolicySafety,
  validateM07SyntheticTaskStateDbSeedResetPolicy
} from './m07-synthetic-task-state-db-seed-reset-policy.mjs';

const sourceSqlObject = 'aura.m07_visit_prep_task';
const blockedMethodNames = Object.freeze(['connect', 'readRows', 'writeRow', 'upsertRow', 'resetRows', 'runMigration', 'executeSql']);

function deepFreeze(value) {
  if (!value || typeof value !== 'object' || Object.isFrozen(value)) return value;
  Object.freeze(value);
  for (const child of Object.values(value)) deepFreeze(child);
  return value;
}

function safeMethodName(value) {
  return typeof value === 'string' && blockedMethodNames.includes(value) ? value : 'unknown_method';
}

export const m07SyntheticTaskStateDatabaseAdapterSafety = Object.freeze({
  syntheticDataOnly: true,
  adapterSkeletonDefined: true,
  importOnlyAdapterContract: true,
  methodDescriptorsDefined: true,
  blockedResponseImplemented: true,
  liveDatabaseConnectionConfigured: false,
  databaseClientConfigured: false,
  externalDatabaseAccess: false,
  sqlMigrationAdded: false,
  sqlGenerated: false,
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

export const m07SyntheticTaskStateDatabaseAdapterPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1142',
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M07',
  adapterName: 'M07 synthetic task-state database adapter skeleton',
  sourceSqlObject,
  predecessorSeedResetSpecGapId: m07SyntheticTaskStateDbSeedResetPolicy.specGapId,
  implementation: 'import_only_blocked_adapter_contract',
  callableDatabaseMethods: Object.freeze([]),
  blockedMethodNames,
  futureMethodDescriptors: blockedMethodNames.map((methodName) =>
    Object.freeze({
      methodName,
      currentStatus: 'blocked_until_future_spec_gap',
      performsDatabaseAccess: false,
      performsDatabaseWrites: false,
      sqlStatementGenerated: false,
      auditRef: 'not_persisted'
    })
  ),
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1142-m07-database-adapter-skeleton.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task',
    'apps/api/src/m07-synthetic-task-state-db-seed-reset-policy.mjs'
  ]),
  safety: m07SyntheticTaskStateDatabaseAdapterSafety
});

export function previewM07SyntheticTaskStateDatabaseAdapterCall(input = {}) {
  const methodName = safeMethodName(input.methodName);
  return deepFreeze({
    specGapId: m07SyntheticTaskStateDatabaseAdapterPolicy.specGapId,
    ok: false,
    methodName,
    sourceSqlObject,
    status: 'blocked_until_future_spec_gap',
    reasonCode: 'M07_DB_ADAPTER_EXECUTION_NOT_AUTHORIZED',
    auditRef: 'not_persisted',
    rawInputEchoed: false,
    performsDatabaseAccess: false,
    performsDatabaseReads: false,
    performsDatabaseWrites: false,
    sqlStatementGenerated: false,
    productBehaviorImplemented: false
  });
}

export function buildM07SyntheticTaskStateDatabaseAdapterReport() {
  const seedResetValidation = validateM07SyntheticTaskStateDbSeedResetPolicy();
  const seedResetReport = buildM07SyntheticTaskStateDbSeedResetReport();
  const blockedPreview = previewM07SyntheticTaskStateDatabaseAdapterCall({ methodName: 'writeRow' });
  const unknownPreview = previewM07SyntheticTaskStateDatabaseAdapterCall({ methodName: 'patient Jane Doe MRN 123' });
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN 123', 'DOB', 'SSN', 'secret', 'token', 'clinical text', 'billing text']);
  const serialized = JSON.stringify({ blockedPreview, unknownPreview });

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: m07SyntheticTaskStateDatabaseAdapterPolicy,
    seedResetValidationOk: seedResetValidation.ok,
    seedResetRowCount: seedResetReport.rowCountAfterReset,
    sourceSqlObject,
    callableMethodCount: m07SyntheticTaskStateDatabaseAdapterPolicy.callableDatabaseMethods.length,
    blockedMethodCount: m07SyntheticTaskStateDatabaseAdapterPolicy.blockedMethodNames.length,
    blockedPreview,
    unknownPreview,
    forbiddenMatches: forbiddenSubstrings.filter((substring) => serialized.toLowerCase().includes(substring.toLowerCase())),
    predecessorSeedResetSafety: m07SyntheticTaskStateDbSeedResetPolicySafety,
    safety: m07SyntheticTaskStateDatabaseAdapterSafety
  });
}

export function validateM07SyntheticTaskStateDatabaseAdapter() {
  const report = buildM07SyntheticTaskStateDatabaseAdapterReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M07 DB adapter policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1142') errors.push('M07 DB adapter must cite SPEC_GAP-1142');
  if (report.seedResetValidationOk !== true) errors.push('seed/reset policy validation must pass');
  if (report.seedResetRowCount !== 5) errors.push('adapter must inherit five-row seed context');
  if (report.callableMethodCount !== 0) errors.push('adapter must expose zero callable database methods');
  if (report.blockedMethodCount !== blockedMethodNames.length) errors.push('adapter must list all blocked method descriptors');
  if (report.blockedPreview.ok !== false) errors.push('blocked adapter preview must not be executable');
  if (report.blockedPreview.performsDatabaseAccess !== false) errors.push('blocked adapter preview must not access DB');
  if (report.unknownPreview.methodName !== 'unknown_method') errors.push('unknown adapter methods must be redacted');
  if (report.unknownPreview.rawInputEchoed !== false) errors.push('unknown adapter methods must not echo raw input');
  if (report.forbiddenMatches.length !== 0) errors.push(`M07 DB adapter echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(m07SyntheticTaskStateDatabaseAdapterSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'adapterSkeletonDefined' ||
      key === 'importOnlyAdapterContract' ||
      key === 'methodDescriptorsDefined' ||
      key === 'blockedResponseImplemented'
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

