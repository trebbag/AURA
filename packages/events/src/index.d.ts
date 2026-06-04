import type { EventName, ModuleId } from '../../contracts/src/index.d.ts';

export interface EventSchemaSummary {
  eventName: EventName;
  moduleId: ModuleId;
  schemaVersion: string;
  requiredEnvelopeFields: readonly string[];
  payloadFields: readonly string[];
  jsonSchemaRequiredFields: readonly string[];
  eventTypeConst: EventName;
  contractStatus: string;
  producers: readonly string[];
  consumers: readonly string[];
}

export interface EventSchemaContract {
  eventName: EventName;
  moduleId: ModuleId;
  schemaVersion: string;
  jsonSchema: Readonly<Record<string, unknown>>;
  payloadShape: Readonly<Record<string, unknown>>;
}

export interface CanonicalEventNameResolution {
  specGapId: 'SPEC_GAP-0034' | 'SPEC_GAP-0035' | 'SPEC_GAP-0036' | 'SPEC_GAP-0037';
  moduleId: 'M02' | 'M14' | 'M15' | 'M23';
  status: 'resolved';
  recommendedOption: 'option-1';
  canonicalEventNames: readonly EventName[];
}

export interface LegacyEventAliasPolicy {
  decision: 'docs/decisions/2026-05-17-event-name-canonicalization.md';
  canonicalNamingSource: 'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json';
  legacyAliasesDocumentationOnly: true;
  newRuntimeMayEmitLegacyAliases: false;
  newRuntimeMayConsumeLegacyAliases: false;
  dualEmissionAllowed: false;
  auditLegacyEventTypeMetadataOnly: true;
  migrationAdapterImplemented: false;
  eventBehaviorImplemented: false;
  legacyAliasesByModule: Readonly<Record<'M02' | 'M14' | 'M15' | 'M23', readonly string[]>>;
}

export type SyntheticEventRuntimeAction = 'read_event_snapshot' | 'record_synthetic_event' | 'reset_synthetic_events';

export interface SyntheticEventRuntimeRequest {
  action?: SyntheticEventRuntimeAction | string;
  eventName?: EventName | string;
  syntheticEventKey?: string;
  requestId?: string;
  tenantLabel?: string;
  actorRoleLabel?: string;
  correlationLabel?: string;
}

export interface SyntheticEventRuntimeRecord {
  syntheticEventKey: string;
  eventName: EventName;
  moduleId: ModuleId;
  schemaVersion: string;
  validationStatus: 'valid_catalog_event' | 'invalid_catalog_event';
  sourceLabels: readonly string[];
  emitted: false;
  consumed: false;
  persisted: false;
  createsDeadLetter: false;
  replaysEvent: false;
  routesWorkflow: false;
  productBehaviorImplemented: false;
}

export interface SyntheticEventRuntimeSnapshot {
  version: number;
  storeScope: 'import_only_synthetic_event_runtime';
  storeType: 'process_local_in_memory_synthetic_event_store';
  catalogEventCount: number;
  eventRecords: readonly SyntheticEventRuntimeRecord[];
}

export interface SyntheticRuntimeError {
  code: string;
  fieldPath: string;
  message: string;
  moduleId?: ModuleId | string;
  rawValueEchoed: false;
}

export interface SyntheticEventRuntimeEnvelope {
  requestId: string;
  tenantId: string;
  data: null | Readonly<{
    moduleId: 'M25';
    runtimeName: string;
    actionLabel: string;
    storeScope: SyntheticEventRuntimeSnapshot['storeScope'];
    storeType: SyntheticEventRuntimeSnapshot['storeType'];
    catalogEventCount: number;
    recordedEventCount: number;
    eventRecords: readonly SyntheticEventRuntimeRecord[];
    sourceLabels: readonly string[];
    disabledBehaviorFlags: Readonly<Record<string, false>>;
  }>;
  warnings: readonly Readonly<{ code: string; message: string }>[];
  errors: readonly SyntheticRuntimeError[];
  auditRef: 'not_persisted';
  permissions: Readonly<{
    mode: 'visible_role_scaffolding_only';
    enforcesRbac: false;
    actorRoleLabel: string;
  }>;
}

export interface EventContractReadinessReport {
  sourceHealth: {
    generatedSpecGaps: number;
    productBehaviorImplemented: boolean;
  };
  readiness: typeof eventPayloadReadinessContract;
  boundary: typeof eventPayloadValidationBoundary;
  canonicalEventNameResolutions: readonly CanonicalEventNameResolution[];
  eventValidationContract: typeof eventValidationContract;
  runtimePlanning: typeof eventRuntimePlanningContract;
  activationPrerequisitePolicy: typeof eventRuntimeActivationPrerequisitePolicy;
  envelopePreviewContract: Readonly<Record<string, unknown>>;
  producerConsumerDescriptorHardening: typeof eventProducerConsumerDescriptorHardening;
  deadLetterReplayPreviewPolicy: Readonly<Record<string, unknown>>;
  runtimePhases: typeof eventRuntimePhases;
  sideEffectClasses: typeof eventSideEffectClasses;
  producerRegistry: typeof eventProducerRegistry;
  consumerRegistry: typeof eventConsumerRegistry;
  runtimeOwnership: typeof eventRuntimeOwnership;
  legacyEventAliasPolicy: LegacyEventAliasPolicy;
  syntheticEventRuntime: ReturnType<typeof buildSyntheticEventRuntimeReport>;
  syntheticEventEnvelopeDbSchemaDecision: Readonly<Record<string, unknown>>;
  syntheticEventEnvelopeSqlMigrationDecision: Readonly<Record<string, unknown>>;
  safety: typeof eventContractSafety;
}

export type EventRuntimePhaseId =
  | 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING'
  | 'PHASE_2_STORAGE_AUDIT_DEAD_LETTER_POLICY'
  | 'PHASE_3_EVENT_BUS_MIDDLEWARE_AND_IDEMPOTENCY'
  | 'PHASE_4_WORKFLOW_ROUTING_AND_REPLAY';

export type EventSideEffectClassId =
  | 'S0_METADATA_ONLY'
  | 'S1_VALIDATION_ONLY'
  | 'S2_EVENT_EMISSION_OR_PUBLICATION'
  | 'S3_EVENT_CONSUMPTION_OR_ROUTING'
  | 'S4_EVENT_STORAGE_AUDIT_OR_DEAD_LETTER'
  | 'S5_REPLAY_INTEGRATION_WORKFLOW_OR_WRITEBACK';

export interface EventRuntimePhase {
  phaseId: EventRuntimePhaseId;
  status: 'current' | 'future_requires_spec_gap_decision';
  allowedSideEffectClasses: readonly EventSideEffectClassId[];
  productBehaviorImplemented: false;
  executableRuntimeImplemented: false;
}

export interface EventSideEffectClass {
  classId: EventSideEffectClassId;
  status: 'allowed_current_phase' | 'forbidden_until_future_spec_gap_decision';
  description: string;
  allowedInCurrentPhase: boolean;
  runtimeSideEffects: boolean;
}

export interface EventRuntimeOwnership {
  moduleId: 'M04' | 'M25' | 'M26' | 'M34';
  moduleName: string;
  futureResponsibility: string;
  currentPhaseResponsibility: 'static ownership metadata only';
  forbiddenUntilActivation: readonly string[];
}

export interface EventProducerMetadata {
  eventName: EventName;
  moduleId: ModuleId;
  schemaVersion: string;
  futureEventTypes: readonly EventName[];
  futureProducers: readonly string[];
  futureHandlingIntent: 'future_producer_metadata_only';
  activationPrerequisites: readonly string[];
  forbiddenUntilActivation: readonly string[];
  currentRuntimePhase: 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING';
  sideEffectClass: 'S0_METADATA_ONLY';
  staticMetadataOnly: true;
  publishesEvents: false;
  subscribesToEvents: false;
  handlesEvents: false;
  persistsEvents: false;
  routesEvents: false;
  replaysEvents: false;
  createsAuditProjection: false;
  callsExternalServices: false;
  productBehaviorImplemented: false;
}

export interface EventConsumerMetadata {
  eventName: EventName;
  moduleId: ModuleId;
  schemaVersion: string;
  futureEventTypes: readonly EventName[];
  futureConsumers: readonly string[];
  futureHandlingIntent: 'future_consumer_metadata_only';
  activationPrerequisites: readonly string[];
  forbiddenUntilActivation: readonly string[];
  currentRuntimePhase: 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING';
  sideEffectClass: 'S0_METADATA_ONLY';
  staticMetadataOnly: true;
  publishesEvents: false;
  subscribesToEvents: false;
  handlesEvents: false;
  persistsEvents: false;
  routesEvents: false;
  replaysEvents: false;
  createsAuditProjection: false;
  callsExternalServices: false;
  productBehaviorImplemented: false;
}

export type EventValidationErrorCode =
  | 'EVENT_ENVELOPE_NOT_OBJECT'
  | 'UNKNOWN_EVENT_TYPE'
  | 'LEGACY_ALIAS_NOT_RUNTIME'
  | 'SCHEMA_VERSION_MISSING'
  | 'SCHEMA_VERSION_UNSUPPORTED'
  | 'REQUIRED_FIELD_MISSING'
  | 'FIELD_TYPE_MISMATCH'
  | 'EXTRA_FIELD_NOT_ALLOWED';

export interface EventValidationError {
  code: EventValidationErrorCode;
  fieldPath: string;
  expectedTypes?: readonly string[];
  receivedType?: string;
  supportedSchemaVersions?: readonly string[];
  expectedSchemaVersion?: string;
  moduleId?: ModuleId;
  canonicalEventNames?: readonly EventName[];
  guidance?: string;
}

export interface EventValidationResult {
  ok: boolean;
  eventName?: EventName;
  schemaVersion?: string;
  supportedSchemaVersions: readonly string[];
  errorCount: number;
  errors: readonly EventValidationError[];
  safety: Readonly<{
    phiSafe: true;
    includesRawPayloadValues: false;
    sideEffectFree: true;
    throwsByDefault: false;
    createsAuditRecords: false;
    createsDeadLetterRecords: false;
    storesEventEnvelopes: false;
    createsWorkflowTasks: false;
    createsReplayFixtures: false;
    routesDownstream: false;
    emitsEvents: false;
    consumesEvents: false;
    productBehaviorImplemented: false;
  }>;
}

export declare const eventContractSafety: Readonly<Record<string, boolean>>;
export declare const canonicalEventNameResolutions: readonly CanonicalEventNameResolution[];
export declare const eventRuntimeCurrentPhase: 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING';
export declare const eventRuntimeActivationPrerequisitePolicy: Readonly<Record<string, unknown>>;
export declare const syntheticEventRuntimePolicy: Readonly<Record<string, unknown>>;
export declare const syntheticEventRuntimeStore: Readonly<{
  storeScope: 'import_only_synthetic_event_runtime';
  storeType: 'process_local_in_memory_synthetic_event_store';
  readSnapshot: () => SyntheticEventRuntimeSnapshot;
  reset: typeof resetSyntheticEventRuntimeStore;
}>;
export declare const eventRuntimePhases: readonly EventRuntimePhase[];
export declare const eventSideEffectClasses: readonly EventSideEffectClass[];
export declare const eventRuntimeOwnership: readonly EventRuntimeOwnership[];
export declare const eventProducerRegistry: readonly EventProducerMetadata[];
export declare const eventConsumerRegistry: readonly EventConsumerMetadata[];
export declare const eventProducerConsumerDescriptorHardening: Readonly<Record<string, unknown>>;
export declare const eventRuntimePlanningContract: Readonly<{
  specGapId: 'SPEC_GAP-0041';
  status: 'resolved';
  selectedOption: 'option-1';
  currentPhase: 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING';
  allowedSideEffectClasses: readonly ['S0_METADATA_ONLY', 'S1_VALIDATION_ONLY'];
  validEventsProduceRuntimeSideEffects: false;
  invalidEventsProduceRuntimeSideEffects: false;
  invalidEventsGovernedBySpecGap: 'SPEC_GAP-0040';
  legacyAliasesRejectedAtRuntime: true;
  executableEventRuntimeRequiresFutureSpecGapDecision: true;
  futureDecisionMustCover: readonly string[];
  forbiddenRuntimeExports: readonly [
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
  forbiddenRuntimeBehaviors: readonly string[];
  runtimePhases: readonly EventRuntimePhase[];
  sideEffectClasses: readonly EventSideEffectClass[];
  ownership: readonly EventRuntimeOwnership[];
  producerRegistryEventCount: number;
  consumerRegistryEventCount: number;
  staticMetadataOnly: true;
  productBehaviorImplemented: false;
}>;
export declare const eventValidationContract: Readonly<{
  specGapId: 'SPEC_GAP-0040';
  status: 'resolved';
  implementation: 'side_effect_free_package_helper';
  helperName: 'validateEventEnvelope';
  supportedSchemaVersions: readonly string[];
  errorCodes: readonly EventValidationErrorCode[];
  outputPhiSafe: true;
  includesRawPayloadValues: false;
  throwsByDefault: false;
  createsAuditRecords: false;
  createsDeadLetterRecords: false;
  storesEventEnvelopes: false;
  createsWorkflowTasks: false;
  createsReplayFixtures: false;
  routesDownstream: false;
  migratesLegacyAliases: false;
  emitsEvents: false;
  consumesEvents: false;
  productBehaviorImplemented: false;
}>;
export declare const legacyEventAliasPolicy: LegacyEventAliasPolicy;
export declare const eventSchemaSummaries: readonly EventSchemaSummary[];
export declare const eventSchemasByName: Partial<Record<EventName, EventSchemaContract>>;
export declare const eventPayloadReadinessContract: Readonly<{
  source: 'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json';
  generatedContractEventCount: number;
  eventCatalogEventCount: number;
  moduleCount: number;
  eventsMissingJsonSchema: readonly EventName[];
  eventsMissingPayloadShape: readonly EventName[];
  eventsMissingEnvelope: readonly EventName[];
  eventsMissingEventTypeConst: readonly EventName[];
  eventsWithMismatchedEventTypeConst: readonly EventName[];
  openEventNameDivergenceGaps: readonly [];
  resolvedEventNameDivergenceGaps: readonly ['SPEC_GAP-0034', 'SPEC_GAP-0035', 'SPEC_GAP-0036', 'SPEC_GAP-0037'];
  payloadSchemasPresent: true;
  eventNameDivergencesResolved: true;
  canonicalEventAliasesDocumentationOnly: true;
  payloadValidationImplemented: true;
  payloadValidationSideEffectFree: true;
  validationErrorOutputPhiSafe: true;
  eventBehaviorImplemented: false;
  productBehaviorImplemented: false;
}>;
export declare const eventPayloadValidationBoundary: Readonly<{
  status: 'side_effect_free_runtime_validator_only';
  reason: string;
  safeFallback: string;
  openSpecGaps: readonly [];
  resolvedSpecGaps: readonly ['SPEC_GAP-0034', 'SPEC_GAP-0035', 'SPEC_GAP-0036', 'SPEC_GAP-0037', 'SPEC_GAP-0040'];
  payloadValidationImplemented: true;
  payloadValidationSideEffectFree: true;
  validationErrorOutputPhiSafe: true;
  throwsByDefault: false;
  productBehaviorImplemented: false;
}>;
export declare function getEventSchema(eventName: EventName | string): EventSchemaContract | undefined;
export declare function getEventSchemasForModule(moduleId: ModuleId | string): readonly EventSchemaSummary[];
export declare function buildEventEnvelopePreview(input?: Readonly<Record<string, unknown>>): Readonly<Record<string, unknown>>;
export declare function planEventDeadLetterReplayPreview(input?: Readonly<Record<string, unknown>>): Readonly<Record<string, unknown>>;
export declare function handleSyntheticEventRuntimeRequest(request?: SyntheticEventRuntimeRequest): SyntheticEventRuntimeEnvelope;
export declare function resetSyntheticEventRuntimeStore(): SyntheticEventRuntimeSnapshot;
export declare function buildSyntheticEventRuntimeReport(): Readonly<{
  policy: typeof syntheticEventRuntimePolicy;
  snapshot: SyntheticEventRuntimeSnapshot;
  validation: ReturnType<typeof validateSyntheticEventRuntime>;
  knownEventNameResponse: SyntheticEventRuntimeEnvelope;
  unknownEventNameResponse: SyntheticEventRuntimeEnvelope;
}>;
export declare function validateSyntheticEventRuntime(): Readonly<{
  ok: boolean;
  errors: readonly string[];
  specGapId: unknown;
  catalogEventCount: number;
  recordedEventCount: number;
  importOnlyRuntimeImplemented: unknown;
  forbiddenExportNamesPresent: readonly string[];
  eventBehaviorImplemented: false;
  productBehaviorImplemented: false;
}>;
export declare const syntheticEventEnvelopeDbSchemaDecisionPolicy: Readonly<Record<string, unknown>>;
export declare const syntheticEventEnvelopeDbSchemaDecisionSafety: Readonly<Record<string, boolean>>;
export declare const syntheticEventEnvelopeDbSchemaDecisionMatrix: readonly Readonly<Record<string, unknown>>[];
export declare function buildSyntheticEventEnvelopeDbSchemaDecisionReport(): Readonly<Record<string, unknown>>;
export declare function validateSyntheticEventEnvelopeDbSchemaDecision(): Readonly<Record<string, unknown>>;
export declare const syntheticEventEnvelopeSqlMigrationDecisionPolicy: Readonly<Record<string, unknown>>;
export declare const syntheticEventEnvelopeSqlMigrationDecisionSafety: Readonly<Record<string, boolean>>;
export declare function buildSyntheticEventEnvelopeSqlMigrationDecisionReport(): Readonly<Record<string, unknown>>;
export declare function validateSyntheticEventEnvelopeSqlMigrationDecision(): Readonly<Record<string, unknown>>;
export declare const syntheticEventDeadLetterPersistenceDecisionPolicy: Readonly<Record<string, unknown>>;
export declare const syntheticEventDeadLetterPersistenceDecisionSafety: Readonly<Record<string, boolean>>;
export declare const syntheticEventDeadLetterPersistenceDecisionMatrix: readonly Readonly<Record<string, unknown>>[];
export declare function buildSyntheticEventDeadLetterPersistenceDecisionReport(): Readonly<Record<string, unknown>>;
export declare function validateSyntheticEventDeadLetterPersistenceDecision(): Readonly<Record<string, unknown>>;
export declare const syntheticEventReplayJobSchemaDecisionPolicy: Readonly<Record<string, unknown>>;
export declare const syntheticEventReplayJobSchemaDecisionSafety: Readonly<Record<string, boolean>>;
export declare const syntheticEventReplayJobSchemaDecisionMatrix: readonly Readonly<Record<string, unknown>>[];
export declare function buildSyntheticEventReplayJobSchemaDecisionReport(): Readonly<Record<string, unknown>>;
export declare function validateSyntheticEventReplayJobSchemaDecision(): Readonly<Record<string, unknown>>;
export declare const syntheticEventReplayPreviewHardeningPolicy: Readonly<Record<string, unknown>>;
export declare const syntheticEventReplayPreviewHardeningSafety: Readonly<Record<string, boolean>>;
export declare function previewSyntheticEventReplayHardened(input?: Readonly<Record<string, unknown>>): Readonly<Record<string, unknown>>;
export declare function buildSyntheticEventReplayPreviewHardeningReport(): Readonly<Record<string, unknown>>;
export declare function validateSyntheticEventReplayPreviewHardening(): Readonly<Record<string, unknown>>;
export declare function validateEventEnvelope(envelope: unknown): EventValidationResult;
export declare function buildEventContractReadinessReport(): EventContractReadinessReport;
export declare function validateEventContractReadiness(): Readonly<{
  ok: boolean;
  generatedSpecGaps: number;
  eventCatalogEventCount: number;
  moduleCount: number;
  openEventNameDivergenceGaps: readonly [];
  resolvedEventNameDivergenceGaps: readonly ['SPEC_GAP-0034', 'SPEC_GAP-0035', 'SPEC_GAP-0036', 'SPEC_GAP-0037'];
  payloadSchemasPresent: true;
  payloadValidationImplemented: true;
  payloadValidationSideEffectFree: true;
  validationErrorOutputPhiSafe: true;
  currentRuntimePhase: 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING';
  allowedSideEffectClasses: readonly ['S0_METADATA_ONLY', 'S1_VALIDATION_ONLY'];
  validEventsProduceRuntimeSideEffects: false;
  invalidEventsProduceRuntimeSideEffects: false;
  executableEventRuntimeRequiresFutureSpecGapDecision: true;
  activationPolicySpecGapId: unknown;
  eventBehaviorImplemented: false;
  productBehaviorImplemented: false;
  boundaryStatus: 'side_effect_free_runtime_validator_only';
}>;
declare const defaultExport: Readonly<{
  buildEventContractReadinessReport: typeof buildEventContractReadinessReport;
  canonicalEventNameResolutions: typeof canonicalEventNameResolutions;
  eventContractSafety: typeof eventContractSafety;
  eventPayloadReadinessContract: typeof eventPayloadReadinessContract;
  eventPayloadValidationBoundary: typeof eventPayloadValidationBoundary;
  eventProducerRegistry: typeof eventProducerRegistry;
  eventProducerConsumerDescriptorHardening: typeof eventProducerConsumerDescriptorHardening;
  eventRuntimeActivationPrerequisitePolicy: typeof eventRuntimeActivationPrerequisitePolicy;
  eventRuntimeCurrentPhase: typeof eventRuntimeCurrentPhase;
  eventRuntimeOwnership: typeof eventRuntimeOwnership;
  eventRuntimePhases: typeof eventRuntimePhases;
  eventRuntimePlanningContract: typeof eventRuntimePlanningContract;
  eventSchemaSummaries: typeof eventSchemaSummaries;
  eventSchemasByName: typeof eventSchemasByName;
  eventSideEffectClasses: typeof eventSideEffectClasses;
  eventConsumerRegistry: typeof eventConsumerRegistry;
  eventValidationContract: typeof eventValidationContract;
  getEventSchema: typeof getEventSchema;
  getEventSchemasForModule: typeof getEventSchemasForModule;
  buildEventEnvelopePreview: typeof buildEventEnvelopePreview;
  legacyEventAliasPolicy: typeof legacyEventAliasPolicy;
  planEventDeadLetterReplayPreview: typeof planEventDeadLetterReplayPreview;
  syntheticEventRuntimePolicy: typeof syntheticEventRuntimePolicy;
  syntheticEventRuntimeStore: typeof syntheticEventRuntimeStore;
  handleSyntheticEventRuntimeRequest: typeof handleSyntheticEventRuntimeRequest;
  resetSyntheticEventRuntimeStore: typeof resetSyntheticEventRuntimeStore;
  buildSyntheticEventRuntimeReport: typeof buildSyntheticEventRuntimeReport;
  validateSyntheticEventRuntime: typeof validateSyntheticEventRuntime;
  syntheticEventEnvelopeDbSchemaDecisionPolicy: typeof syntheticEventEnvelopeDbSchemaDecisionPolicy;
  syntheticEventEnvelopeDbSchemaDecisionSafety: typeof syntheticEventEnvelopeDbSchemaDecisionSafety;
  syntheticEventEnvelopeDbSchemaDecisionMatrix: typeof syntheticEventEnvelopeDbSchemaDecisionMatrix;
  buildSyntheticEventEnvelopeDbSchemaDecisionReport: typeof buildSyntheticEventEnvelopeDbSchemaDecisionReport;
  validateSyntheticEventEnvelopeDbSchemaDecision: typeof validateSyntheticEventEnvelopeDbSchemaDecision;
  syntheticEventEnvelopeSqlMigrationDecisionPolicy: typeof syntheticEventEnvelopeSqlMigrationDecisionPolicy;
  syntheticEventEnvelopeSqlMigrationDecisionSafety: typeof syntheticEventEnvelopeSqlMigrationDecisionSafety;
  buildSyntheticEventEnvelopeSqlMigrationDecisionReport: typeof buildSyntheticEventEnvelopeSqlMigrationDecisionReport;
  validateSyntheticEventEnvelopeSqlMigrationDecision: typeof validateSyntheticEventEnvelopeSqlMigrationDecision;
  syntheticEventDeadLetterPersistenceDecisionPolicy: typeof syntheticEventDeadLetterPersistenceDecisionPolicy;
  syntheticEventDeadLetterPersistenceDecisionSafety: typeof syntheticEventDeadLetterPersistenceDecisionSafety;
  syntheticEventDeadLetterPersistenceDecisionMatrix: typeof syntheticEventDeadLetterPersistenceDecisionMatrix;
  buildSyntheticEventDeadLetterPersistenceDecisionReport: typeof buildSyntheticEventDeadLetterPersistenceDecisionReport;
  validateSyntheticEventDeadLetterPersistenceDecision: typeof validateSyntheticEventDeadLetterPersistenceDecision;
  syntheticEventReplayJobSchemaDecisionPolicy: typeof syntheticEventReplayJobSchemaDecisionPolicy;
  syntheticEventReplayJobSchemaDecisionSafety: typeof syntheticEventReplayJobSchemaDecisionSafety;
  syntheticEventReplayJobSchemaDecisionMatrix: typeof syntheticEventReplayJobSchemaDecisionMatrix;
  buildSyntheticEventReplayJobSchemaDecisionReport: typeof buildSyntheticEventReplayJobSchemaDecisionReport;
  validateSyntheticEventReplayJobSchemaDecision: typeof validateSyntheticEventReplayJobSchemaDecision;
  syntheticEventReplayPreviewHardeningPolicy: typeof syntheticEventReplayPreviewHardeningPolicy;
  syntheticEventReplayPreviewHardeningSafety: typeof syntheticEventReplayPreviewHardeningSafety;
  previewSyntheticEventReplayHardened: typeof previewSyntheticEventReplayHardened;
  buildSyntheticEventReplayPreviewHardeningReport: typeof buildSyntheticEventReplayPreviewHardeningReport;
  validateSyntheticEventReplayPreviewHardening: typeof validateSyntheticEventReplayPreviewHardening;
  validateEventEnvelope: typeof validateEventEnvelope;
  validateEventContractReadiness: typeof validateEventContractReadiness;
}>;
export default defaultExport;
