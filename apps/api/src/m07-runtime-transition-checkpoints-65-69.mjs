import {
  buildM07DevSyntheticTaskStateDatabaseHttpResponse,
  buildM07DevSyntheticTaskStateDatabaseListenerReport,
  m07DevSyntheticTaskStateDatabaseListenerPolicy,
  m07DevSyntheticTaskStateDatabaseListenerSafety,
  m07DevSyntheticTaskStateDatabaseRouteDescriptor,
  validateM07DevSyntheticTaskStateDatabaseListener
} from './m07-dev-synthetic-task-state-db-listener.mjs';
import {
  buildM07SyntheticTaskStateDatabaseAdapterReport,
  m07SyntheticTaskStateDatabaseAdapterPolicy,
  m07SyntheticTaskStateDatabaseAdapterSafety,
  previewM07SyntheticTaskStateDatabaseAdapterCall,
  validateM07SyntheticTaskStateDatabaseAdapter
} from './m07-synthetic-task-state-db-adapter.mjs';
import {
  buildM07SyntheticTaskStateDatabasePersistenceDecisionReport,
  m07SyntheticTaskStateDatabasePersistenceDecisionPolicy,
  m07SyntheticTaskStateDatabasePersistenceDecisionSafety,
  validateM07SyntheticTaskStateDatabasePersistenceDecision
} from './m07-synthetic-task-state-db-persistence-decision.mjs';
import {
  buildM07SyntheticTaskStateDatabaseRepositoryReport,
  m07SyntheticTaskStateDatabaseRepositorySafety,
  validateM07SyntheticTaskStateDatabaseRepository
} from './m07-synthetic-task-state-db-repository.mjs';
import {
  buildM07SyntheticTaskStateDbRowProjectionReport,
  validateM07SyntheticTaskStateDbRowProjection
} from './m07-synthetic-task-state-db-row-projection.mjs';
import {
  buildM07SyntheticTaskStateDbSeedResetReport,
  validateM07SyntheticTaskStateDbSeedResetPolicy
} from './m07-synthetic-task-state-db-seed-reset-policy.mjs';
import { buildM07SyntheticTaskStateRuntimeReport, validateM07SyntheticTaskStateRuntime } from './m07-synthetic-task-state-runtime.mjs';

const sourceSqlObject = 'aura.m07_visit_prep_task';
const routePath = '/__aura/dev/m07/synthetic-task-state-db';
const checkpointOrders = Object.freeze([65, 66, 67, 68, 69]);
const checkpointSpecGapIds = Object.freeze([
  'SPEC_GAP-1156',
  'SPEC_GAP-1157',
  'SPEC_GAP-1158',
  'SPEC_GAP-1159',
  'SPEC_GAP-1160'
]);

function deepFreeze(value) {
  if (!value || typeof value !== 'object' || Object.isFrozen(value)) return value;
  Object.freeze(value);
  for (const child of Object.values(value)) deepFreeze(child);
  return value;
}

function forbiddenMatchesFor(value) {
  const serialized = JSON.stringify(value);
  const forbiddenSubstrings = Object.freeze([
    'Jane Doe',
    'MRN 123',
    'DOB',
    'SSN',
    'phone',
    'email',
    'address',
    'secret-token',
    'payload snippet',
    'clinical free text',
    'billing free text',
    'live patient'
  ]);
  return Object.freeze(forbiddenSubstrings.filter((substring) => serialized.toLowerCase().includes(substring.toLowerCase())));
}

export const m07RuntimeTransitionCheckpoints65to69Safety = Object.freeze({
  syntheticDataOnly: true,
  checkpointPackImplemented: true,
  schemaDecisionImplemented: true,
  sqlMigrationDecisionImplemented: true,
  adapterIntegrationPreviewImplemented: true,
  devRoutePilotEvidenceImplemented: true,
  browserReviewPathEvidenceImplemented: true,
  processLocalSyntheticDatabaseHarnessUsed: true,
  liveDatabaseConnectionConfigured: false,
  externalDatabaseAccess: false,
  databaseClientConfigured: false,
  sqlMigrationAdded: false,
  sqlStatementGenerated: false,
  sqlStatementExecuted: false,
  durableDatabasePersistenceImplemented: false,
  productionRouteExposed: false,
  cloudRouteExposed: false,
  productionBrowserTransportConfigured: false,
  browserNetworkCallsConfigured: false,
  persistsAuditRecords: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  emitsEvents: false,
  consumesEvents: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  sendsPatientCommunications: false,
  callsPayerSystems: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const m07RuntimeTransitionCheckpoints65to69Policy = deepFreeze({
  specGapIds: checkpointSpecGapIds,
  status: 'resolved',
  selectedOption: 'option-1',
  moduleId: 'M07',
  implementation: 'm07_synthetic_task_db_backed_review_segment',
  checkpointOrders,
  checkpointRange: '65-69',
  sourceSqlObject,
  routePath,
  sourceArtifacts: [
    'AGENTS.md',
    'docs/roadmap/BUILD_QUEUE.md',
    'docs/roadmap/CURRENT_ACTIVE_BUILD.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task',
    'apps/api/src/m07-synthetic-task-state-db-repository.mjs',
    'apps/api/src/m07-dev-synthetic-task-state-db-listener.mjs',
    'apps/web/src/m07-dev-runtime-bridge.mjs'
  ],
  reviewBoundary:
    'process-local synthetic M07 task-state database harness and localhost-only dev route review path only; no live DB, SQL migration, production route, browser network transport, RBAC enforcement, audit persistence, events, workflow routing, or product behavior',
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  safety: m07RuntimeTransitionCheckpoints65to69Safety
});

export const m07SyntheticTaskDbSchemaDecision = deepFreeze({
  checkpoint: 65,
  specGapId: 'SPEC_GAP-1156',
  status: 'resolved',
  selectedOption: 'option-1',
  decision: 'use_existing_source_backed_schema_labels_only',
  sourceSqlObject,
  sourceColumnCountExpected: 30,
  sourceIndexCountExpected: 5,
  tenantMapping: 'synthetic_tenant_reference_site_label_only',
  siteMapping: 'Reference Site 01 label only',
  idempotencyPolicy: 'idempotencyKey_label_plus_task_action_actor_client_version_for_process_local_harness_only',
  auditPolicy: 'auditRef_not_persisted',
  rollbackPolicy: 'process_local_rollback_probe_only',
  implementationAuthorized: true,
  durablePersistenceAuthorized: false,
  liveDatabaseAccessAuthorized: false,
  productBehaviorImplemented: false
});

export const m07SyntheticTaskSqlMigrationDecision = deepFreeze({
  checkpoint: 66,
  specGapId: 'SPEC_GAP-1157',
  status: 'resolved',
  selectedOption: 'option-1',
  decision: 'do_not_add_sql_migration_in_this_tranche',
  sourceSqlObject,
  migrationFileAdded: false,
  migrationScaffoldAdded: false,
  sqlStatementGenerated: false,
  sqlStatementExecuted: false,
  futureMigrationPrerequisites: [
    'synthetic_environment_database_target',
    'tenant_site_seed_identity_policy',
    'rollback_and_cleanup_plan',
    'audit_boundary_decision',
    'migration_test_database_policy'
  ],
  implementationAuthorized: false,
  productBehaviorImplemented: false
});

export const m07SyntheticTaskDbAdapterIntegrationPreview = deepFreeze({
  checkpoint: 67,
  specGapId: 'SPEC_GAP-1158',
  status: 'resolved',
  selectedOption: 'option-1',
  previewKind: 'import_only_adapter_integration_preview_over_process_local_harness',
  sourceSqlObject,
  adapterSpecGapId: m07SyntheticTaskStateDatabaseAdapterPolicy.specGapId,
  callableDatabaseMethods: [],
  blockedDatabaseMethods: m07SyntheticTaskStateDatabaseAdapterPolicy.blockedMethodNames,
  previewDoesNotExecuteSql: true,
  previewDoesNotOpenConnection: true,
  productBehaviorImplemented: false
});

export const m07SyntheticTaskDbBackedDevRoutePilot = deepFreeze({
  checkpoint: 68,
  specGapId: 'SPEC_GAP-1159',
  status: 'resolved',
  selectedOption: 'option-1',
  pilotKind: 'explicit_start_localhost_only_process_local_synthetic_db_route',
  routePath,
  routeId: m07DevSyntheticTaskStateDatabaseRouteDescriptor.routeId,
  allowedMethods: m07DevSyntheticTaskStateDatabaseRouteDescriptor.methods,
  productionRoute: false,
  cloudRoute: false,
  startsServerOnImport: false,
  activeRouteCountOnImport: 0,
  liveDatabaseConnectionConfigured: false,
  auditRef: 'not_persisted',
  enforcesRbac: false,
  productBehaviorImplemented: false
});

export const m07SyntheticTaskBrowserDbBackedReviewPath = deepFreeze({
  checkpoint: 69,
  specGapId: 'SPEC_GAP-1160',
  status: 'resolved',
  selectedOption: 'option-1',
  reviewPathKind: 'browser_visible_dev_review_metadata_with_local_fallback_default',
  routePath,
  browserTransportConfigured: false,
  performsNetworkCalls: false,
  localFallbackRemainsDefault: true,
  productionClientTransportConfigured: false,
  auditRef: 'not_persisted',
  enforcesRbac: false,
  productBehaviorImplemented: false
});

export function buildM07RuntimeTransitionCheckpoints65to69Report() {
  const runtimeReport = buildM07SyntheticTaskStateRuntimeReport();
  const persistenceDecisionReport = buildM07SyntheticTaskStateDatabasePersistenceDecisionReport();
  const rowProjectionReport = buildM07SyntheticTaskStateDbRowProjectionReport();
  const repositoryReport = buildM07SyntheticTaskStateDatabaseRepositoryReport();
  const seedResetReport = buildM07SyntheticTaskStateDbSeedResetReport();
  const adapterReport = buildM07SyntheticTaskStateDatabaseAdapterReport();
  const devRouteReport = buildM07DevSyntheticTaskStateDatabaseListenerReport();
  const blockedAdapterPreview = previewM07SyntheticTaskStateDatabaseAdapterCall({ methodName: 'writeRow' });
  const routePilotReadResponse = buildM07DevSyntheticTaskStateDatabaseHttpResponse({
    method: 'GET',
    path: routePath,
    hasQuery: false,
    hasBody: false
  });
  const routePilotMarkResponse = buildM07DevSyntheticTaskStateDatabaseHttpResponse({
    method: 'POST',
    path: routePath,
    hasQuery: false,
    hasBody: true,
    body: {
      action: 'mark_reviewed',
      taskKey: 'synthetic-task-b',
      requestId: 'checkpoint-69-mark-preview',
      tenantLabel: 'synthetic_tenant_reference_site',
      actorRoleLabel: 'MA Pod 1',
      idempotencyKey: 'checkpoint-69-mark-preview',
      clientStateVersion: 'synthetic-ui-v1'
    }
  });
  const browserRequestPreview = deepFreeze({
    routePath,
    methodLabel: 'POST',
    action: 'mark_reviewed',
    taskKey: 'synthetic-task-b',
    previewOnly: true,
    browserTransportConfigured: false,
    performsNetworkCalls: false,
    localFallbackRemainsDefault: true,
    rawInputEchoed: false,
    productBehaviorImplemented: false
  });
  const outputPreview = {
    policy: m07RuntimeTransitionCheckpoints65to69Policy,
    schemaDecision: m07SyntheticTaskDbSchemaDecision,
    migrationDecision: m07SyntheticTaskSqlMigrationDecision,
    adapterPreview: m07SyntheticTaskDbAdapterIntegrationPreview,
    routePilot: m07SyntheticTaskDbBackedDevRoutePilot,
    browserReviewPath: m07SyntheticTaskBrowserDbBackedReviewPath,
    routePilotReadResponse,
    routePilotMarkResponse,
    browserRequestPreview
  };

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: m07RuntimeTransitionCheckpoints65to69Policy,
    checkpoints: [
      m07SyntheticTaskDbSchemaDecision,
      m07SyntheticTaskSqlMigrationDecision,
      m07SyntheticTaskDbAdapterIntegrationPreview,
      m07SyntheticTaskDbBackedDevRoutePilot,
      m07SyntheticTaskBrowserDbBackedReviewPath
    ],
    checkpointCount: checkpointOrders.length,
    sourceSqlObject,
    recognizedTaskKeyCount: runtimeReport.recognizedTaskKeyCount,
    schemaEvidence: {
      sourceColumnCount: rowProjectionReport.fieldMapColumnCount,
      sourceIndexCount: persistenceDecisionReport.predecessorReadiness.sourceSqlIndexCount,
      candidateRowCount: rowProjectionReport.candidateRowCount,
      schemaDecision: m07SyntheticTaskDbSchemaDecision
    },
    migrationEvidence: {
      migrationDecision: m07SyntheticTaskSqlMigrationDecision,
      migrationFileAdded: false,
      sqlStatementGenerated: false,
      sqlStatementExecuted: false
    },
    adapterIntegrationEvidence: {
      preview: m07SyntheticTaskDbAdapterIntegrationPreview,
      adapterValidationOk: validateM07SyntheticTaskStateDatabaseAdapter().ok,
      blockedPreview: blockedAdapterPreview,
      callableMethodCount: adapterReport.callableMethodCount,
      blockedMethodCount: adapterReport.blockedMethodCount,
      safety: m07SyntheticTaskStateDatabaseAdapterSafety
    },
    processLocalRepositoryEvidence: {
      repositoryValidationOk: validateM07SyntheticTaskStateDatabaseRepository().ok,
      rowCount: repositoryReport.rowCount,
      reviewedRowCountAfterMark: repositoryReport.reviewedRowCountAfterMark,
      idempotencyRecordCountAfterRepeat: repositoryReport.idempotencyRecordCountAfterRepeat,
      resetReviewedRowCount: repositoryReport.resetReviewedRowCount,
      rollbackProbeOk: repositoryReport.rollbackProbe.ok,
      seedVersion: seedResetReport.seedVersion,
      safety: m07SyntheticTaskStateDatabaseRepositorySafety
    },
    devRoutePilotEvidence: {
      pilot: m07SyntheticTaskDbBackedDevRoutePilot,
      listenerValidationOk: validateM07DevSyntheticTaskStateDatabaseListener().ok,
      routeCount: devRouteReport.routeCount,
      readStatusCode: routePilotReadResponse.statusCode,
      markStatusCode: routePilotMarkResponse.statusCode,
      auditRef: routePilotMarkResponse.envelope.auditRef,
      enforcesRbac: routePilotMarkResponse.envelope.permissions.enforcesRbac,
      startsServerOnImport: devRouteReport.startsServerOnImport,
      activeRouteCountOnImport: devRouteReport.activeRouteCountOnImport,
      productionExposedRouteCount: devRouteReport.productionExposedRouteCount,
      liveDatabaseConnectionConfigured: devRouteReport.safety.liveDatabaseConnectionConfigured,
      safety: m07DevSyntheticTaskStateDatabaseListenerSafety
    },
    browserReviewPathEvidence: {
      browserReviewPath: m07SyntheticTaskBrowserDbBackedReviewPath,
      requestPreview: browserRequestPreview,
      routePath,
      localFallbackLabel: 'Local fallback active',
      transportLabel: 'No browser network call configured',
      browserTransportConfigured: false,
      performsNetworkCalls: false,
      productionClientTransportConfigured: false
    },
    predecessorValidations: {
      runtimeOk: validateM07SyntheticTaskStateRuntime().ok,
      rowProjectionOk: validateM07SyntheticTaskStateDbRowProjection().ok,
      persistenceDecisionOk: validateM07SyntheticTaskStateDatabasePersistenceDecision().ok,
      seedResetOk: validateM07SyntheticTaskStateDbSeedResetPolicy().ok,
      adapterOk: validateM07SyntheticTaskStateDatabaseAdapter().ok,
      devRouteOk: validateM07DevSyntheticTaskStateDatabaseListener().ok
    },
    nextStopCondition:
      'stop_for_review_after_checkpoint_69_before_m04_workflow_db_schema_decision_or_any_live_database_runtime_expansion',
    forbiddenMatches: forbiddenMatchesFor(outputPreview),
    auditRef: 'not_persisted',
    permissions: {
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    },
    safety: m07RuntimeTransitionCheckpoints65to69Safety
  });
}

export function validateM07RuntimeTransitionCheckpoints65to69() {
  const report = buildM07RuntimeTransitionCheckpoints65to69Report();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('checkpoint 65-69 policy must be resolved');
  for (const specGapId of checkpointSpecGapIds) {
    if (!report.policy.specGapIds.includes(specGapId)) errors.push(`checkpoint 65-69 policy missing ${specGapId}`);
  }
  if (report.checkpointCount !== 5) errors.push('checkpoint 65-69 pack must contain exactly five checkpoints');
  if (report.checkpoints.map((checkpoint) => checkpoint.checkpoint).join('|') !== '65|66|67|68|69') {
    errors.push('checkpoint 65-69 pack must preserve checkpoint order');
  }
  if (report.sourceSqlObject !== sourceSqlObject) errors.push('checkpoint 65-69 pack must cite aura.m07_visit_prep_task');
  if (report.recognizedTaskKeyCount !== 5) errors.push('checkpoint 65-69 pack must preserve five M07 synthetic task keys');
  if (report.schemaEvidence.sourceColumnCount !== 30) errors.push('schema decision must preserve 30 source columns');
  if (report.schemaEvidence.sourceIndexCount !== 5) errors.push('schema decision must preserve five source indexes');
  if (report.migrationEvidence.migrationFileAdded !== false) errors.push('checkpoint 66 must not add a migration file');
  if (report.migrationEvidence.sqlStatementGenerated !== false) errors.push('checkpoint 66 must not generate SQL');
  if (report.migrationEvidence.sqlStatementExecuted !== false) errors.push('checkpoint 66 must not execute SQL');
  if (report.adapterIntegrationEvidence.adapterValidationOk !== true) errors.push('adapter validation must pass');
  if (report.adapterIntegrationEvidence.blockedPreview.ok !== false) errors.push('adapter preview must remain blocked');
  if (report.adapterIntegrationEvidence.blockedPreview.performsDatabaseAccess !== false) errors.push('adapter preview must not access DB');
  if (report.processLocalRepositoryEvidence.repositoryValidationOk !== true) errors.push('repository validation must pass');
  if (report.processLocalRepositoryEvidence.rowCount !== 5) errors.push('process-local repository must preserve five rows');
  if (report.processLocalRepositoryEvidence.rollbackProbeOk !== true) errors.push('rollback probe must pass');
  if (report.devRoutePilotEvidence.listenerValidationOk !== true) errors.push('dev route validation must pass');
  if (report.devRoutePilotEvidence.routeCount !== 1) errors.push('dev route pilot must expose one dev-only route when explicitly started');
  if (report.devRoutePilotEvidence.readStatusCode !== 200) errors.push('dev route pilot read response must be OK');
  if (report.devRoutePilotEvidence.markStatusCode !== 200) errors.push('dev route pilot mark response must be OK');
  if (report.devRoutePilotEvidence.auditRef !== 'not_persisted') errors.push('dev route pilot auditRef must remain not_persisted');
  if (report.devRoutePilotEvidence.enforcesRbac !== false) errors.push('dev route pilot must not enforce RBAC');
  if (report.devRoutePilotEvidence.startsServerOnImport !== false) errors.push('dev route pilot must not start on import');
  if (report.devRoutePilotEvidence.productionExposedRouteCount !== 0) errors.push('dev route pilot must not expose production routes');
  if (report.browserReviewPathEvidence.browserTransportConfigured !== false) errors.push('browser review path must not configure transport');
  if (report.browserReviewPathEvidence.performsNetworkCalls !== false) errors.push('browser review path must not perform network calls');
  if (report.browserReviewPathEvidence.requestPreview.previewOnly !== true) errors.push('browser request preview must remain preview-only');
  if (Object.values(report.predecessorValidations).some((ok) => ok !== true)) {
    errors.push('all M07 predecessor validations must pass before checkpoint 69 review');
  }
  if (report.forbiddenMatches.length !== 0) errors.push(`checkpoint 65-69 pack echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);
  if (report.auditRef !== 'not_persisted') errors.push('checkpoint 65-69 auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('checkpoint 65-69 permissions must remain scaffolding only');

  for (const [key, value] of Object.entries(m07RuntimeTransitionCheckpoints65to69Safety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'checkpointPackImplemented' ||
      key === 'schemaDecisionImplemented' ||
      key === 'sqlMigrationDecisionImplemented' ||
      key === 'adapterIntegrationPreviewImplemented' ||
      key === 'devRoutePilotEvidenceImplemented' ||
      key === 'browserReviewPathEvidenceImplemented' ||
      key === 'processLocalSyntheticDatabaseHarnessUsed'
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
