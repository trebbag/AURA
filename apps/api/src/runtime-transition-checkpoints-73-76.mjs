import {
  buildSyntheticEventEnvelopeDbSchemaDecisionReport,
  buildSyntheticEventEnvelopeSqlMigrationDecisionReport,
  validateSyntheticEventEnvelopeDbSchemaDecision,
  validateSyntheticEventEnvelopeSqlMigrationDecision
} from '../../../packages/events/src/index.mjs';
import {
  buildM04DevSyntheticWorkflowDatabaseListenerReport,
  m04DevSyntheticWorkflowDatabaseListenerPolicy,
  m04DevSyntheticWorkflowDatabaseListenerSafety,
  validateM04DevSyntheticWorkflowDatabaseListener
} from './m04-dev-synthetic-workflow-db-listener.mjs';
import {
  buildDevSyntheticEventDatabaseListenerReport,
  devSyntheticEventDatabaseListenerPolicy,
  devSyntheticEventDatabaseListenerSafety,
  validateDevSyntheticEventDatabaseListener
} from './dev-synthetic-event-db-listener.mjs';

export const runtimeTransitionCheckpoints73to76Safety = Object.freeze({
  syntheticDataOnly: true,
  checkpointPackageImplemented: true,
  m04WorkflowDbDevRouteReviewImplemented: true,
  eventEnvelopeDbSchemaDecisionImplemented: true,
  eventEnvelopeSqlMigrationDecisionImplemented: true,
  eventEnvelopeDbDevRouteReviewImplemented: true,
  startsServerOnImport: false,
  activeRoutesOnImport: false,
  productionExposureAuthorized: false,
  cloudExposureAuthorized: false,
  liveDatabaseConnectionConfigured: false,
  externalDatabaseAccess: false,
  databaseClientConfigured: false,
  performsDatabaseAccess: false,
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
  sqlMigrationAdded: false,
  sqlStatementGenerated: false,
  sqlStatementExecuted: false,
  startsEventBus: false,
  registersProducers: false,
  registersConsumers: false,
  emitsEvents: false,
  publishesEvents: false,
  consumesEvents: false,
  subscribesToEvents: false,
  persistsDurableEventEnvelopes: false,
  createsDeadLetters: false,
  replaysEvents: false,
  advancesWorkflowFromEvents: false,
  startsWorker: false,
  registersQueueRunner: false,
  registersScheduler: false,
  performsWorkflowRouting: false,
  persistsAuditRecords: false,
  enforcesRbac: false,
  callsExternalSystems: false,
  sendsPatientCommunications: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const runtimeTransitionCheckpoints73to76Policy = Object.freeze({
  specGapRange: Object.freeze(['SPEC_GAP-1164', 'SPEC_GAP-1165', 'SPEC_GAP-1166', 'SPEC_GAP-1167']),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'runtime_transition_checkpoints_73_to_76_review_package',
  activeLane: 'Dev-Only Synthetic API / Event Runtime Decision',
  checkpoints: Object.freeze([
    Object.freeze({
      order: 73,
      checkpoint: 'M04 dev route workflow DB-backed pilot',
      specGapId: 'SPEC_GAP-1164',
      implementation: 'explicit_start_localhost_only_dev_route_over_process_local_m04_workflow_db_harness',
      runtimeBoundary: 'no_workers_no_workflow_routing_no_live_database'
    }),
    Object.freeze({
      order: 74,
      checkpoint: 'Event envelope DB schema decision',
      specGapId: 'SPEC_GAP-1165',
      implementation: 'schema_source_object_decision_packet_only',
      runtimeBoundary: 'no_durable_event_storage_no_event_bus'
    }),
    Object.freeze({
      order: 75,
      checkpoint: 'Event envelope SQL migration decision',
      specGapId: 'SPEC_GAP-1166',
      implementation: 'no_sql_migration_or_scaffold_decision_packet',
      runtimeBoundary: 'no_sql_generation_no_sql_execution'
    }),
    Object.freeze({
      order: 76,
      checkpoint: 'Event dev route DB-backed synthetic pilot',
      specGapId: 'SPEC_GAP-1167',
      implementation: 'explicit_start_localhost_only_dev_route_over_process_local_event_envelope_db_harness',
      runtimeBoundary: 'no_producers_no_consumers_no_durable_event_storage'
    })
  ]),
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/roadmap/BUILD_QUEUE.md',
    'docs/spec-gaps/SPEC_GAP-1164-m04-dev-route-workflow-db-backed-pilot.md',
    'docs/spec-gaps/SPEC_GAP-1165-event-envelope-db-schema-decision.md',
    'docs/spec-gaps/SPEC_GAP-1166-event-envelope-sql-migration-decision.md',
    'docs/spec-gaps/SPEC_GAP-1167-event-dev-route-db-backed-synthetic-pilot.md',
    'apps/api/src/m04-dev-synthetic-workflow-db-listener.mjs',
    'apps/api/src/dev-synthetic-event-db-listener.mjs',
    'packages/workflows/src/index.mjs',
    'packages/events/src/index.mjs'
  ]),
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  productionExposureAuthorized: false,
  implementationAuthorizedBySpecGap: true,
  safety: runtimeTransitionCheckpoints73to76Safety
});

export const m04WorkflowDbBackedDevRoutePilot = Object.freeze({
  specGapId: 'SPEC_GAP-1164',
  policy: m04DevSyntheticWorkflowDatabaseListenerPolicy,
  safety: m04DevSyntheticWorkflowDatabaseListenerSafety,
  productionExposureAuthorized: false,
  liveDatabaseAuthorized: false,
  workerAuthorized: false,
  workflowRoutingAuthorized: false
});

export const eventEnvelopeDbSchemaDecision = Object.freeze({
  specGapId: 'SPEC_GAP-1165',
  selectedSourceSqlObjects: Object.freeze(['aura.event_store', 'aura.m26_event_envelope']),
  deferredSourceSqlObjects: Object.freeze(['aura.m25_dead_letter_event', 'aura.m34_event_replay_job']),
  durablePersistenceAuthorized: false,
  eventBusAuthorized: false,
  productionBehaviorImplemented: false
});

export const eventEnvelopeSqlMigrationDecision = Object.freeze({
  specGapId: 'SPEC_GAP-1166',
  sqlMigrationAuthorized: false,
  sqlMigrationAdded: false,
  sqlMigrationScaffoldAdded: false,
  sqlStatementGenerated: false,
  sqlStatementExecuted: false,
  productionBehaviorImplemented: false
});

export const eventEnvelopeDbBackedDevRoutePilot = Object.freeze({
  specGapId: 'SPEC_GAP-1167',
  policy: devSyntheticEventDatabaseListenerPolicy,
  safety: devSyntheticEventDatabaseListenerSafety,
  productionExposureAuthorized: false,
  eventBusAuthorized: false,
  durableEventStorageAuthorized: false
});

export function buildRuntimeTransitionCheckpoints73to76Report() {
  const m04DevRouteValidation = validateM04DevSyntheticWorkflowDatabaseListener();
  const eventSchemaValidation = validateSyntheticEventEnvelopeDbSchemaDecision();
  const eventSqlMigrationValidation = validateSyntheticEventEnvelopeSqlMigrationDecision();
  const eventDevRouteValidation = validateDevSyntheticEventDatabaseListener();
  const m04DevRouteReport = buildM04DevSyntheticWorkflowDatabaseListenerReport();
  const eventSchemaReport = buildSyntheticEventEnvelopeDbSchemaDecisionReport();
  const eventSqlMigrationReport = buildSyntheticEventEnvelopeSqlMigrationDecisionReport();
  const eventDevRouteReport = buildDevSyntheticEventDatabaseListenerReport();
  const serialized = JSON.stringify({
    m04DevRouteNegativeEnvelopes: {
      unknownTask: m04DevRouteReport.unknownTaskResponse.envelope,
      unsupportedAction: m04DevRouteReport.unsupportedActionResponse.envelope,
      unsupportedField: m04DevRouteReport.unsupportedFieldResponse.envelope,
      unknownRoute: m04DevRouteReport.unknownRouteResponse.envelope
    },
    eventDevRouteNegativeEnvelopes: {
      legacyAlias: eventDevRouteReport.legacyAliasResponse.envelope,
      unknownEvent: eventDevRouteReport.unknownEventResponse.envelope,
      unsupportedAction: eventDevRouteReport.unsupportedActionResponse.envelope,
      unsupportedField: eventDevRouteReport.unsupportedFieldResponse.envelope,
      unknownRoute: eventDevRouteReport.unknownRouteResponse.envelope
    },
    eventSchemaReport,
    eventSqlMigrationReport
  });
  const forbiddenSubstrings = Object.freeze([
    'Jane Doe',
    'MRN 123',
    'DOB',
    'SSN',
    'patientName',
    'room.occupied',
    'route_real_workflow',
    'publish_event',
    'secret',
    'token',
    'clinical free text',
    'billing free text'
  ]);

  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    }),
    policy: runtimeTransitionCheckpoints73to76Policy,
    m04WorkflowDbBackedDevRoutePilot,
    eventEnvelopeDbSchemaDecision,
    eventEnvelopeSqlMigrationDecision,
    eventEnvelopeDbBackedDevRoutePilot,
    checkpointValidations: Object.freeze({
      m04DevRoute: m04DevRouteValidation,
      eventSchemaDecision: eventSchemaValidation,
      eventSqlMigrationDecision: eventSqlMigrationValidation,
      eventDevRoute: eventDevRouteValidation
    }),
    checkpointReports: Object.freeze({
      m04DevRoute: m04DevRouteReport,
      eventSchemaDecision: eventSchemaReport,
      eventSqlMigrationDecision: eventSqlMigrationReport,
      eventDevRoute: eventDevRouteReport
    }),
    routeCount: 2,
    explicitStartDevRouteCount: 2,
    activeRouteCountOnImport: 0,
    productionExposedRouteCount: 0,
    catalogEventCount: eventSchemaReport.catalogEventCount,
    sourceSqlObjects: Object.freeze({
      m04Workflow: m04DevRouteReport.routeDescriptor.sourceSqlObjects,
      eventEnvelope: eventSchemaReport.sourceSqlObjects
    }),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => serialized.toLowerCase().includes(substring.toLowerCase()))),
    safety: runtimeTransitionCheckpoints73to76Safety
  });
}

export function validateRuntimeTransitionCheckpoints73to76() {
  const report = buildRuntimeTransitionCheckpoints73to76Report();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('runtime checkpoints 73-76 policy must be resolved');
  if (report.policy.specGapRange.length !== 4) errors.push('runtime checkpoints 73-76 must cite four SPEC_GAPs');
  if (!report.policy.specGapRange.includes('SPEC_GAP-1164')) errors.push('runtime checkpoints 73-76 must cite SPEC_GAP-1164');
  if (!report.policy.specGapRange.includes('SPEC_GAP-1165')) errors.push('runtime checkpoints 73-76 must cite SPEC_GAP-1165');
  if (!report.policy.specGapRange.includes('SPEC_GAP-1166')) errors.push('runtime checkpoints 73-76 must cite SPEC_GAP-1166');
  if (!report.policy.specGapRange.includes('SPEC_GAP-1167')) errors.push('runtime checkpoints 73-76 must cite SPEC_GAP-1167');
  if (report.checkpointValidations.m04DevRoute.ok !== true) errors.push('M04 workflow DB dev route validation must pass');
  if (report.checkpointValidations.eventSchemaDecision.ok !== true) errors.push('event envelope DB schema decision validation must pass');
  if (report.checkpointValidations.eventSqlMigrationDecision.ok !== true) errors.push('event envelope SQL migration decision validation must pass');
  if (report.checkpointValidations.eventDevRoute.ok !== true) errors.push('event envelope DB dev route validation must pass');
  if (report.routeCount !== 2) errors.push('checkpoints 73-76 must cover two explicit-start dev routes');
  if (report.activeRouteCountOnImport !== 0) errors.push('no dev routes may be active on import');
  if (report.productionExposedRouteCount !== 0) errors.push('no production routes may be exposed');
  if (report.catalogEventCount !== 211) errors.push('event catalog count must remain 211');
  if (report.eventEnvelopeSqlMigrationDecision.sqlMigrationAdded !== false) errors.push('event SQL migration must not be added');
  if (report.eventEnvelopeSqlMigrationDecision.sqlStatementExecuted !== false) errors.push('event SQL must not be executed');
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`runtime checkpoints 73-76 echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(runtimeTransitionCheckpoints73to76Safety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'checkpointPackageImplemented' ||
      key === 'm04WorkflowDbDevRouteReviewImplemented' ||
      key === 'eventEnvelopeDbSchemaDecisionImplemented' ||
      key === 'eventEnvelopeSqlMigrationDecisionImplemented' ||
      key === 'eventEnvelopeDbDevRouteReviewImplemented'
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
