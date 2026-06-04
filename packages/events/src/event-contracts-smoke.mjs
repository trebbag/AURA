import assert from 'node:assert/strict';

import * as eventExports from './index.mjs';
import {
  buildEventContractReadinessReport,
  buildEventEnvelopePreview,
  canonicalEventNameResolutions,
  eventConsumerRegistry,
  eventContractSafety,
  eventPayloadReadinessContract,
  eventPayloadValidationBoundary,
  eventProducerRegistry,
  eventProducerConsumerDescriptorHardening,
  eventRuntimeActivationPrerequisitePolicy,
  eventRuntimeCurrentPhase,
  eventRuntimeOwnership,
  eventRuntimePhases,
  eventRuntimePlanningContract,
  eventSideEffectClasses,
  eventValidationContract,
  getEventSchema,
  getEventSchemasForModule,
  legacyEventAliasPolicy,
  planEventDeadLetterReplayPreview,
  buildSyntheticEventCatalogEnforcementReport,
  buildSyntheticEventDeadLetterReplayDecisionReport,
  buildSyntheticEventDeadLetterReplayPreviewReport,
  buildSyntheticEventDeadLetterPersistenceDecisionReport,
  buildSyntheticEventEnvelopeDbSchemaDecisionReport,
  buildSyntheticEventEnvelopeDatabaseRepositoryReport,
  buildSyntheticEventEnvelopePersistenceDecisionReport,
  buildSyntheticEventEnvelopeSqlMigrationDecisionReport,
  buildSyntheticEventReplayJobSchemaDecisionReport,
  buildSyntheticEventReplayPreviewHardeningReport,
  buildSyntheticEventRuntimeReport,
  handleSyntheticEventEnvelopeDatabaseRequest,
  handleSyntheticEventRuntimeRequest,
  previewSyntheticEventReplayHardened,
  previewSyntheticEventDeadLetterReplay,
  resetSyntheticEventEnvelopeDatabaseRepository,
  resetSyntheticEventRuntimeStore,
  runSyntheticEventEnvelopeDatabaseRollbackProbe,
  syntheticEventCatalogEnforcementPolicy,
  syntheticEventCatalogEnforcementSafety,
  syntheticEventDeadLetterReplayDecisionPolicy,
  syntheticEventDeadLetterReplayDecisionSafety,
  syntheticEventDeadLetterReplayPreviewSafety,
  syntheticEventDeadLetterPersistenceDecisionPolicy,
  syntheticEventDeadLetterPersistenceDecisionSafety,
  syntheticEventEnvelopeDbSchemaDecisionPolicy,
  syntheticEventEnvelopeDbSchemaDecisionSafety,
  syntheticEventEnvelopeDatabaseRepository,
  syntheticEventEnvelopeDatabaseRepositoryPolicy,
  syntheticEventEnvelopeDatabaseRepositorySafety,
  syntheticEventEnvelopePersistenceDecisionPolicy,
  syntheticEventEnvelopePersistenceDecisionSafety,
  syntheticEventEnvelopeSqlMigrationDecisionPolicy,
  syntheticEventEnvelopeSqlMigrationDecisionSafety,
  syntheticEventReplayJobSchemaDecisionPolicy,
  syntheticEventReplayJobSchemaDecisionSafety,
  syntheticEventReplayPreviewHardeningPolicy,
  syntheticEventReplayPreviewHardeningSafety,
  syntheticEventRuntimePolicy,
  syntheticEventRuntimeStore,
  validateSyntheticEventCatalogEnforcement,
  validateSyntheticEventDeadLetterReplayDecision,
  validateSyntheticEventDeadLetterReplayPreview,
  validateSyntheticEventDeadLetterPersistenceDecision,
  validateSyntheticEventEnvelopeDbSchemaDecision,
  validateSyntheticEventEnvelopeDatabaseRepository,
  validateSyntheticEventEnvelopePersistenceDecision,
  validateSyntheticEventEnvelopeSqlMigrationDecision,
  validateSyntheticEventReplayJobSchemaDecision,
  validateSyntheticEventReplayPreviewHardening,
  validateEventEnvelope,
  validateEventContractReadiness,
  validateSyntheticEventRuntime
} from './index.mjs';

assert.equal(eventContractSafety.syntheticDataOnly, true);
assert.equal(eventContractSafety.productBehaviorImplemented, false);
assert.equal(eventContractSafety.containsPhi, false);
assert.equal(eventContractSafety.containsSecrets, false);
assert.equal(eventContractSafety.validatesPayloads, true);
assert.equal(eventContractSafety.validationSideEffectFree, true);
assert.equal(eventContractSafety.validationThrowsByDefault, false);
assert.equal(eventContractSafety.hasStaticRuntimePlanningMetadata, true);
assert.equal(eventContractSafety.hasStaticProducerMetadata, true);
assert.equal(eventContractSafety.hasStaticConsumerMetadata, true);
assert.equal(eventContractSafety.currentRuntimePhaseMetadataOnly, true);
assert.equal(eventContractSafety.allowsMetadataOnlySideEffects, true);
assert.equal(eventContractSafety.allowsValidationOnlySideEffects, true);
assert.equal(eventContractSafety.emitsEvents, false);
assert.equal(eventContractSafety.publishesEvents, false);
assert.equal(eventContractSafety.consumesEvents, false);
assert.equal(eventContractSafety.subscribesToEvents, false);
assert.equal(eventContractSafety.routesEvents, false);
assert.equal(eventContractSafety.dispatchesEvents, false);
assert.equal(eventContractSafety.registersProducers, false);
assert.equal(eventContractSafety.registersConsumers, false);
assert.equal(eventContractSafety.persistsEvents, false);
assert.equal(eventContractSafety.createsDeadLetters, false);
assert.equal(eventContractSafety.persistsAuditLog, false);
assert.equal(eventContractSafety.createsAuditProjection, false);
assert.equal(eventContractSafety.replaysEvents, false);
assert.equal(eventContractSafety.buildsEnvelopePreviews, true);
assert.equal(eventContractSafety.plansDeadLetterReplayOnly, true);
assert.equal(eventContractSafety.performsDatabaseAccess, false);
assert.equal(eventContractSafety.performsWorkflowRouting, false);
assert.equal(eventContractSafety.callsExternalSystems, false);
assert.equal(eventContractSafety.performsWriteback, false);
assert.equal(eventContractSafety.performsClinicalDecisioning, false);
assert.equal(eventContractSafety.performsBillingCodingOrClaimActions, false);
assert.equal(eventContractSafety.performsInfectionControlDecisioning, false);
assert.equal(eventContractSafety.performsAiBehavior, false);

assert.equal(eventPayloadReadinessContract.generatedContractEventCount, 211);
assert.equal(eventPayloadReadinessContract.eventCatalogEventCount, 211);
assert.equal(eventPayloadReadinessContract.moduleCount, 36);
assert.deepEqual(eventPayloadReadinessContract.eventsMissingJsonSchema, []);
assert.deepEqual(eventPayloadReadinessContract.eventsMissingPayloadShape, []);
assert.deepEqual(eventPayloadReadinessContract.eventsMissingEnvelope, []);
assert.deepEqual(eventPayloadReadinessContract.eventsMissingEventTypeConst, []);
assert.deepEqual(eventPayloadReadinessContract.eventsWithMismatchedEventTypeConst, []);
assert.deepEqual(eventPayloadReadinessContract.openEventNameDivergenceGaps, []);
assert.deepEqual(eventPayloadReadinessContract.resolvedEventNameDivergenceGaps, [
  'SPEC_GAP-0034',
  'SPEC_GAP-0035',
  'SPEC_GAP-0036',
  'SPEC_GAP-0037'
]);
assert.equal(eventPayloadReadinessContract.payloadSchemasPresent, true);
assert.equal(eventPayloadReadinessContract.eventNameDivergencesResolved, true);
assert.equal(eventPayloadReadinessContract.canonicalEventAliasesDocumentationOnly, true);
assert.equal(eventPayloadReadinessContract.payloadValidationImplemented, true);
assert.equal(eventPayloadReadinessContract.payloadValidationSideEffectFree, true);
assert.equal(eventPayloadReadinessContract.validationErrorOutputPhiSafe, true);
assert.equal(eventPayloadReadinessContract.eventBehaviorImplemented, false);
assert.equal(eventPayloadReadinessContract.productBehaviorImplemented, false);

assert.equal(eventPayloadValidationBoundary.status, 'side_effect_free_runtime_validator_only');
assert.deepEqual(eventPayloadValidationBoundary.openSpecGaps, eventPayloadReadinessContract.openEventNameDivergenceGaps);
assert.deepEqual(eventPayloadValidationBoundary.resolvedSpecGaps, [
  ...eventPayloadReadinessContract.resolvedEventNameDivergenceGaps,
  'SPEC_GAP-0040'
]);
assert.equal(eventPayloadValidationBoundary.payloadValidationImplemented, true);
assert.equal(eventPayloadValidationBoundary.payloadValidationSideEffectFree, true);
assert.equal(eventPayloadValidationBoundary.validationErrorOutputPhiSafe, true);
assert.equal(eventPayloadValidationBoundary.throwsByDefault, false);
assert.equal(eventPayloadValidationBoundary.productBehaviorImplemented, false);

assert.equal(eventValidationContract.specGapId, 'SPEC_GAP-0040');
assert.equal(eventValidationContract.status, 'resolved');
assert.equal(eventValidationContract.helperName, 'validateEventEnvelope');
assert(eventValidationContract.errorCodes.includes('UNKNOWN_EVENT_TYPE'));
assert(eventValidationContract.errorCodes.includes('LEGACY_ALIAS_NOT_RUNTIME'));
assert(eventValidationContract.errorCodes.includes('SCHEMA_VERSION_MISSING'));
assert(eventValidationContract.errorCodes.includes('SCHEMA_VERSION_UNSUPPORTED'));
assert.equal(eventValidationContract.outputPhiSafe, true);
assert.equal(eventValidationContract.includesRawPayloadValues, false);
assert.equal(eventValidationContract.throwsByDefault, false);
assert.equal(eventValidationContract.createsAuditRecords, false);
assert.equal(eventValidationContract.createsDeadLetterRecords, false);
assert.equal(eventValidationContract.storesEventEnvelopes, false);
assert.equal(eventValidationContract.createsWorkflowTasks, false);
assert.equal(eventValidationContract.createsReplayFixtures, false);
assert.equal(eventValidationContract.routesDownstream, false);
assert.equal(eventValidationContract.migratesLegacyAliases, false);
assert.equal(eventValidationContract.emitsEvents, false);
assert.equal(eventValidationContract.consumesEvents, false);
assert.equal(eventValidationContract.productBehaviorImplemented, false);

assert.equal(eventRuntimeCurrentPhase, 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING');
assert.equal(eventRuntimePlanningContract.specGapId, 'SPEC_GAP-0041');
assert.equal(eventRuntimePlanningContract.status, 'resolved');
assert.equal(eventRuntimePlanningContract.selectedOption, 'option-1');
assert.equal(eventRuntimePlanningContract.currentPhase, 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING');
assert.deepEqual(eventRuntimePlanningContract.allowedSideEffectClasses, ['S0_METADATA_ONLY', 'S1_VALIDATION_ONLY']);
assert.equal(eventRuntimePlanningContract.validEventsProduceRuntimeSideEffects, false);
assert.equal(eventRuntimePlanningContract.invalidEventsProduceRuntimeSideEffects, false);
assert.equal(eventRuntimePlanningContract.invalidEventsGovernedBySpecGap, 'SPEC_GAP-0040');
assert.equal(eventRuntimePlanningContract.legacyAliasesRejectedAtRuntime, true);
assert.equal(eventRuntimePlanningContract.executableEventRuntimeRequiresFutureSpecGapDecision, true);
assert(eventRuntimePlanningContract.futureDecisionMustCover.includes('storage rules'));
assert(eventRuntimePlanningContract.futureDecisionMustCover.includes('audit rules'));
assert(eventRuntimePlanningContract.futureDecisionMustCover.includes('dead-letter rules'));
assert(eventRuntimePlanningContract.futureDecisionMustCover.includes('replay rules'));
assert(eventRuntimePlanningContract.futureDecisionMustCover.includes('idempotency rules'));
assert(eventRuntimePlanningContract.futureDecisionMustCover.includes('safety rules'));
assert.equal(eventRuntimePlanningContract.staticMetadataOnly, true);
assert.equal(eventRuntimePlanningContract.productBehaviorImplemented, false);
assert.equal(eventRuntimePlanningContract.producerRegistryEventCount, 211);
assert.equal(eventRuntimePlanningContract.consumerRegistryEventCount, 211);

assert.equal(eventRuntimeActivationPrerequisitePolicy.specGapId, 'SPEC_GAP-0065');
assert.equal(eventRuntimeActivationPrerequisitePolicy.status, 'resolved');
assert.equal(eventRuntimeActivationPrerequisitePolicy.metadataOnly, true);
assert.equal(eventRuntimeActivationPrerequisitePolicy.startsEventBus, false);
assert.equal(eventRuntimeActivationPrerequisitePolicy.registersProducers, false);
assert.equal(eventRuntimeActivationPrerequisitePolicy.registersConsumers, false);
assert.equal(eventRuntimeActivationPrerequisitePolicy.persistsEventEnvelopes, false);
assert.equal(eventRuntimeActivationPrerequisitePolicy.createsDeadLetters, false);
assert.equal(eventRuntimeActivationPrerequisitePolicy.replaysEvents, false);
assert.equal(eventRuntimeActivationPrerequisitePolicy.productBehaviorImplemented, false);

assert.equal(syntheticEventRuntimePolicy.specGapId, 'SPEC_GAP-1131');
assert.equal(syntheticEventRuntimePolicy.status, 'resolved');
assert.equal(syntheticEventRuntimePolicy.selectedOption, 'option-1');
assert.equal(syntheticEventRuntimePolicy.catalogEventCount, 211);
assert.equal(syntheticEventRuntimePolicy.importOnlyRuntimeImplemented, true);
assert.equal(syntheticEventRuntimePolicy.processLocalSyntheticStoreImplemented, true);
assert.equal(syntheticEventRuntimePolicy.startsServer, false);
assert.equal(syntheticEventRuntimePolicy.listensOnPort, false);
assert.equal(syntheticEventRuntimePolicy.registersProducers, false);
assert.equal(syntheticEventRuntimePolicy.registersConsumers, false);
assert.equal(syntheticEventRuntimePolicy.emitsEvents, false);
assert.equal(syntheticEventRuntimePolicy.publishesEvents, false);
assert.equal(syntheticEventRuntimePolicy.consumesEvents, false);
assert.equal(syntheticEventRuntimePolicy.subscribesToEvents, false);
assert.equal(syntheticEventRuntimePolicy.persistsEventEnvelopes, false);
assert.equal(syntheticEventRuntimePolicy.createsDeadLetters, false);
assert.equal(syntheticEventRuntimePolicy.persistsAuditRecords, false);
assert.equal(syntheticEventRuntimePolicy.createsAuditProjection, false);
assert.equal(syntheticEventRuntimePolicy.replaysEvents, false);
assert.equal(syntheticEventRuntimePolicy.performsWorkflowRouting, false);
assert.equal(syntheticEventRuntimePolicy.performsDatabaseAccess, false);
assert.equal(syntheticEventRuntimePolicy.callsExternalSystems, false);
assert.equal(syntheticEventRuntimePolicy.sendsPatientCommunications, false);
assert.equal(syntheticEventRuntimePolicy.performsWriteback, false);
assert.equal(syntheticEventRuntimePolicy.performsClinicalDecisioning, false);
assert.equal(syntheticEventRuntimePolicy.performsBillingCodingOrClaimActions, false);
assert.equal(syntheticEventRuntimePolicy.performsInfectionControlDecisioning, false);
assert.equal(syntheticEventRuntimePolicy.performsAiBehavior, false);
assert.equal(syntheticEventRuntimePolicy.productBehaviorImplemented, false);
assert.equal(syntheticEventRuntimePolicy.productionBehaviorImplemented, false);

assert.equal(syntheticEventCatalogEnforcementPolicy.status, 'resolved');
assert.equal(syntheticEventCatalogEnforcementPolicy.specGapId, 'SPEC_GAP-1146');
assert.equal(syntheticEventCatalogEnforcementPolicy.catalogEventCount, 211);
assert.equal(syntheticEventCatalogEnforcementPolicy.moduleCount, 36);
assert.equal(syntheticEventCatalogEnforcementPolicy.acceptedEventNamePolicy, 'canonical_event_catalog_names_only');
assert.equal(syntheticEventCatalogEnforcementSafety.syntheticDataOnly, true);
assert.equal(syntheticEventCatalogEnforcementSafety.catalogEnforcementHardened, true);
assert.equal(syntheticEventCatalogEnforcementSafety.rejectsLegacyAliases, true);
assert.equal(syntheticEventCatalogEnforcementSafety.rejectsUnknownEventNames, true);
assert.equal(syntheticEventCatalogEnforcementSafety.emitsEvents, false);
assert.equal(syntheticEventCatalogEnforcementSafety.consumesEvents, false);
assert.equal(syntheticEventCatalogEnforcementSafety.persistsEventEnvelopes, false);
assert.equal(syntheticEventCatalogEnforcementSafety.productBehaviorImplemented, false);

const catalogEnforcementReport = buildSyntheticEventCatalogEnforcementReport();
assert.equal(validateSyntheticEventCatalogEnforcement().ok, true);
assert.equal(catalogEnforcementReport.knownEventResponse.errors.length, 0);
assert.equal(catalogEnforcementReport.legacyAliasResponse.errors[0].code, 'SYNTHETIC_EVENT_LEGACY_ALIAS_NOT_RUNTIME');
assert.equal(catalogEnforcementReport.unknownEventResponse.errors[0].code, 'SYNTHETIC_EVENT_UNKNOWN_EVENT_NAME');
assert.deepEqual(catalogEnforcementReport.forbiddenMatches, []);

assert.equal(syntheticEventEnvelopePersistenceDecisionPolicy.status, 'resolved');
assert.equal(syntheticEventEnvelopePersistenceDecisionPolicy.specGapId, 'SPEC_GAP-1147');
assert.equal(syntheticEventEnvelopePersistenceDecisionPolicy.sourceSqlObjects.length, 2);
assert.equal(syntheticEventEnvelopePersistenceDecisionPolicy.eventBusAuthorized, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionPolicy.durablePersistenceAuthorized, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionPolicy.implementationAuthorized, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.syntheticDataOnly, true);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.databasePersistenceImplemented, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.performsDatabaseAccess, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.startsEventBus, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.emitsEvents, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.consumesEvents, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.createsDeadLetters, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.replaysEvents, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.productBehaviorImplemented, false);

const eventPersistenceDecisionReport = buildSyntheticEventEnvelopePersistenceDecisionReport();
assert.equal(validateSyntheticEventEnvelopePersistenceDecision().ok, true);
assert.equal(eventPersistenceDecisionReport.sourceSqlObjects.length, 2);
assert.equal(eventPersistenceDecisionReport.decisionMatrix.length, 7);
assert.deepEqual(eventPersistenceDecisionReport.forbiddenMatches, []);

assert.equal(syntheticEventEnvelopeDbSchemaDecisionPolicy.status, 'resolved');
assert.equal(syntheticEventEnvelopeDbSchemaDecisionPolicy.specGapId, 'SPEC_GAP-1165');
assert.equal(syntheticEventEnvelopeDbSchemaDecisionPolicy.sourceSqlObjects.length, 2);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionPolicy.durablePersistenceAuthorized, false);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionPolicy.eventBusAuthorized, false);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionPolicy.implementationAuthorized, false);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.syntheticDataOnly, true);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.sourceSqlObjectsSelected, true);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.tenantLabelDecisionDefined, true);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.idempotencyBoundaryDefined, true);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.performsDatabaseAccess, false);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.startsEventBus, false);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.emitsEvents, false);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.consumesEvents, false);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.productBehaviorImplemented, false);

const eventDbSchemaDecisionReport = buildSyntheticEventEnvelopeDbSchemaDecisionReport();
assert.equal(validateSyntheticEventEnvelopeDbSchemaDecision().ok, true);
assert.equal(eventDbSchemaDecisionReport.sourceSqlObjects.length, 2);
assert.equal(eventDbSchemaDecisionReport.decisionMatrix.length, 6);
assert.equal(eventDbSchemaDecisionReport.catalogEventCount, 211);
assert.deepEqual(eventDbSchemaDecisionReport.forbiddenMatches, []);

assert.equal(syntheticEventEnvelopeSqlMigrationDecisionPolicy.status, 'resolved');
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionPolicy.specGapId, 'SPEC_GAP-1166');
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionPolicy.sqlMigrationAuthorized, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionPolicy.durablePersistenceAuthorized, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionPolicy.eventBusAuthorized, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionPolicy.implementationAuthorized, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionSafety.syntheticDataOnly, true);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionSafety.noSqlMigrationDecisionImplemented, true);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionSafety.sqlMigrationAdded, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionSafety.sqlMigrationScaffoldAdded, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionSafety.sqlStatementGenerated, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionSafety.sqlStatementExecuted, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionSafety.performsDatabaseAccess, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionSafety.productBehaviorImplemented, false);

const eventSqlMigrationDecisionReport = buildSyntheticEventEnvelopeSqlMigrationDecisionReport();
assert.equal(validateSyntheticEventEnvelopeSqlMigrationDecision().ok, true);
assert.equal(eventSqlMigrationDecisionReport.migrationAdded, false);
assert.equal(eventSqlMigrationDecisionReport.migrationScaffoldAdded, false);
assert.equal(eventSqlMigrationDecisionReport.sqlGenerated, false);
assert.equal(eventSqlMigrationDecisionReport.sqlExecuted, false);
assert.deepEqual(eventSqlMigrationDecisionReport.forbiddenMatches, []);

assert.equal(syntheticEventEnvelopeDatabaseRepositoryPolicy.status, 'resolved');
assert.equal(syntheticEventEnvelopeDatabaseRepositoryPolicy.specGapId, 'SPEC_GAP-1148');
assert.equal(syntheticEventEnvelopeDatabaseRepositoryPolicy.sourceSqlObjects.length, 2);
assert.equal(syntheticEventEnvelopeDatabaseRepositoryPolicy.storeBoundary, 'process_local_synthetic_database_harness');
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.syntheticDataOnly, true);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.databaseBackedSyntheticPersistenceImplemented, true);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.usesSyntheticDatabaseHarness, true);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.liveDatabaseConnectionConfigured, false);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.performsDatabaseReads, false);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.performsDatabaseWrites, false);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.startsEventBus, false);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.emitsEvents, false);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.consumesEvents, false);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.createsDeadLetters, false);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.replaysEvents, false);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.productBehaviorImplemented, false);

const eventDbReset = resetSyntheticEventEnvelopeDatabaseRepository();
assert.equal(eventDbReset.eventEnvelopeRows.length, 0);
assert.equal(syntheticEventEnvelopeDatabaseRepository.readSnapshot().eventEnvelopeRows.length, 0);

const eventDbRecord = handleSyntheticEventEnvelopeDatabaseRequest({
  action: 'record_synthetic_event',
  eventName: 'task.created',
  syntheticEventKey: 'event-db-smoke-task-created',
  tenantLabel: 'synthetic_tenant_reference_site',
  actorRoleLabel: 'M04 workflow reviewer',
  correlationLabel: 'event-db-smoke-correlation'
});
assert.equal(eventDbRecord.errors.length, 0);
assert.equal(eventDbRecord.data.eventEnvelopeRowCount, 1);
assert.equal(eventDbRecord.data.disabledBehaviorFlags.emitsEvents, false);
assert.equal(eventDbRecord.data.disabledBehaviorFlags.consumesEvents, false);
assert.equal(eventDbRecord.data.disabledBehaviorFlags.persistsDurableEventEnvelopes, false);
assert.equal(eventDbRecord.data.disabledBehaviorFlags.replaysEvents, false);
assert.equal(eventDbRecord.data.disabledBehaviorFlags.advancesWorkflowFromEvents, false);
assert.equal(eventDbRecord.auditRef, 'not_persisted');
assert.equal(eventDbRecord.permissions.enforcesRbac, false);

const eventDbRepeatedRecord = handleSyntheticEventEnvelopeDatabaseRequest({
  action: 'record_synthetic_event',
  eventName: 'task.created',
  syntheticEventKey: 'event-db-smoke-task-created'
});
assert.equal(eventDbRepeatedRecord.data.eventEnvelopeRowCount, 1);
assert.equal(eventDbRepeatedRecord.data.idempotencyRecordCount, 1);

const eventDbUnknown = handleSyntheticEventEnvelopeDatabaseRequest({
  action: 'record_synthetic_event',
  eventName: 'patient Jane Doe MRN 123',
  syntheticEventKey: 'event-db-unknown'
});
assert.equal(eventDbUnknown.data, null);
assert.equal(eventDbUnknown.errors[0].code, 'SYNTHETIC_EVENT_UNKNOWN_EVENT_NAME');
assert.equal(JSON.stringify(eventDbUnknown).includes('Jane Doe'), false);
assert.equal(JSON.stringify(eventDbUnknown).includes('MRN'), false);

const eventDbLegacy = handleSyntheticEventEnvelopeDatabaseRequest({
  action: 'record_synthetic_event',
  eventName: 'room.occupied',
  syntheticEventKey: 'event-db-legacy'
});
assert.equal(eventDbLegacy.data, null);
assert.equal(eventDbLegacy.errors[0].code, 'SYNTHETIC_EVENT_LEGACY_ALIAS_NOT_RUNTIME');
assert.equal(JSON.stringify(eventDbLegacy).includes('room.occupied'), false);

const eventDbRollback = runSyntheticEventEnvelopeDatabaseRollbackProbe();
assert.equal(eventDbRollback.ok, true);
assert.equal(eventDbRollback.performsDatabaseAccess, false);

const eventDbReport = buildSyntheticEventEnvelopeDatabaseRepositoryReport();
assert.equal(validateSyntheticEventEnvelopeDatabaseRepository().ok, true);
assert.equal(eventDbReport.eventEnvelopeRowCountAfterRepeat, 1);
assert.equal(eventDbReport.idempotencyRecordCountAfterRepeat, 1);
assert.equal(eventDbReport.resetEventEnvelopeRowCount, 0);
assert.deepEqual(eventDbReport.forbiddenMatches, []);

assert.equal(syntheticEventDeadLetterReplayDecisionPolicy.status, 'resolved');
assert.equal(syntheticEventDeadLetterReplayDecisionPolicy.specGapId, 'SPEC_GAP-1149');
assert.equal(syntheticEventDeadLetterReplayDecisionPolicy.operatorReviewRequired, true);
assert.equal(syntheticEventDeadLetterReplayDecisionPolicy.executableReplayAuthorized, false);
assert.equal(syntheticEventDeadLetterReplayDecisionPolicy.deadLetterPersistenceAuthorized, false);
assert.equal(syntheticEventDeadLetterReplayDecisionPolicy.implementationAuthorized, false);
assert.equal(syntheticEventDeadLetterReplayDecisionSafety.syntheticDataOnly, true);
assert.equal(syntheticEventDeadLetterReplayDecisionSafety.deadLetterPreviewAllowed, true);
assert.equal(syntheticEventDeadLetterReplayDecisionSafety.replayPreviewAllowed, true);
assert.equal(syntheticEventDeadLetterReplayDecisionSafety.deadLetterPersistenceImplemented, false);
assert.equal(syntheticEventDeadLetterReplayDecisionSafety.replayExecutionImplemented, false);
assert.equal(syntheticEventDeadLetterReplayDecisionSafety.createsDeadLetters, false);
assert.equal(syntheticEventDeadLetterReplayDecisionSafety.replaysEvents, false);
assert.equal(syntheticEventDeadLetterReplayDecisionSafety.advancesWorkflowFromEvents, false);
assert.equal(syntheticEventDeadLetterReplayDecisionSafety.productBehaviorImplemented, false);

const deadLetterDecisionReport = buildSyntheticEventDeadLetterReplayDecisionReport();
assert.equal(validateSyntheticEventDeadLetterReplayDecision().ok, true);
assert.equal(deadLetterDecisionReport.decisionMatrix.length, 4);
assert.equal(deadLetterDecisionReport.eventDatabaseHarnessValidationOk, true);

assert.equal(syntheticEventDeadLetterReplayPreviewSafety.syntheticDataOnly, true);
assert.equal(syntheticEventDeadLetterReplayPreviewSafety.importOnlyPreviewImplemented, true);
assert.equal(syntheticEventDeadLetterReplayPreviewSafety.phiSafeLabelsOnly, true);
assert.equal(syntheticEventDeadLetterReplayPreviewSafety.createsDeadLetterRecords, false);
assert.equal(syntheticEventDeadLetterReplayPreviewSafety.createsReplayJobs, false);
assert.equal(syntheticEventDeadLetterReplayPreviewSafety.replaysEvents, false);
assert.equal(syntheticEventDeadLetterReplayPreviewSafety.advancesWorkflowFromEvents, false);
assert.equal(syntheticEventDeadLetterReplayPreviewSafety.performsDatabaseAccess, false);
assert.equal(syntheticEventDeadLetterReplayPreviewSafety.productBehaviorImplemented, false);

const knownDeadLetterPreview = previewSyntheticEventDeadLetterReplay({
  eventName: 'task.created',
  syntheticEventKey: 'event-db-smoke-task-created',
  deadLetterReasonLabel: 'validation_failure_label',
  replayIntentLabel: 'operator_review_only'
});
assert.equal(knownDeadLetterPreview.ok, true);
assert.equal(knownDeadLetterPreview.eventName, 'task.created');
assert.equal(knownDeadLetterPreview.createsDeadLetterRecords, false);
assert.equal(knownDeadLetterPreview.createsReplayJobs, false);
assert.equal(knownDeadLetterPreview.replaysEvents, false);
assert.equal(knownDeadLetterPreview.advancesWorkflowFromEvents, false);

const unknownDeadLetterPreview = previewSyntheticEventDeadLetterReplay({
  eventName: 'patient Jane Doe MRN 123',
  syntheticEventKey: 'patient Jane Doe MRN 123'
});
assert.equal(unknownDeadLetterPreview.ok, false);
assert.equal(unknownDeadLetterPreview.eventName, 'unknown_event');
assert.equal(JSON.stringify(unknownDeadLetterPreview).includes('Jane Doe'), false);
assert.equal(JSON.stringify(unknownDeadLetterPreview).includes('MRN'), false);

const deadLetterPreviewReport = buildSyntheticEventDeadLetterReplayPreviewReport();
assert.equal(validateSyntheticEventDeadLetterReplayPreview().ok, true);
assert.equal(deadLetterPreviewReport.knownPreview.ok, true);
assert.equal(deadLetterPreviewReport.unknownPreview.ok, false);
assert.deepEqual(deadLetterPreviewReport.forbiddenMatches, []);

assert.equal(syntheticEventDeadLetterPersistenceDecisionPolicy.status, 'resolved');
assert.equal(syntheticEventDeadLetterPersistenceDecisionPolicy.specGapId, 'SPEC_GAP-1168');
assert.equal(syntheticEventDeadLetterPersistenceDecisionPolicy.sourceSqlObject, 'aura.m25_dead_letter_event');
assert.equal(syntheticEventDeadLetterPersistenceDecisionPolicy.durableDeadLetterPersistenceAuthorized, false);
assert.equal(syntheticEventDeadLetterPersistenceDecisionPolicy.replayFromDeadLetterAuthorized, false);
assert.equal(syntheticEventDeadLetterPersistenceDecisionPolicy.liveDatabaseAccessAuthorized, false);
assert.equal(syntheticEventDeadLetterPersistenceDecisionPolicy.implementationAuthorized, false);
assert.equal(syntheticEventDeadLetterPersistenceDecisionSafety.syntheticDataOnly, true);
assert.equal(syntheticEventDeadLetterPersistenceDecisionSafety.decisionPacketImplemented, true);
assert.equal(syntheticEventDeadLetterPersistenceDecisionSafety.redactionBoundaryDefined, true);
assert.equal(syntheticEventDeadLetterPersistenceDecisionSafety.retentionBoundaryDefined, true);
assert.equal(syntheticEventDeadLetterPersistenceDecisionSafety.deadLetterPersistenceImplemented, false);
assert.equal(syntheticEventDeadLetterPersistenceDecisionSafety.createsDeadLetterRecords, false);
assert.equal(syntheticEventDeadLetterPersistenceDecisionSafety.persistsDeadLetterRecords, false);
assert.equal(syntheticEventDeadLetterPersistenceDecisionSafety.replaysEvents, false);
assert.equal(syntheticEventDeadLetterPersistenceDecisionSafety.advancesWorkflowFromEvents, false);
assert.equal(syntheticEventDeadLetterPersistenceDecisionSafety.performsDatabaseAccess, false);
assert.equal(syntheticEventDeadLetterPersistenceDecisionSafety.productBehaviorImplemented, false);

const deadLetterPersistenceDecisionReport = buildSyntheticEventDeadLetterPersistenceDecisionReport();
assert.equal(validateSyntheticEventDeadLetterPersistenceDecision().ok, true);
assert.equal(deadLetterPersistenceDecisionReport.decisionMatrix.length, 5);
assert.equal(deadLetterPersistenceDecisionReport.predecessorValidations.deadLetterReplayDecision, true);
assert.equal(deadLetterPersistenceDecisionReport.predecessorValidations.eventEnvelopeDbSchemaDecision, true);
assert.deepEqual(deadLetterPersistenceDecisionReport.forbiddenMatches, []);

assert.equal(syntheticEventReplayJobSchemaDecisionPolicy.status, 'resolved');
assert.equal(syntheticEventReplayJobSchemaDecisionPolicy.specGapId, 'SPEC_GAP-1169');
assert.equal(syntheticEventReplayJobSchemaDecisionPolicy.sourceSqlObject, 'aura.m34_event_replay_job');
assert.equal(syntheticEventReplayJobSchemaDecisionPolicy.replayJobStorageAuthorized, false);
assert.equal(syntheticEventReplayJobSchemaDecisionPolicy.replayExecutionAuthorized, false);
assert.equal(syntheticEventReplayJobSchemaDecisionPolicy.deadLetterPersistenceAuthorized, false);
assert.equal(syntheticEventReplayJobSchemaDecisionPolicy.liveDatabaseAccessAuthorized, false);
assert.equal(syntheticEventReplayJobSchemaDecisionPolicy.implementationAuthorized, false);
assert.equal(syntheticEventReplayJobSchemaDecisionSafety.syntheticDataOnly, true);
assert.equal(syntheticEventReplayJobSchemaDecisionSafety.operatorAuthorizationBoundaryDefined, true);
assert.equal(syntheticEventReplayJobSchemaDecisionSafety.safetyGatesDefined, true);
assert.equal(syntheticEventReplayJobSchemaDecisionSafety.rollbackBoundaryDefined, true);
assert.equal(syntheticEventReplayJobSchemaDecisionSafety.replayJobStorageImplemented, false);
assert.equal(syntheticEventReplayJobSchemaDecisionSafety.createsReplayJobs, false);
assert.equal(syntheticEventReplayJobSchemaDecisionSafety.persistsReplayJobs, false);
assert.equal(syntheticEventReplayJobSchemaDecisionSafety.replaysEvents, false);
assert.equal(syntheticEventReplayJobSchemaDecisionSafety.performsDatabaseAccess, false);
assert.equal(syntheticEventReplayJobSchemaDecisionSafety.productBehaviorImplemented, false);

const replayJobSchemaDecisionReport = buildSyntheticEventReplayJobSchemaDecisionReport();
assert.equal(validateSyntheticEventReplayJobSchemaDecision().ok, true);
assert.equal(replayJobSchemaDecisionReport.decisionMatrix.length, 5);
assert.equal(replayJobSchemaDecisionReport.predecessorValidations.deadLetterPersistenceDecision, true);
assert.deepEqual(replayJobSchemaDecisionReport.forbiddenMatches, []);

assert.equal(syntheticEventReplayPreviewHardeningPolicy.status, 'resolved');
assert.equal(syntheticEventReplayPreviewHardeningPolicy.specGapId, 'SPEC_GAP-1170');
assert.equal(syntheticEventReplayPreviewHardeningSafety.syntheticDataOnly, true);
assert.equal(syntheticEventReplayPreviewHardeningSafety.importOnlyPreviewHardened, true);
assert.equal(syntheticEventReplayPreviewHardeningSafety.phiSafeLabelsOnly, true);
assert.equal(syntheticEventReplayPreviewHardeningSafety.unknownInputsRedacted, true);
assert.equal(syntheticEventReplayPreviewHardeningSafety.createsDeadLetterRecords, false);
assert.equal(syntheticEventReplayPreviewHardeningSafety.createsReplayJobs, false);
assert.equal(syntheticEventReplayPreviewHardeningSafety.replaysEvents, false);
assert.equal(syntheticEventReplayPreviewHardeningSafety.advancesWorkflowFromEvents, false);
assert.equal(syntheticEventReplayPreviewHardeningSafety.performsDatabaseAccess, false);
assert.equal(syntheticEventReplayPreviewHardeningSafety.productBehaviorImplemented, false);

const hardenedReplayPreview = previewSyntheticEventReplayHardened({
  eventName: 'task.created',
  syntheticEventKey: 'event-db-smoke-task-created',
  deadLetterReasonLabel: 'validation_failure_label',
  replayIntentLabel: 'operator_review_only'
});
assert.equal(hardenedReplayPreview.ok, true);
assert.equal(hardenedReplayPreview.eventName, 'task.created');
assert.equal(hardenedReplayPreview.disabledBehaviorFlags.createsDeadLetterRecords, false);
assert.equal(hardenedReplayPreview.disabledBehaviorFlags.createsReplayJobs, false);
assert.equal(hardenedReplayPreview.disabledBehaviorFlags.replaysEvents, false);
assert.equal(hardenedReplayPreview.disabledBehaviorFlags.advancesWorkflowFromEvents, false);
assert.equal(hardenedReplayPreview.auditRef, 'not_persisted');
assert.equal(hardenedReplayPreview.permissions.enforcesRbac, false);

const unknownHardenedReplayPreview = previewSyntheticEventReplayHardened({
  eventName: 'patient Jane Doe MRN 123',
  syntheticEventKey: 'patient Jane Doe MRN 123'
});
assert.equal(unknownHardenedReplayPreview.ok, false);
assert.equal(unknownHardenedReplayPreview.eventName, 'unknown_event');
assert.equal(unknownHardenedReplayPreview.rawInputEchoed, false);
assert.equal(JSON.stringify(unknownHardenedReplayPreview).includes('Jane Doe'), false);
assert.equal(JSON.stringify(unknownHardenedReplayPreview).includes('MRN'), false);

const replayPreviewHardeningReport = buildSyntheticEventReplayPreviewHardeningReport();
assert.equal(validateSyntheticEventReplayPreviewHardening().ok, true);
assert.equal(replayPreviewHardeningReport.knownPreview.ok, true);
assert.equal(replayPreviewHardeningReport.unknownPreview.ok, false);
assert.deepEqual(replayPreviewHardeningReport.forbiddenMatches, []);

const resetEventSnapshot = resetSyntheticEventRuntimeStore();
assert.equal(resetEventSnapshot.catalogEventCount, 211);
assert.equal(resetEventSnapshot.eventRecords.length, 0);
assert.equal(syntheticEventRuntimeStore.readSnapshot().eventRecords.length, 0);

const eventSnapshotResponse = handleSyntheticEventRuntimeRequest({ action: 'read_event_snapshot' });
assert.equal(eventSnapshotResponse.auditRef, 'not_persisted');
assert.equal(eventSnapshotResponse.permissions.enforcesRbac, false);
assert.equal(eventSnapshotResponse.data.recordedEventCount, 0);
assert.equal(eventSnapshotResponse.data.disabledBehaviorFlags.emitsEvents, false);
assert.equal(eventSnapshotResponse.data.disabledBehaviorFlags.consumesEvents, false);
assert.equal(eventSnapshotResponse.data.disabledBehaviorFlags.persistsEventEnvelopes, false);
assert.equal(eventSnapshotResponse.data.disabledBehaviorFlags.performsWorkflowRouting, false);
assert.equal(eventSnapshotResponse.data.disabledBehaviorFlags.performsDatabaseAccess, false);
assert.equal(eventSnapshotResponse.data.disabledBehaviorFlags.callsExternalSystems, false);

const firstSyntheticRecord = handleSyntheticEventRuntimeRequest({
  action: 'record_synthetic_event',
  eventName: 'task.created',
  syntheticEventKey: 'synthetic-task-created-event',
  tenantLabel: 'synthetic_tenant_reference_site',
  actorRoleLabel: 'M04 workflow reviewer',
  correlationLabel: 'synthetic-workflow-correlation'
});
assert.equal(firstSyntheticRecord.errors.length, 0);
assert.equal(firstSyntheticRecord.data.recordedEventCount, 1);
assert.equal(firstSyntheticRecord.data.eventRecords[0].eventName, 'task.created');
assert.equal(firstSyntheticRecord.data.eventRecords[0].moduleId, 'M04');
assert.equal(firstSyntheticRecord.data.eventRecords[0].validationStatus, 'valid_catalog_event');
assert.equal(firstSyntheticRecord.data.eventRecords[0].emitted, false);
assert.equal(firstSyntheticRecord.data.eventRecords[0].consumed, false);
assert.equal(firstSyntheticRecord.data.eventRecords[0].persisted, false);
assert.equal(firstSyntheticRecord.data.eventRecords[0].routesWorkflow, false);

const repeatedSyntheticRecord = handleSyntheticEventRuntimeRequest({
  action: 'record_synthetic_event',
  eventName: 'task.created',
  syntheticEventKey: 'synthetic-task-created-event'
});
assert.equal(repeatedSyntheticRecord.errors.length, 0);
assert.equal(repeatedSyntheticRecord.data.recordedEventCount, 1);

const unknownSyntheticEvent = handleSyntheticEventRuntimeRequest({
  action: 'record_synthetic_event',
  eventName: 'patient Jane Doe MRN 123',
  syntheticEventKey: 'synthetic-unknown-event'
});
assert.equal(unknownSyntheticEvent.data, null);
assert.equal(unknownSyntheticEvent.errors[0].code, 'SYNTHETIC_EVENT_UNKNOWN_EVENT_NAME');
assert.equal(JSON.stringify(unknownSyntheticEvent).includes('Jane Doe'), false);
assert.equal(JSON.stringify(unknownSyntheticEvent).includes('MRN'), false);

const legacySyntheticEvent = handleSyntheticEventRuntimeRequest({
  action: 'record_synthetic_event',
  eventName: 'room.occupied',
  syntheticEventKey: 'synthetic-legacy-event'
});
assert.equal(legacySyntheticEvent.data, null);
assert.equal(legacySyntheticEvent.errors[0].code, 'SYNTHETIC_EVENT_LEGACY_ALIAS_NOT_RUNTIME');
assert.equal(JSON.stringify(legacySyntheticEvent).includes('room.occupied'), false);

const unsupportedSyntheticAction = handleSyntheticEventRuntimeRequest({
  action: 'emit_event',
  eventName: 'task.created',
  syntheticEventKey: 'synthetic-task-created-event'
});
assert.equal(unsupportedSyntheticAction.data, null);
assert.equal(unsupportedSyntheticAction.errors[0].code, 'SYNTHETIC_EVENT_UNSUPPORTED_ACTION');
assert.equal(JSON.stringify(unsupportedSyntheticAction).includes('emit_event'), false);

const eventRuntimeReportBeforeReset = buildSyntheticEventRuntimeReport();
assert.equal(eventRuntimeReportBeforeReset.validation.ok, true);
assert.equal(eventRuntimeReportBeforeReset.knownEventNameResponse.errors.length, 0);
assert.equal(eventRuntimeReportBeforeReset.unknownEventNameResponse.errors[0].code, 'SYNTHETIC_EVENT_UNKNOWN_EVENT_NAME');
assert.equal(syntheticEventRuntimeStore.readSnapshot().eventRecords.length, 1);

const syntheticRuntimeValidation = validateSyntheticEventRuntime();
assert.equal(syntheticRuntimeValidation.ok, true);
assert.equal(syntheticRuntimeValidation.catalogEventCount, 211);
assert.equal(syntheticRuntimeValidation.forbiddenExportNamesPresent.length, 0);
assert.equal(syntheticRuntimeValidation.eventBehaviorImplemented, false);
assert.equal(syntheticRuntimeValidation.productBehaviorImplemented, false);

const resetEventSnapshotAfterRuntime = handleSyntheticEventRuntimeRequest({ action: 'reset_synthetic_events' });
assert.equal(resetEventSnapshotAfterRuntime.data.recordedEventCount, 0);
assert.equal(syntheticEventRuntimeStore.readSnapshot().eventRecords.length, 0);

const envelopePreview = buildEventEnvelopePreview({
  eventName: 'rtls.ping.received',
  event_id: 'synthetic-event-label',
  event_type: 'rtls.ping.received',
  schema_version: '1.0.0',
  tenant_id: 'synthetic-tenant-label',
  occurred_at: 'synthetic-time-label',
  correlation_id: 'synthetic-correlation-label',
  payload: {}
});
assert.equal(envelopePreview.specGapId, 'SPEC_GAP-0066');
assert.equal(envelopePreview.eventName, 'rtls.ping.received');
assert.equal(envelopePreview.moduleId, 'M02');
assert.equal(envelopePreview.sideEffectFree, true);
assert.equal(envelopePreview.emitsEvents, false);
assert.equal(envelopePreview.persistsEventEnvelopes, false);
assert.equal(envelopePreview.productBehaviorImplemented, false);

const noisyEnvelopePreview = buildEventEnvelopePreview({
  eventName: 'patient Jane Doe MRN 123',
  schemaVersion: 'clinical note'
});
assert.equal(noisyEnvelopePreview.eventName, 'unknown_event');
assert.equal(noisyEnvelopePreview.moduleId, 'unknown_module');
assert(JSON.stringify(noisyEnvelopePreview).includes('Jane Doe') === false);
assert(JSON.stringify(noisyEnvelopePreview).includes('MRN') === false);
assert(JSON.stringify(noisyEnvelopePreview).includes('clinical note') === false);

assert.equal(eventProducerConsumerDescriptorHardening.specGapId, 'SPEC_GAP-0067');
assert.equal(eventProducerConsumerDescriptorHardening.status, 'resolved');
assert.equal(eventProducerConsumerDescriptorHardening.producerDescriptorCount, 211);
assert.equal(eventProducerConsumerDescriptorHardening.consumerDescriptorCount, 211);
assert.equal(eventProducerConsumerDescriptorHardening.metadataOnly, true);
assert.equal(eventProducerConsumerDescriptorHardening.publishesEvents, false);
assert.equal(eventProducerConsumerDescriptorHardening.subscribesToEvents, false);
assert.equal(eventProducerConsumerDescriptorHardening.handlesEvents, false);
assert.equal(eventProducerConsumerDescriptorHardening.productBehaviorImplemented, false);

const deadLetterReplayPreview = planEventDeadLetterReplayPreview({
  eventName: 'rtls.ping.received',
  replayIntentLabel: 'operator-review-only',
  replaySourceLabel: 'synthetic-source-label',
  deadLetterReasonLabel: 'validation-failure-label',
  validationFailureCategory: 'schema-version'
});
assert.equal(deadLetterReplayPreview.specGapId, 'SPEC_GAP-0068');
assert.equal(deadLetterReplayPreview.eventName, 'rtls.ping.received');
assert.equal(deadLetterReplayPreview.moduleId, 'M02');
assert.equal(deadLetterReplayPreview.operatorReviewRequired, true);
assert.equal(deadLetterReplayPreview.createsDeadLetterRecords, false);
assert.equal(deadLetterReplayPreview.createsReplayJobs, false);
assert.equal(deadLetterReplayPreview.replaysEvents, false);
assert.equal(deadLetterReplayPreview.productBehaviorImplemented, false);

const forbiddenRuntimeExports = [
  'emitEvent',
  'publishEvent',
  'subscribeToEvent',
  'consumeEvent',
  'routeEvent',
  'dispatchEvent',
  'persistEvent',
  'createDeadLetter',
  'createAuditProjection',
  'replayEvent',
  'advanceWorkflowFromEvent'
];
assert.deepEqual(eventRuntimePlanningContract.forbiddenRuntimeExports, forbiddenRuntimeExports);
for (const exportName of forbiddenRuntimeExports) {
  assert.equal(exportName in eventExports, false, `${exportName} must not be exported in phase 1`);
}

assert.equal(eventRuntimePhases.length, 4);
assert.equal(eventRuntimePhases[0].phaseId, 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING');
assert.equal(eventRuntimePhases[0].status, 'current');
assert.deepEqual(eventRuntimePhases[0].allowedSideEffectClasses, ['S0_METADATA_ONLY', 'S1_VALIDATION_ONLY']);
assert.equal(eventRuntimePhases[0].productBehaviorImplemented, false);
assert.equal(eventRuntimePhases[0].executableRuntimeImplemented, false);
assert(eventRuntimePhases.slice(1).every((phase) => phase.status === 'future_requires_spec_gap_decision'));
assert(eventRuntimePhases.slice(1).every((phase) => phase.allowedSideEffectClasses.length === 0));

assert.equal(eventSideEffectClasses.length, 6);
assert.equal(eventSideEffectClasses.find((entry) => entry.classId === 'S0_METADATA_ONLY')?.allowedInCurrentPhase, true);
assert.equal(eventSideEffectClasses.find((entry) => entry.classId === 'S1_VALIDATION_ONLY')?.allowedInCurrentPhase, true);
assert.equal(eventSideEffectClasses.find((entry) => entry.classId === 'S2_EVENT_EMISSION_OR_PUBLICATION')?.allowedInCurrentPhase, false);
assert.equal(eventSideEffectClasses.find((entry) => entry.classId === 'S3_EVENT_CONSUMPTION_OR_ROUTING')?.allowedInCurrentPhase, false);
assert.equal(eventSideEffectClasses.find((entry) => entry.classId === 'S4_EVENT_STORAGE_AUDIT_OR_DEAD_LETTER')?.allowedInCurrentPhase, false);
assert.equal(eventSideEffectClasses.find((entry) => entry.classId === 'S5_REPLAY_INTEGRATION_WORKFLOW_OR_WRITEBACK')?.allowedInCurrentPhase, false);
assert.equal(eventSideEffectClasses.filter((entry) => entry.allowedInCurrentPhase).length, 2);

assert.equal(eventRuntimeOwnership.length, 4);
assert.equal(eventRuntimeOwnership.find((entry) => entry.moduleId === 'M04')?.futureResponsibility, 'Workflow routing in a future phase.');
assert.equal(eventRuntimeOwnership.find((entry) => entry.moduleId === 'M25')?.futureResponsibility, 'Event-bus and integration middleware in a future phase.');
assert.equal(eventRuntimeOwnership.find((entry) => entry.moduleId === 'M26')?.futureResponsibility, 'Event-envelope, dead-letter, and audit storage in a future phase.');
assert.equal(eventRuntimeOwnership.find((entry) => entry.moduleId === 'M34')?.futureResponsibility, 'Replay and developer tooling in a future phase.');
assert(eventRuntimeOwnership.every((entry) => entry.currentPhaseResponsibility === 'static ownership metadata only'));

assert.equal(eventProducerRegistry.length, 211);
assert.equal(eventConsumerRegistry.length, 211);
const tenantCreatedProducer = eventProducerRegistry.find((entry) => entry.eventName === 'tenant.created');
assert.equal(tenantCreatedProducer?.moduleId, 'M00');
assert.equal(tenantCreatedProducer?.futureHandlingIntent, 'future_producer_metadata_only');
assert.equal(tenantCreatedProducer?.currentRuntimePhase, eventRuntimeCurrentPhase);
assert.equal(tenantCreatedProducer?.sideEffectClass, 'S0_METADATA_ONLY');
assert.equal(tenantCreatedProducer?.staticMetadataOnly, true);
assert.equal(tenantCreatedProducer?.publishesEvents, false);
assert.equal(tenantCreatedProducer?.persistsEvents, false);
assert.equal(tenantCreatedProducer?.routesEvents, false);
assert.equal(tenantCreatedProducer?.replaysEvents, false);
assert.equal(tenantCreatedProducer?.createsAuditProjection, false);
assert.equal(tenantCreatedProducer?.callsExternalServices, false);
assert.equal(tenantCreatedProducer?.productBehaviorImplemented, false);
assert(tenantCreatedProducer?.activationPrerequisites.some((entry) => entry.includes('future SPEC_GAP decision')));
assert(tenantCreatedProducer?.forbiddenUntilActivation.includes('emit events'));
assert(tenantCreatedProducer?.forbiddenUntilActivation.includes('write back to EHR or PM systems'));

const tenantCreatedConsumer = eventConsumerRegistry.find((entry) => entry.eventName === 'tenant.created');
assert.equal(tenantCreatedConsumer?.moduleId, 'M00');
assert.equal(tenantCreatedConsumer?.futureHandlingIntent, 'future_consumer_metadata_only');
assert.equal(tenantCreatedConsumer?.currentRuntimePhase, eventRuntimeCurrentPhase);
assert.equal(tenantCreatedConsumer?.sideEffectClass, 'S0_METADATA_ONLY');
assert.equal(tenantCreatedConsumer?.subscribesToEvents, false);
assert.equal(tenantCreatedConsumer?.handlesEvents, false);
assert.equal(tenantCreatedConsumer?.persistsEvents, false);
assert.equal(tenantCreatedConsumer?.routesEvents, false);
assert.equal(tenantCreatedConsumer?.replaysEvents, false);
assert.equal(tenantCreatedConsumer?.createsAuditProjection, false);
assert.equal(tenantCreatedConsumer?.callsExternalServices, false);
assert.equal(tenantCreatedConsumer?.productBehaviorImplemented, false);
assert(tenantCreatedConsumer?.forbiddenUntilActivation.includes('consume events'));
assert(tenantCreatedConsumer?.forbiddenUntilActivation.includes('advance workflows from events'));

assert.equal(canonicalEventNameResolutions.length, 4);
assert.deepEqual(
  canonicalEventNameResolutions.map((gap) => gap.specGapId),
  ['SPEC_GAP-0034', 'SPEC_GAP-0035', 'SPEC_GAP-0036', 'SPEC_GAP-0037']
);
assert.deepEqual(
  canonicalEventNameResolutions.find((gap) => gap.moduleId === 'M02')?.canonicalEventNames,
  [
    'rtls.ping.received',
    'rtls.signal.stale',
    'rtls.signal.restored',
    'location.semantic.updated',
    'staff.zone.changed',
    'room.state.changed',
    'asset.located',
    'asset.state.changed',
    'dwell.threshold.exceeded'
  ]
);
assert.deepEqual(
  canonicalEventNameResolutions.find((gap) => gap.moduleId === 'M14')?.canonicalEventNames,
  [
    'infection.screen.completed',
    'direct.rooming.required',
    'cleaning.task.created',
    'cleaning.task.completed',
    'cleaning.contact_time.completed',
    'room.clean.verified',
    'ppe.stock.low',
    'exposure.window.created',
    'exposure.investigation.started'
  ]
);
assert.deepEqual(
  canonicalEventNameResolutions.find((gap) => gap.moduleId === 'M15')?.canonicalEventNames,
  [
    'careprogram.candidate.created',
    'careprogram.consent.required',
    'careprogram.consent.obtained',
    'careprogram.enrollment.completed',
    'careplan.approved',
    'monthly.period.opened',
    'careactivity.logged',
    'monthly.period.threshold.met',
    'careprogram.billing.ready',
    'tcm.discharge.detected',
    'tcm.contact.attempted',
    'tcm.contact.completed',
    'careprogram.duplicatebilling.review.required',
    'careprogram.state.changed',
    'careprogram.exception.detected',
    'careprogram.approval.required'
  ]
);
assert.deepEqual(
  canonicalEventNameResolutions.find((gap) => gap.moduleId === 'M23')?.canonicalEventNames,
  [
    'ai.task.requested',
    'ai.invocation.started',
    'ai.context.built',
    'ai.output.generated',
    'ai.review.required',
    'ai.output.approved',
    'ai.output.rejected',
    'ai.action.approval.required',
    'ai.tool.call.requested',
    'ai.tool.call.completed',
    'prompt.version.changed',
    'model.drift.detected',
    'model.evaluation.failed',
    'ai.safety.blocked',
    'ai.state.changed'
  ]
);
assert.equal(legacyEventAliasPolicy.legacyAliasesDocumentationOnly, true);
assert.equal(legacyEventAliasPolicy.newRuntimeMayEmitLegacyAliases, false);
assert.equal(legacyEventAliasPolicy.newRuntimeMayConsumeLegacyAliases, false);
assert.equal(legacyEventAliasPolicy.dualEmissionAllowed, false);
assert.equal(legacyEventAliasPolicy.eventBehaviorImplemented, false);
assert(legacyEventAliasPolicy.legacyAliasesByModule.M14.includes('room.cleaning_required'));

const tenantCreatedSchema = getEventSchema('tenant.created');
assert.equal(tenantCreatedSchema?.eventName, 'tenant.created');
assert.equal(tenantCreatedSchema?.moduleId, 'M00');
assert.equal(tenantCreatedSchema?.jsonSchema.properties.event_type.const, 'tenant.created');
assert.deepEqual(tenantCreatedSchema?.jsonSchema.required, [
  'event_id',
  'event_type',
  'schema_version',
  'tenant_id',
  'occurred_at',
  'correlation_id',
  'payload'
]);
assert.equal(getEventSchema('unknown.event'), undefined);
assert.equal(getEventSchemasForModule('M07').length, 6);
assert.deepEqual(getEventSchemasForModule('UNKNOWN'), []);

const report = buildEventContractReadinessReport();
assert.equal(report.sourceHealth.generatedSpecGaps, 0);
assert.equal(report.sourceHealth.productBehaviorImplemented, false);
assert.equal(report.readiness.eventCatalogEventCount, 211);
assert.equal(report.boundary.status, 'side_effect_free_runtime_validator_only');
assert.equal(report.runtimePlanning.currentPhase, 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING');
assert.equal(report.runtimePlanning.validEventsProduceRuntimeSideEffects, false);
assert.equal(report.runtimePlanning.invalidEventsProduceRuntimeSideEffects, false);
assert.equal(report.producerRegistry.length, 211);
assert.equal(report.consumerRegistry.length, 211);
assert.equal(report.runtimeOwnership.length, 4);
assert.equal(report.safety.validatesPayloads, true);

function validEnvelope(overrides = {}) {
  return {
    event_id: '00000000-0000-4000-8000-000000000001',
    event_type: 'tenant.created',
    schema_version: '1.1.0',
    tenant_id: '00000000-0000-4000-8000-000000000002',
    site_id: null,
    actor: { type: 'system' },
    subject: { type: 'tenant' },
    occurred_at: '2026-05-17T00:00:00.000Z',
    correlation_id: '00000000-0000-4000-8000-000000000003',
    causation_id: null,
    source_system: 'aura-contract-smoke',
    confidence: 1,
    idempotency_key: 'contract-smoke-idempotency-key',
    payload: {
      id: '00000000-0000-4000-8000-000000000004',
      status: 'synthetic-ready'
    },
    ...overrides
  };
}

function codes(result) {
  return result.errors.map((error) => error.code);
}

const validResult = validateEventEnvelope(validEnvelope());
assert.equal(validResult.ok, true);
assert.equal(validResult.errorCount, 0);
assert.equal(validResult.eventName, 'tenant.created');
assert.equal(validResult.schemaVersion, '1.1.0');
assert.equal(validResult.safety.phiSafe, true);
assert.equal(validResult.safety.includesRawPayloadValues, false);
assert.equal(validResult.safety.sideEffectFree, true);
assert.equal(validResult.safety.createsAuditRecords, false);
assert.equal(validResult.safety.createsDeadLetterRecords, false);
assert.equal(validResult.safety.storesEventEnvelopes, false);
assert.equal(validResult.safety.routesDownstream, false);
assert.equal(validResult.safety.emitsEvents, false);
assert.equal(validResult.safety.consumesEvents, false);

const unknownResult = validateEventEnvelope(validEnvelope({ event_type: 'not.cataloged.event' }));
assert.equal(unknownResult.ok, false);
assert.deepEqual(codes(unknownResult), ['UNKNOWN_EVENT_TYPE']);
assert.equal(JSON.stringify(unknownResult).includes('synthetic-ready'), false);

const legacyAliasResult = validateEventEnvelope(validEnvelope({ event_type: 'room.occupied' }));
assert.equal(legacyAliasResult.ok, false);
assert.deepEqual(codes(legacyAliasResult), ['LEGACY_ALIAS_NOT_RUNTIME']);
assert.equal(legacyAliasResult.errors[0].moduleId, 'M02');
assert(legacyAliasResult.errors[0].canonicalEventNames.includes('room.state.changed'));
assert.equal(JSON.stringify(legacyAliasResult).includes('synthetic-ready'), false);

const missingVersion = validEnvelope();
delete missingVersion.schema_version;
const missingVersionResult = validateEventEnvelope(missingVersion);
assert.equal(missingVersionResult.ok, false);
assert(codes(missingVersionResult).includes('SCHEMA_VERSION_MISSING'));
assert(missingVersionResult.errors.find((error) => error.code === 'SCHEMA_VERSION_MISSING')?.supportedSchemaVersions.includes('1.1.0'));

const unsupportedVersionResult = validateEventEnvelope(validEnvelope({ schema_version: '9.9.9' }));
assert.equal(unsupportedVersionResult.ok, false);
assert(codes(unsupportedVersionResult).includes('SCHEMA_VERSION_UNSUPPORTED'));
assert.equal(unsupportedVersionResult.errors.find((error) => error.code === 'SCHEMA_VERSION_UNSUPPORTED')?.expectedSchemaVersion, '1.1.0');

const missingFieldsEnvelope = validEnvelope({ payload: { id: '00000000-0000-4000-8000-000000000004' } });
delete missingFieldsEnvelope.tenant_id;
const missingFieldsResult = validateEventEnvelope(missingFieldsEnvelope);
assert.equal(missingFieldsResult.ok, false);
assert(missingFieldsResult.errors.some((error) => error.code === 'REQUIRED_FIELD_MISSING' && error.fieldPath === '$.tenant_id'));
assert(missingFieldsResult.errors.some((error) => error.code === 'REQUIRED_FIELD_MISSING' && error.fieldPath === '$.payload.status'));

const typeMismatchResult = validateEventEnvelope(
  validEnvelope({
    tenant_id: 123,
    payload: {
      id: '00000000-0000-4000-8000-000000000004',
      status: 123
    }
  })
);
assert.equal(typeMismatchResult.ok, false);
assert(typeMismatchResult.errors.some((error) => error.code === 'FIELD_TYPE_MISMATCH' && error.fieldPath === '$.tenant_id'));
assert(typeMismatchResult.errors.some((error) => error.code === 'FIELD_TYPE_MISMATCH' && error.fieldPath === '$.payload.status'));
assert.equal(JSON.stringify(typeMismatchResult).includes('00000000-0000-4000-8000-000000000004'), false);

const extraFieldResult = validateEventEnvelope(
  validEnvelope({
    unexpectedEnvelopeField: 'do-not-return-me',
    payload: {
      id: '00000000-0000-4000-8000-000000000004',
      status: 'synthetic-ready',
      unexpectedPayloadField: 'do-not-return-me'
    }
  })
);
assert.equal(extraFieldResult.ok, false);
assert(extraFieldResult.errors.some((error) => error.code === 'EXTRA_FIELD_NOT_ALLOWED' && error.fieldPath === '$.unexpectedEnvelopeField'));
assert(extraFieldResult.errors.some((error) => error.code === 'EXTRA_FIELD_NOT_ALLOWED' && error.fieldPath === '$.payload.unexpectedPayloadField'));
assert.equal(JSON.stringify(extraFieldResult).includes('do-not-return-me'), false);

const validation = validateEventContractReadiness();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.equal(validation.eventCatalogEventCount, 211);
assert.equal(validation.moduleCount, 36);
assert.deepEqual(validation.openEventNameDivergenceGaps, []);
assert.deepEqual(validation.resolvedEventNameDivergenceGaps, [
  'SPEC_GAP-0034',
  'SPEC_GAP-0035',
  'SPEC_GAP-0036',
  'SPEC_GAP-0037'
]);
assert.equal(validation.payloadSchemasPresent, true);
assert.equal(validation.payloadValidationImplemented, true);
assert.equal(validation.payloadValidationSideEffectFree, true);
assert.equal(validation.validationErrorOutputPhiSafe, true);
assert.equal(validation.currentRuntimePhase, 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING');
assert.deepEqual(validation.allowedSideEffectClasses, ['S0_METADATA_ONLY', 'S1_VALIDATION_ONLY']);
assert.equal(validation.validEventsProduceRuntimeSideEffects, false);
assert.equal(validation.invalidEventsProduceRuntimeSideEffects, false);
assert.equal(validation.executableEventRuntimeRequiresFutureSpecGapDecision, true);
assert.equal(validation.activationPolicySpecGapId, 'SPEC_GAP-0065');
assert.equal(validation.eventBehaviorImplemented, false);
assert.equal(validation.productBehaviorImplemented, false);
assert.equal(validation.boundaryStatus, 'side_effect_free_runtime_validator_only');

console.log('AURA event contract readiness smoke checks passed');
