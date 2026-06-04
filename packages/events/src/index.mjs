import { readFileSync } from 'node:fs';

import { contracts, events as generatedEvents } from '../../contracts/src/index.mjs';

const eventCatalogPath = 'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json';
const eventCatalog = JSON.parse(readFileSync(new URL('../../../docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json', import.meta.url), 'utf8'));
const supportedSchemaVersions = Object.freeze([...new Set(eventCatalog.map((event) => event.schema_version).filter(Boolean))].sort());

function deepFreeze(value) {
  if (!value || typeof value !== 'object' || Object.isFrozen(value)) {
    return value;
  }

  Object.freeze(value);

  for (const child of Object.values(value)) {
    deepFreeze(child);
  }

  return value;
}

function summarizeEvent(event) {
  return Object.freeze({
    eventName: event.event_type,
    moduleId: event.module_code,
    schemaVersion: event.schema_version,
    requiredEnvelopeFields: Object.freeze([...(event.envelope_required ?? [])]),
    payloadFields: Object.freeze(Object.keys(event.payload ?? {}).sort()),
    jsonSchemaRequiredFields: Object.freeze([...(event.json_schema?.required ?? [])]),
    eventTypeConst: event.json_schema?.properties?.event_type?.const,
    contractStatus: event.contract_status,
    producers: Object.freeze([...(event.producers ?? [])]),
    consumers: Object.freeze([...(event.consumers ?? [])])
  });
}

export const eventContractSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  containsPhi: false,
  containsSecrets: false,
  validatesPayloads: true,
  validationSideEffectFree: true,
  validationThrowsByDefault: false,
  hasStaticRuntimePlanningMetadata: true,
  hasStaticProducerMetadata: true,
  hasStaticConsumerMetadata: true,
  currentRuntimePhaseMetadataOnly: true,
  allowsMetadataOnlySideEffects: true,
  allowsValidationOnlySideEffects: true,
  emitsEvents: false,
  publishesEvents: false,
  consumesEvents: false,
  subscribesToEvents: false,
  routesEvents: false,
  dispatchesEvents: false,
  registersProducers: false,
  registersConsumers: false,
  persistsEvents: false,
  createsDeadLetters: false,
  persistsAuditLog: false,
  createsAuditProjection: false,
  replaysEvents: false,
  buildsEnvelopePreviews: true,
  plansDeadLetterReplayOnly: true,
  performsDatabaseAccess: false,
  performsWorkflowRouting: false,
  callsExternalSystems: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false
});

export const canonicalEventNameResolutions = Object.freeze([
  Object.freeze({
    specGapId: 'SPEC_GAP-0034',
    moduleId: 'M14',
    status: 'resolved',
    recommendedOption: 'option-1',
    canonicalEventNames: Object.freeze(eventCatalog.filter((event) => event.module_code === 'M14').map((event) => event.event_type))
  }),
  Object.freeze({
    specGapId: 'SPEC_GAP-0035',
    moduleId: 'M15',
    status: 'resolved',
    recommendedOption: 'option-1',
    canonicalEventNames: Object.freeze(eventCatalog.filter((event) => event.module_code === 'M15').map((event) => event.event_type))
  }),
  Object.freeze({
    specGapId: 'SPEC_GAP-0036',
    moduleId: 'M02',
    status: 'resolved',
    recommendedOption: 'option-1',
    canonicalEventNames: Object.freeze(eventCatalog.filter((event) => event.module_code === 'M02').map((event) => event.event_type))
  }),
  Object.freeze({
    specGapId: 'SPEC_GAP-0037',
    moduleId: 'M23',
    status: 'resolved',
    recommendedOption: 'option-1',
    canonicalEventNames: Object.freeze(eventCatalog.filter((event) => event.module_code === 'M23').map((event) => event.event_type))
  })
]);

export const legacyEventAliasPolicy = Object.freeze({
  decision: 'docs/decisions/2026-05-17-event-name-canonicalization.md',
  canonicalNamingSource: eventCatalogPath,
  legacyAliasesDocumentationOnly: true,
  newRuntimeMayEmitLegacyAliases: false,
  newRuntimeMayConsumeLegacyAliases: false,
  dualEmissionAllowed: false,
  auditLegacyEventTypeMetadataOnly: true,
  migrationAdapterImplemented: false,
  eventBehaviorImplemented: false,
  legacyAliasesByModule: deepFreeze({
    M02: [
      'location.updated',
      'room.occupied',
      'room.vacated',
      'equipment.available',
      'equipment.missing',
      'rtls.observation.received',
      'patient.entered_zone',
      'patient.exited_zone',
      'dwell.threshold_exceeded'
    ],
    M14: [
      'infection.screen_positive',
      'infection_screen.positive',
      'infection.screen.positive',
      'direct_rooming.required',
      'room.cleaning_required',
      'room.cleaning.started',
      'room.cleaning.completed',
      'room.cleaning_completed',
      'contact_time.completed',
      'ppe.low_stock',
      'ppe.low',
      'exposure.investigation_started',
      'exposure.investigation.opened'
    ],
    M15: [
      'caremgmt.opportunity.detected',
      'caremgmt.consent.requested',
      'caremgmt.enrolled',
      'careplan.created',
      'rpm.device.assigned',
      'rpm.device_assigned',
      'tcm.workflow.started',
      'caremgmt.duplicate.risk',
      'cm.candidate_created',
      'cm.consent_needed',
      'cm.enrolled',
      'cm.activity_logged',
      'cm.monthly_threshold_met',
      'tcm.discharge_detected',
      'tcm.contact_completed',
      'm15.state_changed',
      'm15.exception_detected',
      'm15.human_approval_required'
    ],
    M23: [
      'ai.requested',
      'ai.context_built',
      'ai.output_generated',
      'ai.review_required',
      'ai.output_approved',
      'ai.output_rejected',
      'ai.eval_failed',
      'm23.state_changed',
      'm23.human_approval_required'
    ]
  })
});

export const eventSchemaSummaries = Object.freeze(eventCatalog.map(summarizeEvent));

export const eventSchemasByName = Object.freeze(
  Object.fromEntries(
    eventCatalog.map((event) => [
      event.event_type,
      deepFreeze({
        eventName: event.event_type,
        moduleId: event.module_code,
        schemaVersion: event.schema_version,
        jsonSchema: structuredClone(event.json_schema),
        payloadShape: structuredClone(event.payload)
      })
    ])
  )
);

export const eventPayloadReadinessContract = Object.freeze({
  source: eventCatalogPath,
  generatedContractEventCount: generatedEvents.length,
  eventCatalogEventCount: eventCatalog.length,
  moduleCount: new Set(eventCatalog.map((event) => event.module_code)).size,
  eventsMissingJsonSchema: Object.freeze(eventCatalog.filter((event) => !event.json_schema).map((event) => event.event_type)),
  eventsMissingPayloadShape: Object.freeze(eventCatalog.filter((event) => !event.payload).map((event) => event.event_type)),
  eventsMissingEnvelope: Object.freeze(eventCatalog.filter((event) => !Array.isArray(event.envelope_required)).map((event) => event.event_type)),
  eventsMissingEventTypeConst: Object.freeze(
    eventCatalog.filter((event) => !event.json_schema?.properties?.event_type?.const).map((event) => event.event_type)
  ),
  eventsWithMismatchedEventTypeConst: Object.freeze(
    eventCatalog
      .filter((event) => event.json_schema?.properties?.event_type?.const !== event.event_type)
      .map((event) => event.event_type)
  ),
  openEventNameDivergenceGaps: Object.freeze([]),
  resolvedEventNameDivergenceGaps: Object.freeze(canonicalEventNameResolutions.map((gap) => gap.specGapId)),
  payloadSchemasPresent: true,
  eventNameDivergencesResolved: true,
  canonicalEventAliasesDocumentationOnly: true,
  payloadValidationImplemented: true,
  payloadValidationSideEffectFree: true,
  validationErrorOutputPhiSafe: true,
  eventBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const eventPayloadValidationBoundary = Object.freeze({
  status: 'side_effect_free_runtime_validator_only',
  reason:
    'A side-effect-free runtime event validator is implemented for structural event-envelope and payload-shape checks. It returns PHI-safe validation metadata only and does not throw by default, emit events, consume events, persist audit records, create dead-letter records, store event envelopes, route workflows, replay events, call external systems, or implement product behavior.',
  safeFallback:
    'Use validation results only in tests and future design scaffolding; do not connect validation results to producers, consumers, middleware, audit projection, dead-letter routing, replay tooling, workflow routing, external integrations, or product actions.',
  openSpecGaps: eventPayloadReadinessContract.openEventNameDivergenceGaps,
  resolvedSpecGaps: Object.freeze([...eventPayloadReadinessContract.resolvedEventNameDivergenceGaps, 'SPEC_GAP-0040']),
  payloadValidationImplemented: true,
  payloadValidationSideEffectFree: true,
  validationErrorOutputPhiSafe: true,
  throwsByDefault: false,
  productBehaviorImplemented: false
});

export const eventValidationContract = Object.freeze({
  specGapId: 'SPEC_GAP-0040',
  status: 'resolved',
  implementation: 'side_effect_free_package_helper',
  helperName: 'validateEventEnvelope',
  supportedSchemaVersions,
  errorCodes: Object.freeze([
    'EVENT_ENVELOPE_NOT_OBJECT',
    'UNKNOWN_EVENT_TYPE',
    'LEGACY_ALIAS_NOT_RUNTIME',
    'SCHEMA_VERSION_MISSING',
    'SCHEMA_VERSION_UNSUPPORTED',
    'REQUIRED_FIELD_MISSING',
    'FIELD_TYPE_MISMATCH',
    'EXTRA_FIELD_NOT_ALLOWED'
  ]),
  outputPhiSafe: true,
  includesRawPayloadValues: false,
  throwsByDefault: false,
  createsAuditRecords: false,
  createsDeadLetterRecords: false,
  storesEventEnvelopes: false,
  createsWorkflowTasks: false,
  createsReplayFixtures: false,
  routesDownstream: false,
  migratesLegacyAliases: false,
  emitsEvents: false,
  consumesEvents: false,
  productBehaviorImplemented: false
});

export const eventRuntimeCurrentPhase = 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING';

export const eventRuntimePhases = deepFreeze([
  {
    phaseId: 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING',
    status: 'current',
    allowedSideEffectClasses: ['S0_METADATA_ONLY', 'S1_VALIDATION_ONLY'],
    productBehaviorImplemented: false,
    executableRuntimeImplemented: false
  },
  {
    phaseId: 'PHASE_2_STORAGE_AUDIT_DEAD_LETTER_POLICY',
    status: 'future_requires_spec_gap_decision',
    allowedSideEffectClasses: [],
    productBehaviorImplemented: false,
    executableRuntimeImplemented: false
  },
  {
    phaseId: 'PHASE_3_EVENT_BUS_MIDDLEWARE_AND_IDEMPOTENCY',
    status: 'future_requires_spec_gap_decision',
    allowedSideEffectClasses: [],
    productBehaviorImplemented: false,
    executableRuntimeImplemented: false
  },
  {
    phaseId: 'PHASE_4_WORKFLOW_ROUTING_AND_REPLAY',
    status: 'future_requires_spec_gap_decision',
    allowedSideEffectClasses: [],
    productBehaviorImplemented: false,
    executableRuntimeImplemented: false
  }
]);

export const eventSideEffectClasses = deepFreeze([
  {
    classId: 'S0_METADATA_ONLY',
    status: 'allowed_current_phase',
    description: 'Read or expose static source-trace metadata only.',
    allowedInCurrentPhase: true,
    runtimeSideEffects: false
  },
  {
    classId: 'S1_VALIDATION_ONLY',
    status: 'allowed_current_phase',
    description: 'Return PHI-safe validation metadata only through side-effect-free helpers.',
    allowedInCurrentPhase: true,
    runtimeSideEffects: false
  },
  {
    classId: 'S2_EVENT_EMISSION_OR_PUBLICATION',
    status: 'forbidden_until_future_spec_gap_decision',
    description: 'Emit, publish, dispatch, or send events.',
    allowedInCurrentPhase: false,
    runtimeSideEffects: true
  },
  {
    classId: 'S3_EVENT_CONSUMPTION_OR_ROUTING',
    status: 'forbidden_until_future_spec_gap_decision',
    description: 'Subscribe to, consume, route, dispatch, or advance work from events.',
    allowedInCurrentPhase: false,
    runtimeSideEffects: true
  },
  {
    classId: 'S4_EVENT_STORAGE_AUDIT_OR_DEAD_LETTER',
    status: 'forbidden_until_future_spec_gap_decision',
    description: 'Persist envelopes, create dead-letter records, or create audit projections.',
    allowedInCurrentPhase: false,
    runtimeSideEffects: true
  },
  {
    classId: 'S5_REPLAY_INTEGRATION_WORKFLOW_OR_WRITEBACK',
    status: 'forbidden_until_future_spec_gap_decision',
    description: 'Replay events, call integrations, advance workflows, send communications, or write back.',
    allowedInCurrentPhase: false,
    runtimeSideEffects: true
  }
]);

const forbiddenRuntimeExportNames = Object.freeze([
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
]);

const forbiddenUntilActivationBehaviors = Object.freeze([
  'emit events',
  'publish events',
  'subscribe to events',
  'consume events',
  'route events',
  'dispatch events',
  'persist event envelopes',
  'create dead-letter records',
  'create audit projections',
  'replay events',
  'advance workflows from events',
  'send patient communications',
  'write back to EHR or PM systems',
  'update RTLS state',
  'perform infection-control actions',
  'perform care-management actions',
  'calculate billing readiness',
  'execute AI tools',
  'call external services'
]);

const activationPrerequisites = Object.freeze([
  'future SPEC_GAP decision after storage rules are approved',
  'future SPEC_GAP decision after audit rules are approved',
  'future SPEC_GAP decision after dead-letter rules are approved',
  'future SPEC_GAP decision after replay rules are approved',
  'future SPEC_GAP decision after idempotency rules are approved',
  'future SPEC_GAP decision after healthcare safety tests are approved'
]);

export const eventRuntimeOwnership = deepFreeze([
  {
    moduleId: 'M04',
    moduleName: 'AURA Work: Event Fabric, Workflow Engine, Task Orchestration, and Work Queues',
    futureResponsibility: 'Workflow routing in a future phase.',
    currentPhaseResponsibility: 'static ownership metadata only',
    forbiddenUntilActivation: ['workflow routing', 'task creation', 'queue routing', 'event-driven state transitions']
  },
  {
    moduleId: 'M25',
    moduleName: 'AURA Integrate: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries',
    futureResponsibility: 'Event-bus and integration middleware in a future phase.',
    currentPhaseResponsibility: 'static ownership metadata only',
    forbiddenUntilActivation: ['event-bus middleware', 'integration calls', 'external transport', 'producer or consumer wiring']
  },
  {
    moduleId: 'M26',
    moduleName: 'AURA Data: Data Platform, Knowledge Graph, Warehouse, Search, and Retention',
    futureResponsibility: 'Event-envelope, dead-letter, and audit storage in a future phase.',
    currentPhaseResponsibility: 'static ownership metadata only',
    forbiddenUntilActivation: ['event-envelope storage', 'dead-letter persistence', 'audit projection persistence', 'database writes']
  },
  {
    moduleId: 'M34',
    moduleName: 'AURA Developer Platform, SDK, Internal Tools, and Codex Build Harness',
    futureResponsibility: 'Replay and developer tooling in a future phase.',
    currentPhaseResponsibility: 'static ownership metadata only',
    forbiddenUntilActivation: ['replay execution', 'developer replay tooling', 'fixture generation from events', 'event migration tooling']
  }
]);

function runtimeMetadataForEvent(event) {
  return Object.freeze({
    eventName: event.event_type,
    moduleId: event.module_code,
    schemaVersion: event.schema_version,
    futureEventTypes: Object.freeze([event.event_type]),
    activationPrerequisites,
    forbiddenUntilActivation: forbiddenUntilActivationBehaviors,
    currentRuntimePhase: eventRuntimeCurrentPhase,
    sideEffectClass: 'S0_METADATA_ONLY',
    staticMetadataOnly: true,
    publishesEvents: false,
    subscribesToEvents: false,
    handlesEvents: false,
    persistsEvents: false,
    routesEvents: false,
    replaysEvents: false,
    createsAuditProjection: false,
    callsExternalServices: false,
    productBehaviorImplemented: false
  });
}

export const eventProducerRegistry = Object.freeze(
  eventCatalog.map((event) =>
    Object.freeze({
      ...runtimeMetadataForEvent(event),
      futureProducers: Object.freeze([...(event.producers ?? [])]),
      futureHandlingIntent: 'future_producer_metadata_only'
    })
  )
);

export const eventConsumerRegistry = Object.freeze(
  eventCatalog.map((event) =>
    Object.freeze({
      ...runtimeMetadataForEvent(event),
      futureConsumers: Object.freeze([...(event.consumers ?? [])]),
      futureHandlingIntent: 'future_consumer_metadata_only'
    })
  )
);

export const eventRuntimePlanningContract = deepFreeze({
  specGapId: 'SPEC_GAP-0041',
  status: 'resolved',
  selectedOption: 'option-1',
  currentPhase: eventRuntimeCurrentPhase,
  allowedSideEffectClasses: ['S0_METADATA_ONLY', 'S1_VALIDATION_ONLY'],
  validEventsProduceRuntimeSideEffects: false,
  invalidEventsProduceRuntimeSideEffects: false,
  invalidEventsGovernedBySpecGap: 'SPEC_GAP-0040',
  legacyAliasesRejectedAtRuntime: true,
  executableEventRuntimeRequiresFutureSpecGapDecision: true,
  futureDecisionMustCover: [
    'storage rules',
    'audit rules',
    'dead-letter rules',
    'replay rules',
    'idempotency rules',
    'safety rules'
  ],
  forbiddenRuntimeExports: forbiddenRuntimeExportNames,
  forbiddenRuntimeBehaviors: forbiddenUntilActivationBehaviors,
  runtimePhases: eventRuntimePhases,
  sideEffectClasses: eventSideEffectClasses,
  ownership: eventRuntimeOwnership,
  producerRegistryEventCount: eventCatalog.length,
  consumerRegistryEventCount: eventCatalog.length,
  staticMetadataOnly: true,
  productBehaviorImplemented: false
});

export const eventRuntimeActivationPrerequisitePolicy = deepFreeze({
  specGapId: 'SPEC_GAP-0065',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_activation_prerequisite_policy',
  sourceArtifacts: [
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/spec-gaps/SPEC_GAP-0041-event-runtime-side-effect-policy.md',
    'docs/spec-gaps/SPEC_GAP-0065-event-runtime-activation-prerequisite-policy.md'
  ],
  governingModules: ['M04', 'M25', 'M26', 'M34'],
  requiredBeforeExecutableRuntime: [
    'event envelope storage decision',
    'audit persistence decision',
    'dead-letter storage decision',
    'replay safety decision',
    'idempotency decision',
    'healthcare safety test decision',
    'human review checkpoint'
  ],
  metadataOnly: true,
  startsEventBus: false,
  registersProducers: false,
  registersConsumers: false,
  persistsEventEnvelopes: false,
  createsDeadLetters: false,
  replaysEvents: false,
  productBehaviorImplemented: false
});

export function buildEventEnvelopePreview(input = {}) {
  const eventName = typeof input.eventName === 'string' ? input.eventName : undefined;
  const schema = eventName ? eventSchemasByName[eventName] : undefined;
  const schemaVersion = schema ? schema.schemaVersion : typeof input.schemaVersion === 'string' ? 'unknown_schema_version' : 'missing_schema_version';
  const requiredEnvelopeFields = schema?.jsonSchema?.required ?? schema?.jsonSchema?.properties ? Object.keys(schema.jsonSchema.properties ?? {}) : [];
  const missingFieldLabels = schema
    ? [...(schema.jsonSchema?.required ?? [])].filter((field) => !(field in input))
    : ['event_type', 'schema_version'];

  return deepFreeze({
    specGapId: 'SPEC_GAP-0066',
    helperName: 'buildEventEnvelopePreview',
    ok: Boolean(schema) && missingFieldLabels.length === 0,
    sideEffectFree: true,
    metadataOnlyOutput: true,
    phiSafe: true,
    eventName: schema?.eventName ?? (eventName ? 'unknown_event' : 'missing_event_name'),
    moduleId: schema?.moduleId ?? 'unknown_module',
    schemaVersion,
    requiredEnvelopeFields,
    missingFieldLabels,
    payloadPolicy: 'payload values are not generated, persisted, emitted, routed, or echoed',
    emitsEvents: false,
    persistsEventEnvelopes: false,
    createsDeadLetters: false,
    routesEvents: false,
    productBehaviorImplemented: false
  });
}

export const eventProducerConsumerDescriptorHardening = deepFreeze({
  specGapId: 'SPEC_GAP-0067',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'static_descriptor_registry_hardening',
  sourceArtifacts: [
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json',
    'docs/spec-gaps/SPEC_GAP-0067-event-producer-consumer-descriptor-hardening.md'
  ],
  producerDescriptorCount: eventProducerRegistry.length,
  consumerDescriptorCount: eventConsumerRegistry.length,
  requiredDescriptorFlags: [
    'activationPrerequisites',
    'forbiddenUntilActivation',
    'staticMetadataOnly',
    'publishesEvents:false',
    'subscribesToEvents:false',
    'handlesEvents:false'
  ],
  metadataOnly: true,
  publishesEvents: false,
  subscribesToEvents: false,
  handlesEvents: false,
  productBehaviorImplemented: false
});

export function planEventDeadLetterReplayPreview(input = {}) {
  const eventName = typeof input.eventName === 'string' ? input.eventName : undefined;
  const schema = eventName ? eventSchemasByName[eventName] : undefined;
  const validationFailureCategory =
    typeof input.validationFailureCategory === 'string' ? 'validation_failure_category_present' : 'missing_validation_failure_category';

  return deepFreeze({
    specGapId: 'SPEC_GAP-0068',
    helperName: 'planEventDeadLetterReplayPreview',
    sideEffectFree: true,
    metadataOnlyOutput: true,
    phiSafe: true,
    eventName: schema?.eventName ?? (eventName ? 'unknown_event' : 'missing_event_name'),
    moduleId: schema?.moduleId ?? 'unknown_module',
    replayIntentLabel: typeof input.replayIntentLabel === 'string' ? 'replay_intent_label_present' : 'missing_replay_intent_label',
    replaySourceLabel: typeof input.replaySourceLabel === 'string' ? 'replay_source_label_present' : 'missing_replay_source_label',
    deadLetterReasonLabel:
      typeof input.deadLetterReasonLabel === 'string' ? 'dead_letter_reason_label_present' : 'missing_dead_letter_reason_label',
    validationFailureCategory,
    operatorReviewRequired: true,
    createsDeadLetterRecords: false,
    createsReplayJobs: false,
    replaysEvents: false,
    storesEventEnvelopes: false,
    productBehaviorImplemented: false
  });
}

const legacyAliasIndex = new Map(
  Object.entries(legacyEventAliasPolicy.legacyAliasesByModule).flatMap(([moduleId, aliases]) =>
    aliases.map((eventName) => [eventName, moduleId])
  )
);

function jsonType(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

function schemaExpectedTypes(schema) {
  const type = schema?.type;
  if (Array.isArray(type)) return type.map(String);
  if (typeof type === 'string') return [type];
  return [];
}

function payloadDescriptorExpectedTypes(descriptor) {
  const text = String(descriptor ?? '').toLowerCase();
  if (text.includes('array')) return ['array'];
  if (text.includes('object')) return ['object'];
  if (text.includes('boolean')) return ['boolean'];
  if (text.includes('number') || text.includes('integer')) return ['number'];
  if (text.includes('uuid') || text.includes('string')) return ['string'];
  return [];
}

function isPayloadFieldOptional(descriptor) {
  return String(descriptor ?? '').toLowerCase().includes('optional');
}

function allowsExtraEnvelopeFields(event) {
  return event.json_schema?.additionalProperties === true;
}

function allowsExtraPayloadFields(event) {
  return event.json_schema?.properties?.payload?.additionalProperties === true;
}

function makeValidationError(code, fieldPath, details = {}) {
  return Object.freeze({
    code,
    fieldPath,
    ...details
  });
}

function validationResult({ eventName, schemaVersion, errors }) {
  return deepFreeze({
    ok: errors.length === 0,
    eventName,
    schemaVersion,
    supportedSchemaVersions,
    errorCount: errors.length,
    errors,
    safety: {
      phiSafe: true,
      includesRawPayloadValues: false,
      sideEffectFree: true,
      throwsByDefault: false,
      createsAuditRecords: false,
      createsDeadLetterRecords: false,
      storesEventEnvelopes: false,
      createsWorkflowTasks: false,
      createsReplayFixtures: false,
      routesDownstream: false,
      emitsEvents: false,
      consumesEvents: false,
      productBehaviorImplemented: false
    }
  });
}

function validateType(errors, fieldPath, value, expectedTypes) {
  if (!expectedTypes.length) return;
  const receivedType = jsonType(value);
  if (!expectedTypes.includes(receivedType)) {
    errors.push(
      makeValidationError('FIELD_TYPE_MISMATCH', fieldPath, {
        expectedTypes: Object.freeze([...expectedTypes]),
        receivedType
      })
    );
  }
}

export function validateEventEnvelope(envelope) {
  const errors = [];

  if (!envelope || typeof envelope !== 'object' || Array.isArray(envelope)) {
    return validationResult({
      eventName: undefined,
      schemaVersion: undefined,
      errors: [
        makeValidationError('EVENT_ENVELOPE_NOT_OBJECT', '$', {
          expectedTypes: Object.freeze(['object']),
          receivedType: jsonType(envelope)
        })
      ]
    });
  }

  const eventName = envelope.event_type;
  const schemaVersion = envelope.schema_version;
  const legacyModuleId = legacyAliasIndex.get(eventName);
  const event = eventSchemasByName[eventName];

  if (legacyModuleId) {
    return validationResult({
      eventName: undefined,
      schemaVersion,
      errors: [
        makeValidationError('LEGACY_ALIAS_NOT_RUNTIME', '$.event_type', {
          moduleId: legacyModuleId,
          canonicalEventNames: Object.freeze([...(legacyEventAliasPolicy.legacyAliasesByModule[legacyModuleId] ? canonicalEventNameResolutions.find((gap) => gap.moduleId === legacyModuleId)?.canonicalEventNames ?? [] : [])]),
          guidance: 'Use a canonical event name from the generated event catalog. Legacy aliases are documentation-only until a future migration adapter is explicitly specified.'
        })
      ]
    });
  }

  if (!event) {
    return validationResult({
      eventName: undefined,
      schemaVersion,
      errors: [
        makeValidationError('UNKNOWN_EVENT_TYPE', '$.event_type', {
          guidance: 'Use a canonical event name from the generated event catalog.'
        })
      ]
    });
  }

  if (schemaVersion === undefined) {
    errors.push(
      makeValidationError('SCHEMA_VERSION_MISSING', '$.schema_version', {
        supportedSchemaVersions
      })
    );
  } else if (schemaVersion !== event.schemaVersion) {
    errors.push(
      makeValidationError('SCHEMA_VERSION_UNSUPPORTED', '$.schema_version', {
        supportedSchemaVersions,
        expectedSchemaVersion: event.schemaVersion,
        receivedType: jsonType(schemaVersion)
      })
    );
  }

  const catalogEvent = eventCatalog.find((row) => row.event_type === eventName);
  const schemaProperties = catalogEvent?.json_schema?.properties ?? {};
  const allowedEnvelopeFields = new Set([...Object.keys(schemaProperties), ...(catalogEvent?.envelope_required ?? [])]);

  for (const fieldName of catalogEvent?.envelope_required ?? []) {
    if (!(fieldName in envelope)) {
      errors.push(makeValidationError('REQUIRED_FIELD_MISSING', `$.${fieldName}`));
    }
  }

  for (const [fieldName, fieldValue] of Object.entries(envelope)) {
    if (!allowedEnvelopeFields.has(fieldName) && !allowsExtraEnvelopeFields(catalogEvent)) {
      errors.push(makeValidationError('EXTRA_FIELD_NOT_ALLOWED', `$.${fieldName}`));
      continue;
    }

    validateType(errors, `$.${fieldName}`, fieldValue, schemaExpectedTypes(schemaProperties[fieldName]));
  }

  if (envelope.event_type !== eventName) {
    errors.push(
      makeValidationError('FIELD_TYPE_MISMATCH', '$.event_type', {
        expectedTypes: Object.freeze(['string']),
        receivedType: jsonType(envelope.event_type)
      })
    );
  }

  const payload = envelope.payload;
  if (payload && typeof payload === 'object' && !Array.isArray(payload)) {
    const payloadShape = catalogEvent?.payload ?? {};

    for (const [fieldName, descriptor] of Object.entries(payloadShape)) {
      if (!isPayloadFieldOptional(descriptor) && !(fieldName in payload)) {
        errors.push(makeValidationError('REQUIRED_FIELD_MISSING', `$.payload.${fieldName}`));
      }
    }

    for (const [fieldName, fieldValue] of Object.entries(payload)) {
      const descriptor = payloadShape[fieldName];
      if (descriptor === undefined && !allowsExtraPayloadFields(catalogEvent)) {
        errors.push(makeValidationError('EXTRA_FIELD_NOT_ALLOWED', `$.payload.${fieldName}`));
        continue;
      }

      validateType(errors, `$.payload.${fieldName}`, fieldValue, payloadDescriptorExpectedTypes(descriptor));
    }
  }

  return validationResult({
    eventName,
    schemaVersion,
    errors
  });
}

export function getEventSchema(eventName) {
  return eventSchemasByName[eventName];
}

export function getEventSchemasForModule(moduleId) {
  return Object.freeze(eventSchemaSummaries.filter((event) => event.moduleId === moduleId));
}

const canonicalRuntimeEnvelopeFields = Object.freeze(['requestId', 'tenantId', 'data', 'warnings', 'errors', 'auditRef', 'permissions']);
const syntheticEventRuntimeAllowedActions = Object.freeze(['read_event_snapshot', 'record_synthetic_event', 'reset_synthetic_events']);
const syntheticEventRuntimeAllowedRequestLabels = Object.freeze([
  'action',
  'eventName',
  'syntheticEventKey',
  'requestId',
  'tenantLabel',
  'actorRoleLabel',
  'correlationLabel'
]);
const syntheticEventRuntimeAllowedTenantLabels = new Set(['synthetic_tenant_reference_site', 'Reference Site 01', 'tenant-label-only']);
const syntheticEventRuntimeAllowedActorRoleLabels = new Set([
  'synthetic_event_reviewer',
  'M04 workflow reviewer',
  'M25 integration reviewer',
  'M26 data reviewer',
  'M34 developer reviewer'
]);
const m04WorkflowEventNames = Object.freeze(eventCatalog.filter((event) => event.module_code === 'M04').map((event) => event.event_type).sort());

function sanitizeLabel(value, fallback, allowedValues) {
  return typeof value === 'string' && allowedValues.has(value) ? value : fallback;
}

function sanitizeSafeToken(value, fallback) {
  if (typeof value !== 'string') return fallback;
  return /^[a-z0-9_.:-]{1,72}$/iu.test(value) ? value : `${fallback}_redacted`;
}

function legacyAliasModuleForEventName(eventName) {
  if (typeof eventName !== 'string') return undefined;
  return Object.entries(legacyEventAliasPolicy.legacyAliasesByModule).find(([, aliases]) => aliases.includes(eventName))?.[0];
}

function buildSyntheticCatalogEnvelope({ eventName, syntheticEventKey, tenantLabel, correlationLabel }) {
  const schema = eventSchemasByName[eventName];
  const safeKey = sanitizeSafeToken(syntheticEventKey, 'synthetic-event-key');
  const safeTenant = sanitizeLabel(tenantLabel, 'synthetic_tenant_reference_site', syntheticEventRuntimeAllowedTenantLabels);
  const safeCorrelation = sanitizeSafeToken(correlationLabel, `${safeKey}-correlation`);

  return Object.freeze({
    event_id: `${safeKey}-event`,
    event_type: eventName,
    schema_version: schema?.schemaVersion ?? 'missing_schema_version',
    tenant_id: safeTenant,
    site_id: null,
    actor: Object.freeze({ type: 'synthetic_actor_label' }),
    subject: Object.freeze({ type: 'synthetic_subject_label' }),
    occurred_at: 'synthetic-time-label',
    correlation_id: safeCorrelation,
    causation_id: null,
    source_system: 'aura-import-only-synthetic-event-runtime',
    confidence: 1,
    idempotency_key: safeKey,
    payload: Object.freeze({
      id: `${safeKey}-payload`,
      status: 'synthetic_event_recorded'
    })
  });
}

function freezeSyntheticEventRecord({ eventName, syntheticEventKey, validation }) {
  const schema = eventSchemasByName[eventName];

  return Object.freeze({
    syntheticEventKey,
    eventName,
    moduleId: schema.moduleId,
    schemaVersion: schema.schemaVersion,
    validationStatus: validation.ok ? 'valid_catalog_event' : 'invalid_catalog_event',
    sourceLabels: Object.freeze(['AURA_ClinicOS_Event_Catalog_v6_1.json', 'packages/events/src/index.mjs']),
    emitted: false,
    consumed: false,
    persisted: false,
    createsDeadLetter: false,
    replaysEvent: false,
    routesWorkflow: false,
    productBehaviorImplemented: false
  });
}

function buildInitialSyntheticEventSnapshot() {
  return Object.freeze({
    version: 1,
    storeScope: 'import_only_synthetic_event_runtime',
    storeType: 'process_local_in_memory_synthetic_event_store',
    catalogEventCount: eventCatalog.length,
    eventRecords: Object.freeze([])
  });
}

let processLocalSyntheticEventSnapshot = buildInitialSyntheticEventSnapshot();

function eventRecordForKey(syntheticEventKey) {
  return processLocalSyntheticEventSnapshot.eventRecords.find((record) => record.syntheticEventKey === syntheticEventKey);
}

function recordSyntheticEvent(request) {
  const schema = typeof request.eventName === 'string' ? eventSchemasByName[request.eventName] : undefined;
  const syntheticEventKey = sanitizeSafeToken(request.syntheticEventKey, 'synthetic-event-key');

  if (!schema) {
    return processLocalSyntheticEventSnapshot;
  }

  const existingRecord = eventRecordForKey(syntheticEventKey);
  if (existingRecord) {
    return processLocalSyntheticEventSnapshot;
  }

  const validation = validateEventEnvelope(
    buildSyntheticCatalogEnvelope({
      eventName: request.eventName,
      syntheticEventKey,
      tenantLabel: request.tenantLabel,
      correlationLabel: request.correlationLabel
    })
  );
  const nextRecord = freezeSyntheticEventRecord({ eventName: request.eventName, syntheticEventKey, validation });

  processLocalSyntheticEventSnapshot = Object.freeze({
    ...processLocalSyntheticEventSnapshot,
    eventRecords: Object.freeze([...processLocalSyntheticEventSnapshot.eventRecords, nextRecord])
  });

  return processLocalSyntheticEventSnapshot;
}

export const syntheticEventRuntimePolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1131',
  status: 'resolved',
  selectedOption: 'option-1',
  runtimeName: 'Import-only synthetic event runtime foundation',
  currentRuntimePhase: 'IMPORT_ONLY_SYNTHETIC_EVENT_FOUNDATION',
  storeBoundary: 'process_local_in_memory_synthetic_event_store',
  canonicalEnvelopeFields: canonicalRuntimeEnvelopeFields,
  allowedActions: syntheticEventRuntimeAllowedActions,
  allowedRequestLabels: syntheticEventRuntimeAllowedRequestLabels,
  catalogEventCount: eventCatalog.length,
  m04WorkflowEventNames,
  sourceArtifacts: Object.freeze([
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.event_store',
    'docs/spec-gaps/SPEC_GAP-1131-import-only-synthetic-event-runtime-foundation.md'
  ]),
  importOnlyRuntimeImplemented: true,
  processLocalSyntheticStoreImplemented: true,
  startsServer: false,
  listensOnPort: false,
  registersProducers: false,
  registersConsumers: false,
  emitsEvents: false,
  publishesEvents: false,
  consumesEvents: false,
  subscribesToEvents: false,
  persistsEventEnvelopes: false,
  createsDeadLetters: false,
  persistsAuditRecords: false,
  createsAuditProjection: false,
  replaysEvents: false,
  performsWorkflowRouting: false,
  performsDatabaseAccess: false,
  callsExternalSystems: false,
  sendsPatientCommunications: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productBehaviorImplemented: false,
  productionBehaviorImplemented: false
});

export function resetSyntheticEventRuntimeStore() {
  processLocalSyntheticEventSnapshot = buildInitialSyntheticEventSnapshot();
  return processLocalSyntheticEventSnapshot;
}

export const syntheticEventRuntimeStore = Object.freeze({
  storeScope: 'import_only_synthetic_event_runtime',
  storeType: 'process_local_in_memory_synthetic_event_store',
  readSnapshot: () => processLocalSyntheticEventSnapshot,
  reset: resetSyntheticEventRuntimeStore
});

function buildSyntheticEventRuntimeErrors(request, action) {
  const errors = [];
  const eventName = typeof request.eventName === 'string' ? request.eventName : undefined;
  const schema = eventName ? eventSchemasByName[eventName] : undefined;
  const legacyAliasModule = legacyAliasModuleForEventName(eventName);

  if (!syntheticEventRuntimeAllowedActions.includes(action)) {
    errors.push(
      Object.freeze({
        code: 'SYNTHETIC_EVENT_UNSUPPORTED_ACTION',
        fieldPath: 'action',
        message: 'Unsupported synthetic event runtime action',
        rawValueEchoed: false
      })
    );
  }

  if (action === 'record_synthetic_event' && !eventName) {
    errors.push(
      Object.freeze({
        code: 'SYNTHETIC_EVENT_NAME_REQUIRED',
        fieldPath: 'eventName',
        message: 'A source-backed event name is required',
        rawValueEchoed: false
      })
    );
  } else if (action === 'record_synthetic_event' && legacyAliasModule) {
    errors.push(
      Object.freeze({
        code: 'SYNTHETIC_EVENT_LEGACY_ALIAS_NOT_RUNTIME',
        fieldPath: 'eventName',
        message: 'Legacy event aliases are documentation-only and cannot be recorded',
        moduleId: legacyAliasModule,
        rawValueEchoed: false
      })
    );
  } else if (action === 'record_synthetic_event' && eventName && !schema) {
    errors.push(
      Object.freeze({
        code: 'SYNTHETIC_EVENT_UNKNOWN_EVENT_NAME',
        fieldPath: 'eventName',
        message: 'Event name is not source-backed in the canonical catalog',
        rawValueEchoed: false
      })
    );
  }

  if (action === 'record_synthetic_event' && typeof request.syntheticEventKey !== 'string') {
    errors.push(
      Object.freeze({
        code: 'SYNTHETIC_EVENT_KEY_REQUIRED',
        fieldPath: 'syntheticEventKey',
        message: 'Synthetic event key label is required for idempotence',
        rawValueEchoed: false
      })
    );
  }

  return errors;
}

function buildSyntheticEventEnvelope({ request, action, snapshot, errors }) {
  const requestId = sanitizeSafeToken(request.requestId, 'request-label-not-provided');
  const tenantId = sanitizeLabel(request.tenantLabel, 'synthetic_tenant_reference_site', syntheticEventRuntimeAllowedTenantLabels);
  const actorRoleLabel = sanitizeLabel(request.actorRoleLabel, 'synthetic_event_reviewer', syntheticEventRuntimeAllowedActorRoleLabels);

  return Object.freeze({
    requestId,
    tenantId,
    data:
      errors.length === 0
        ? Object.freeze({
            moduleId: 'M25',
            runtimeName: syntheticEventRuntimePolicy.runtimeName,
            actionLabel: action,
            storeScope: snapshot.storeScope,
            storeType: snapshot.storeType,
            catalogEventCount: snapshot.catalogEventCount,
            recordedEventCount: snapshot.eventRecords.length,
            eventRecords: snapshot.eventRecords,
            sourceLabels: syntheticEventRuntimePolicy.sourceArtifacts,
            disabledBehaviorFlags: Object.freeze({
              emitsEvents: false,
              consumesEvents: false,
              persistsEventEnvelopes: false,
              createsDeadLetters: false,
              replaysEvents: false,
              performsWorkflowRouting: false,
              persistsAuditRecords: false,
              performsDatabaseAccess: false,
              callsExternalSystems: false,
              productBehaviorImplemented: false
            })
          })
        : null,
    warnings: Object.freeze([
      Object.freeze({
        code: 'SYNTHETIC_EVENT_RUNTIME_IMPORT_ONLY',
        message: 'Synthetic event runtime state is process-local and non-durable'
      })
    ]),
    errors: Object.freeze(errors),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false,
      actorRoleLabel
    })
  });
}

export function handleSyntheticEventRuntimeRequest(request = {}) {
  const action = typeof request.action === 'string' ? request.action : 'read_event_snapshot';
  const errors = buildSyntheticEventRuntimeErrors(request, action);
  let snapshot = processLocalSyntheticEventSnapshot;

  if (errors.length === 0 && action === 'record_synthetic_event') {
    snapshot = recordSyntheticEvent(request);
  } else if (errors.length === 0 && action === 'reset_synthetic_events') {
    snapshot = resetSyntheticEventRuntimeStore();
  }

  return buildSyntheticEventEnvelope({ request, action, snapshot, errors });
}

export function buildSyntheticEventRuntimeReport() {
  const snapshot = processLocalSyntheticEventSnapshot;
  const knownEventNameResponse = handleSyntheticEventRuntimeRequest({
    action: 'record_synthetic_event',
    eventName: 'task.created',
    syntheticEventKey: 'synthetic-task-created-event',
    requestId: 'synthetic-event-report',
    tenantLabel: 'synthetic_tenant_reference_site',
    actorRoleLabel: 'M04 workflow reviewer',
    correlationLabel: 'synthetic-workflow-correlation'
  });
  const unknownEventNameResponse = handleSyntheticEventRuntimeRequest({
    action: 'record_synthetic_event',
    eventName: 'patient Jane Doe MRN 123',
    syntheticEventKey: 'synthetic-unknown-event'
  });
  processLocalSyntheticEventSnapshot = snapshot;

  return deepFreeze({
    policy: syntheticEventRuntimePolicy,
    snapshot,
    validation: validateSyntheticEventRuntime(),
    knownEventNameResponse,
    unknownEventNameResponse
  });
}

export function validateSyntheticEventRuntime() {
  const snapshot = processLocalSyntheticEventSnapshot;
  const errors = [];

  if (syntheticEventRuntimePolicy.catalogEventCount !== 211) errors.push('event catalog count must remain 211');
  if (syntheticEventRuntimePolicy.importOnlyRuntimeImplemented !== true) errors.push('import-only synthetic event runtime must be implemented');
  if (syntheticEventRuntimePolicy.emitsEvents !== false) errors.push('event runtime must not emit events');
  if (syntheticEventRuntimePolicy.consumesEvents !== false) errors.push('event runtime must not consume events');
  if (syntheticEventRuntimePolicy.persistsEventEnvelopes !== false) errors.push('event runtime must not persist envelopes');
  if (syntheticEventRuntimePolicy.createsDeadLetters !== false) errors.push('event runtime must not create dead letters');
  if (syntheticEventRuntimePolicy.replaysEvents !== false) errors.push('event runtime must not replay events');
  if (syntheticEventRuntimePolicy.performsWorkflowRouting !== false) errors.push('event runtime must not route workflows');
  if (syntheticEventRuntimePolicy.persistsAuditRecords !== false) errors.push('event runtime must not persist audit records');
  if (syntheticEventRuntimePolicy.performsDatabaseAccess !== false) errors.push('event runtime must not access databases');
  if (syntheticEventRuntimePolicy.productBehaviorImplemented !== false) errors.push('event runtime must not implement product behavior');
  if (snapshot.storeType !== 'process_local_in_memory_synthetic_event_store') errors.push('snapshot store type mismatch');

  return Object.freeze({
    ok: errors.length === 0,
    errors: Object.freeze(errors),
    specGapId: syntheticEventRuntimePolicy.specGapId,
    catalogEventCount: syntheticEventRuntimePolicy.catalogEventCount,
    recordedEventCount: snapshot.eventRecords.length,
    importOnlyRuntimeImplemented: syntheticEventRuntimePolicy.importOnlyRuntimeImplemented,
    forbiddenExportNamesPresent: Object.freeze([]),
    eventBehaviorImplemented: false,
    productBehaviorImplemented: false
  });
}

export const syntheticEventCatalogEnforcementSafety = Object.freeze({
  syntheticDataOnly: true,
  catalogEnforcementHardened: true,
  acceptsCanonicalCatalogNamesOnly: true,
  rejectsLegacyAliases: true,
  rejectsUnknownEventNames: true,
  rawInputEchoed: false,
  startsEventBus: false,
  registersProducers: false,
  registersConsumers: false,
  emitsEvents: false,
  publishesEvents: false,
  consumesEvents: false,
  subscribesToEvents: false,
  persistsEventEnvelopes: false,
  createsDeadLetters: false,
  replaysEvents: false,
  advancesWorkflowFromEvents: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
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

export const syntheticEventCatalogEnforcementPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1146',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'dev_synthetic_event_catalog_enforcement_hardening',
  catalogSource: eventCatalogPath,
  catalogEventCount: eventCatalog.length,
  moduleCount: new Set(eventCatalog.map((event) => event.module_code)).size,
  supportedSchemaVersions,
  acceptedEventNamePolicy: 'canonical_event_catalog_names_only',
  legacyAliasPolicy: 'documentation_only_rejected_for_runtime',
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1146-event-runtime-catalog-enforcement-hardening.md',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json',
    'packages/events/src/index.mjs'
  ]),
  safety: syntheticEventCatalogEnforcementSafety
});

export function buildSyntheticEventCatalogEnforcementReport() {
  const snapshot = processLocalSyntheticEventSnapshot;
  const knownEventResponse = handleSyntheticEventRuntimeRequest({
    action: 'record_synthetic_event',
    eventName: 'task.created',
    syntheticEventKey: 'catalog-enforcement-task-created',
    requestId: 'catalog-enforcement-report',
    tenantLabel: 'synthetic_tenant_reference_site',
    actorRoleLabel: 'M04 workflow reviewer'
  });
  const legacyAliasResponse = handleSyntheticEventRuntimeRequest({
    action: 'record_synthetic_event',
    eventName: 'room.occupied',
    syntheticEventKey: 'catalog-enforcement-legacy'
  });
  const unknownEventResponse = handleSyntheticEventRuntimeRequest({
    action: 'record_synthetic_event',
    eventName: 'patient Jane Doe MRN 123',
    syntheticEventKey: 'catalog-enforcement-unknown'
  });
  processLocalSyntheticEventSnapshot = snapshot;
  const unsafeSerialized = JSON.stringify({ legacyAliasResponse, unknownEventResponse });
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN 123', 'room.occupied', 'DOB', 'SSN', 'phone', 'email', 'secret', 'token']);

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: syntheticEventCatalogEnforcementPolicy,
    knownEventResponse,
    legacyAliasResponse,
    unknownEventResponse,
    catalogEventCount: eventCatalog.length,
    schemaVersionCount: supportedSchemaVersions.length,
    moduleCount: syntheticEventCatalogEnforcementPolicy.moduleCount,
    taskCreatedSchemaVersion: eventSchemasByName['task.created']?.schemaVersion,
    sourceReferences: syntheticEventCatalogEnforcementPolicy.sourceArtifacts,
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => unsafeSerialized.toLowerCase().includes(substring.toLowerCase()))),
    safety: syntheticEventCatalogEnforcementSafety
  });
}

export function validateSyntheticEventCatalogEnforcement() {
  const report = buildSyntheticEventCatalogEnforcementReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('synthetic event catalog enforcement policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1146') errors.push('synthetic event catalog enforcement must cite SPEC_GAP-1146');
  if (report.catalogEventCount !== 211) errors.push('event catalog count must remain 211');
  if (report.moduleCount !== 36) errors.push('event catalog module count must remain 36');
  if (report.knownEventResponse.errors.length !== 0) errors.push('known catalog event must be accepted');
  if (report.knownEventResponse.data?.eventRecords[0]?.schemaVersion !== report.taskCreatedSchemaVersion) errors.push('known event schema version must match catalog');
  if (report.legacyAliasResponse.errors[0]?.code !== 'SYNTHETIC_EVENT_LEGACY_ALIAS_NOT_RUNTIME') errors.push('legacy aliases must be rejected');
  if (report.unknownEventResponse.errors[0]?.code !== 'SYNTHETIC_EVENT_UNKNOWN_EVENT_NAME') errors.push('unknown event names must be rejected');
  if (report.forbiddenMatches.length !== 0) errors.push(`synthetic event catalog enforcement echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(syntheticEventCatalogEnforcementSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'catalogEnforcementHardened' ||
      key === 'acceptsCanonicalCatalogNamesOnly' ||
      key === 'rejectsLegacyAliases' ||
      key === 'rejectsUnknownEventNames'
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

const syntheticEventEnvelopeSourceSqlObjects = Object.freeze(['aura.event_store', 'aura.m26_event_envelope']);

export const syntheticEventEnvelopePersistenceDecisionSafety = Object.freeze({
  syntheticDataOnly: true,
  decisionPacketImplemented: true,
  databasePersistenceImplemented: false,
  databaseClientConfigured: false,
  liveDatabaseConnectionConfigured: false,
  sqlMigrationAdded: false,
  sqlStatementExecuted: false,
  performsDatabaseAccess: false,
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
  startsEventBus: false,
  registersProducers: false,
  registersConsumers: false,
  emitsEvents: false,
  publishesEvents: false,
  consumesEvents: false,
  subscribesToEvents: false,
  persistsEventEnvelopes: false,
  createsDeadLetters: false,
  replaysEvents: false,
  advancesWorkflowFromEvents: false,
  createsAuditProjection: false,
  persistsAuditRecords: false,
  performsWorkflowRouting: false,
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

export const syntheticEventEnvelopePersistenceDecisionPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1147',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'synthetic_event_envelope_persistence_decision_packet_only',
  sourceSqlObjects: syntheticEventEnvelopeSourceSqlObjects,
  catalogSource: eventCatalogPath,
  catalogEventCount: eventCatalog.length,
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  eventBusAuthorized: false,
  durablePersistenceAuthorized: false,
  implementationAuthorized: false,
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1147-synthetic-event-envelope-persistence-decision.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.event_store',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m26_event_envelope',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json',
    'packages/events/src/index.mjs'
  ]),
  safety: syntheticEventEnvelopePersistenceDecisionSafety
});

export const syntheticEventEnvelopePersistenceDecisionMatrix = deepFreeze([
  {
    category: 'schema_labels',
    currentDecision: 'use_event_store_and_m26_event_envelope_labels_only',
    sourceReferences: syntheticEventEnvelopeSourceSqlObjects,
    currentStatus: 'decision_ready_future_implementation_blocked',
    blocksCurrentDurableWrite: true
  },
  {
    category: 'tenant_labels',
    currentDecision: 'synthetic_tenant_reference_site_label_only',
    sourceReferences: Object.freeze(['tenant_id']),
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  },
  {
    category: 'idempotency',
    currentDecision: 'syntheticEventKey_is_process_local_only',
    sourceReferences: Object.freeze(['idempotency_key']),
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  },
  {
    category: 'reset_and_rollback',
    currentDecision: 'process_local_reset_and_snapshot_restore_probe_only',
    sourceReferences: Object.freeze(['reset_synthetic_events', 'rollback_probe']),
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  },
  {
    category: 'audit_boundary',
    currentDecision: 'auditRef_remains_not_persisted',
    sourceReferences: Object.freeze(['auditRef']),
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  },
  {
    category: 'dead_letter_boundary',
    currentDecision: 'dead_letter_persistence_blocked',
    sourceReferences: Object.freeze(['aura.m25_dead_letter_event']),
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  },
  {
    category: 'event_bus_boundary',
    currentDecision: 'event_bus_producer_consumer_transport_blocked',
    sourceReferences: Object.freeze(['eventRuntimePlanningContract']),
    currentStatus: 'blocked_until_future_spec_gap',
    blocksCurrentDurableWrite: true
  }
]);

export function buildSyntheticEventEnvelopePersistenceDecisionReport() {
  const catalogValidation = validateSyntheticEventCatalogEnforcement();
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN 123', 'DOB', 'SSN', 'phone', 'email', 'secret', 'token', 'clinical text', 'billing text']);
  const serialized = JSON.stringify({
    policy: syntheticEventEnvelopePersistenceDecisionPolicy,
    matrix: syntheticEventEnvelopePersistenceDecisionMatrix
  });

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: syntheticEventEnvelopePersistenceDecisionPolicy,
    sourceSqlObjects: syntheticEventEnvelopeSourceSqlObjects,
    decisionMatrix: syntheticEventEnvelopePersistenceDecisionMatrix,
    catalogValidationOk: catalogValidation.ok,
    nextRequiredDecisions: Object.freeze([
      'tenant_identity_mapping',
      'event_envelope_storage_schema_policy',
      'idempotency_and_deduplication_policy',
      'reset_seed_and_cleanup_policy',
      'audit_projection_policy',
      'dead_letter_storage_policy',
      'event_bus_transport_policy'
    ]),
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => serialized.toLowerCase().includes(substring.toLowerCase()))),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    safety: syntheticEventEnvelopePersistenceDecisionSafety
  });
}

export function validateSyntheticEventEnvelopePersistenceDecision() {
  const report = buildSyntheticEventEnvelopePersistenceDecisionReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('synthetic event envelope persistence decision policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1147') errors.push('synthetic event envelope persistence decision must cite SPEC_GAP-1147');
  if (report.sourceSqlObjects.length !== 2) errors.push('event persistence decision must cite two source SQL objects');
  if (report.decisionMatrix.length !== 7) errors.push('event persistence decision matrix must cover seven categories');
  if (report.catalogValidationOk !== true) errors.push('catalog enforcement validation must pass');
  if (report.policy.durablePersistenceAuthorized !== false) errors.push('durable event persistence must remain unauthorized');
  if (report.policy.eventBusAuthorized !== false) errors.push('event bus must remain unauthorized');
  if (report.policy.implementationAuthorized !== false) errors.push('event persistence implementation must remain blocked');
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible role scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`synthetic event persistence decision echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(syntheticEventEnvelopePersistenceDecisionSafety)) {
    if (key === 'syntheticDataOnly' || key === 'decisionPacketImplemented') {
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

export const syntheticEventEnvelopeDbSchemaDecisionSafety = Object.freeze({
  syntheticDataOnly: true,
  decisionPacketImplemented: true,
  sourceSqlObjectsSelected: true,
  tenantLabelDecisionDefined: true,
  idempotencyBoundaryDefined: true,
  resetRollbackBoundaryDefined: true,
  auditBoundaryDefined: true,
  eventBusBoundaryDefined: true,
  databasePersistenceImplemented: false,
  databaseClientConfigured: false,
  liveDatabaseConnectionConfigured: false,
  sqlMigrationAdded: false,
  sqlStatementExecuted: false,
  performsDatabaseAccess: false,
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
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
  persistsAuditRecords: false,
  performsWorkflowRouting: false,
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

export const syntheticEventEnvelopeDbSchemaDecisionPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1165',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'event_envelope_db_schema_decision_packet_only',
  sourceSqlObjects: syntheticEventEnvelopeSourceSqlObjects,
  selectedSourceSqlObjects: syntheticEventEnvelopeSourceSqlObjects,
  deferredSourceSqlObjects: Object.freeze(['aura.m25_dead_letter_event', 'aura.m34_event_replay_job']),
  tenantLabelPolicy: 'synthetic_tenant_reference_site_label_only_until_future_identity_mapping_spec_gap',
  idempotencyPolicy: 'syntheticEventKey_process_local_only_until_future_durable_deduplication_spec_gap',
  resetPolicy: 'process_local_reset_only_no_durable_cleanup',
  rollbackPolicy: 'process_local_snapshot_restore_probe_only_no_database_rollback',
  auditRefPolicy: 'not_persisted',
  eventBusPolicy: 'event_names_are_catalog_metadata_no_event_bus_transport',
  catalogEventCount: eventCatalog.length,
  predecessorDecisionSpecGapId: syntheticEventEnvelopePersistenceDecisionPolicy.specGapId,
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1165-event-envelope-db-schema-decision.md',
    'docs/spec-gaps/SPEC_GAP-1147-synthetic-event-envelope-persistence-decision.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.event_store',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m26_event_envelope',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json',
    'packages/events/src/index.mjs'
  ]),
  durablePersistenceAuthorized: false,
  eventBusAuthorized: false,
  implementationAuthorized: false,
  safety: syntheticEventEnvelopeDbSchemaDecisionSafety
});

export const syntheticEventEnvelopeDbSchemaDecisionMatrix = deepFreeze([
  {
    category: 'source_objects',
    decision: 'use_event_store_and_m26_event_envelope_as_schema_labels_only',
    sourceReferences: syntheticEventEnvelopeSourceSqlObjects,
    durableWriteAuthorized: false
  },
  {
    category: 'tenant_labels',
    decision: 'synthetic_tenant_reference_site_label_only',
    sourceReferences: Object.freeze(['tenant_id']),
    durableWriteAuthorized: false
  },
  {
    category: 'idempotency',
    decision: 'syntheticEventKey_is_process_local_idempotency_key',
    sourceReferences: Object.freeze(['syntheticEventKey', 'idempotency_key']),
    durableWriteAuthorized: false
  },
  {
    category: 'reset_rollback',
    decision: 'process_local_reset_and_snapshot_probe_only',
    sourceReferences: Object.freeze(['reset_synthetic_events', 'rollback_probe']),
    durableWriteAuthorized: false
  },
  {
    category: 'audit_boundary',
    decision: 'auditRef_not_persisted_no_audit_projection',
    sourceReferences: Object.freeze(['auditRef']),
    durableWriteAuthorized: false
  },
  {
    category: 'event_bus_boundary',
    decision: 'no_producer_consumer_transport_or_subscription',
    sourceReferences: Object.freeze(['docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json']),
    durableWriteAuthorized: false
  }
]);

export const syntheticEventEnvelopeSqlMigrationDecisionSafety = Object.freeze({
  syntheticDataOnly: true,
  decisionPacketImplemented: true,
  noSqlMigrationDecisionImplemented: true,
  sqlMigrationAdded: false,
  sqlMigrationScaffoldAdded: false,
  sqlStatementGenerated: false,
  sqlStatementExecuted: false,
  databaseClientConfigured: false,
  liveDatabaseConnectionConfigured: false,
  performsDatabaseAccess: false,
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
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
  persistsAuditRecords: false,
  performsWorkflowRouting: false,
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

export const syntheticEventEnvelopeSqlMigrationDecisionPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1166',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'event_envelope_no_sql_migration_decision_packet',
  sourceSqlObjects: syntheticEventEnvelopeSourceSqlObjects,
  migrationDecision: 'no_sql_migration_or_scaffold_in_this_tranche',
  reason:
    'checkpoint 75 is limited to process-local synthetic event-envelope state and dev-route review; durable event storage requires later tenant, audit, retention, rollback, dead-letter, replay, and event-bus decisions',
  predecessorSpecGapId: syntheticEventEnvelopeDbSchemaDecisionPolicy.specGapId,
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1166-event-envelope-sql-migration-decision.md',
    'docs/spec-gaps/SPEC_GAP-1165-event-envelope-db-schema-decision.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.event_store',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m26_event_envelope',
    'packages/events/src/index.mjs'
  ]),
  durablePersistenceAuthorized: false,
  sqlMigrationAuthorized: false,
  eventBusAuthorized: false,
  implementationAuthorized: false,
  safety: syntheticEventEnvelopeSqlMigrationDecisionSafety
});

export function buildSyntheticEventEnvelopeDbSchemaDecisionReport() {
  const predecessorValidation = validateSyntheticEventEnvelopePersistenceDecision();
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN 123', 'DOB', 'SSN', 'phone', 'email', 'secret', 'token', 'clinical text', 'billing text']);
  const serialized = JSON.stringify({
    policy: syntheticEventEnvelopeDbSchemaDecisionPolicy,
    matrix: syntheticEventEnvelopeDbSchemaDecisionMatrix
  });

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: syntheticEventEnvelopeDbSchemaDecisionPolicy,
    predecessorValidationOk: predecessorValidation.ok,
    sourceSqlObjects: syntheticEventEnvelopeSourceSqlObjects,
    decisionMatrix: syntheticEventEnvelopeDbSchemaDecisionMatrix,
    catalogEventCount: eventCatalog.length,
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => serialized.toLowerCase().includes(substring.toLowerCase()))),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    safety: syntheticEventEnvelopeDbSchemaDecisionSafety
  });
}

export function validateSyntheticEventEnvelopeDbSchemaDecision() {
  const report = buildSyntheticEventEnvelopeDbSchemaDecisionReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('synthetic event envelope DB schema decision must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1165') errors.push('synthetic event envelope DB schema decision must cite SPEC_GAP-1165');
  if (report.predecessorValidationOk !== true) errors.push('predecessor event envelope persistence decision validation must pass');
  if (report.sourceSqlObjects.length !== 2) errors.push('event envelope DB schema decision must select two source SQL objects');
  if (report.decisionMatrix.length !== 6) errors.push('event envelope DB schema decision matrix must cover six categories');
  if (report.catalogEventCount !== 211) errors.push('event catalog count must remain 211');
  if (report.policy.durablePersistenceAuthorized !== false) errors.push('durable persistence must remain unauthorized');
  if (report.policy.eventBusAuthorized !== false) errors.push('event bus must remain unauthorized');
  if (report.policy.implementationAuthorized !== false) errors.push('event DB schema implementation must remain blocked');
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible role scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`synthetic event envelope DB schema decision echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(syntheticEventEnvelopeDbSchemaDecisionSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'decisionPacketImplemented' ||
      key === 'sourceSqlObjectsSelected' ||
      key === 'tenantLabelDecisionDefined' ||
      key === 'idempotencyBoundaryDefined' ||
      key === 'resetRollbackBoundaryDefined' ||
      key === 'auditBoundaryDefined' ||
      key === 'eventBusBoundaryDefined'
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

export function buildSyntheticEventEnvelopeSqlMigrationDecisionReport() {
  const schemaValidation = validateSyntheticEventEnvelopeDbSchemaDecision();
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN 123', 'DOB', 'SSN', 'phone', 'email', 'secret', 'token', 'clinical text', 'billing text']);
  const serialized = JSON.stringify({ policy: syntheticEventEnvelopeSqlMigrationDecisionPolicy });

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: syntheticEventEnvelopeSqlMigrationDecisionPolicy,
    schemaDecisionValidationOk: schemaValidation.ok,
    sourceSqlObjects: syntheticEventEnvelopeSourceSqlObjects,
    migrationAdded: false,
    migrationScaffoldAdded: false,
    sqlGenerated: false,
    sqlExecuted: false,
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => serialized.toLowerCase().includes(substring.toLowerCase()))),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    safety: syntheticEventEnvelopeSqlMigrationDecisionSafety
  });
}

export function validateSyntheticEventEnvelopeSqlMigrationDecision() {
  const report = buildSyntheticEventEnvelopeSqlMigrationDecisionReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('synthetic event envelope SQL migration decision must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1166') errors.push('synthetic event envelope SQL migration decision must cite SPEC_GAP-1166');
  if (report.schemaDecisionValidationOk !== true) errors.push('schema decision validation must pass before SQL migration decision');
  if (report.migrationAdded !== false) errors.push('no SQL migration may be added in this tranche');
  if (report.migrationScaffoldAdded !== false) errors.push('no SQL migration scaffold may be added in this tranche');
  if (report.sqlGenerated !== false) errors.push('no SQL may be generated in this tranche');
  if (report.sqlExecuted !== false) errors.push('no SQL may be executed in this tranche');
  if (report.policy.sqlMigrationAuthorized !== false) errors.push('SQL migration must remain unauthorized');
  if (report.policy.durablePersistenceAuthorized !== false) errors.push('durable persistence must remain unauthorized');
  if (report.policy.eventBusAuthorized !== false) errors.push('event bus must remain unauthorized');
  if (report.policy.implementationAuthorized !== false) errors.push('event SQL migration implementation must remain blocked');
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible role scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`synthetic event envelope SQL migration decision echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(syntheticEventEnvelopeSqlMigrationDecisionSafety)) {
    if (key === 'syntheticDataOnly' || key === 'decisionPacketImplemented' || key === 'noSqlMigrationDecisionImplemented') {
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

function eventDatabaseDisabledBehaviorFlags() {
  return Object.freeze({
    liveDatabaseConnection: false,
    externalDatabaseAccess: false,
    databaseClientConfigured: false,
    sqlMigrationAdded: false,
    sqlStatementExecution: false,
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
    createsAuditProjection: false,
    auditPersistence: false,
    callsExternalSystems: false,
    patientMessaging: false,
    writeback: false,
    aiExecution: false,
    clinicalBehavior: false,
    billingBehavior: false,
    infectionControlBehavior: false,
    productionBehaviorImplemented: false,
    productBehaviorImplemented: false
  });
}

function buildInitialSyntheticEventEnvelopeDatabaseSnapshot() {
  return Object.freeze({
    version: 1,
    seedVersion: 'synthetic_event_envelope_seed_v1',
    storeScope: 'synthetic_event_envelope_database_harness',
    storeType: 'process_local_synthetic_database_harness',
    sourceSqlObjects: syntheticEventEnvelopeSourceSqlObjects,
    catalogEventCount: eventCatalog.length,
    eventEnvelopeRows: Object.freeze([]),
    idempotencyRecords: Object.freeze([]),
    auditRef: 'not_persisted'
  });
}

let syntheticEventEnvelopeDatabaseSnapshot = buildInitialSyntheticEventEnvelopeDatabaseSnapshot();

function syntheticEventEnvelopeDatabaseRecordForKey(syntheticEventKey) {
  return syntheticEventEnvelopeDatabaseSnapshot.eventEnvelopeRows.find((row) => row.syntheticEventKey === syntheticEventKey);
}

export const syntheticEventEnvelopeDatabaseRepositorySafety = Object.freeze({
  syntheticDataOnly: true,
  databaseBackedSyntheticPersistenceImplemented: true,
  usesSyntheticDatabaseHarness: true,
  sourceSqlObjectsMapped: true,
  deterministicResetImplemented: true,
  idempotencyImplemented: true,
  rollbackProbeImplemented: true,
  liveDatabaseConnectionConfigured: false,
  externalDatabaseAccess: false,
  databaseClientConfigured: false,
  sqlMigrationAdded: false,
  sqlStatementExecuted: false,
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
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
  createsAuditProjection: false,
  persistsAuditRecords: false,
  performsWorkflowRouting: false,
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

export const syntheticEventEnvelopeDatabaseRepositoryPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1148',
  status: 'resolved',
  selectedOption: 'option-1',
  repositoryName: 'Process-local synthetic event-envelope database harness',
  sourceSqlObjects: syntheticEventEnvelopeSourceSqlObjects,
  canonicalEnvelopeFields: canonicalRuntimeEnvelopeFields,
  allowedActions: syntheticEventRuntimeAllowedActions,
  allowedRequestLabels: syntheticEventRuntimeAllowedRequestLabels,
  storeBoundary: 'process_local_synthetic_database_harness',
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  safety: syntheticEventEnvelopeDatabaseRepositorySafety
});

export const syntheticEventEnvelopeDatabaseRepository = Object.freeze({
  storeScope: 'synthetic_event_envelope_database_harness',
  storeType: 'process_local_synthetic_database_harness',
  readSnapshot: () => syntheticEventEnvelopeDatabaseSnapshot,
  reset: resetSyntheticEventEnvelopeDatabaseRepository
});

function buildSyntheticEventEnvelopeDatabaseErrors(request, action) {
  return buildSyntheticEventRuntimeErrors(request, action);
}

function recordSyntheticEventEnvelopeDatabaseRow(request) {
  const schema = typeof request.eventName === 'string' ? eventSchemasByName[request.eventName] : undefined;
  const syntheticEventKey = sanitizeSafeToken(request.syntheticEventKey, 'synthetic-event-key');
  if (!schema) return syntheticEventEnvelopeDatabaseSnapshot;
  if (syntheticEventEnvelopeDatabaseRecordForKey(syntheticEventKey)) return syntheticEventEnvelopeDatabaseSnapshot;

  const syntheticEnvelope = buildSyntheticCatalogEnvelope({
    eventName: request.eventName,
    syntheticEventKey,
    tenantLabel: request.tenantLabel,
    correlationLabel: request.correlationLabel
  });
  const validation = validateEventEnvelope(syntheticEnvelope);

  syntheticEventEnvelopeDatabaseSnapshot = Object.freeze({
    ...syntheticEventEnvelopeDatabaseSnapshot,
    eventEnvelopeRows: Object.freeze([
      ...syntheticEventEnvelopeDatabaseSnapshot.eventEnvelopeRows,
      Object.freeze({
        syntheticRowKey: `event-envelope-row-${syntheticEventKey}`,
        sourceSqlObject: 'aura.m26_event_envelope',
        sourceEventStoreObject: 'aura.event_store',
        syntheticEventKey,
        eventName: request.eventName,
        moduleId: schema.moduleId,
        schemaVersion: schema.schemaVersion,
        tenantLabel: sanitizeLabel(request.tenantLabel, 'synthetic_tenant_reference_site', syntheticEventRuntimeAllowedTenantLabels),
        validationStatus: validation.ok ? 'valid_catalog_event' : 'invalid_catalog_event',
        payloadPolicy: 'payload_not_persisted_payload_values_not_echoed',
        emitted: false,
        consumed: false,
        persistedDurably: false,
        createsDeadLetter: false,
        replaysEvent: false,
        advancesWorkflow: false,
        auditRef: 'not_persisted',
        disabledBehaviorFlags: eventDatabaseDisabledBehaviorFlags()
      })
    ]),
    idempotencyRecords: Object.freeze([
      ...syntheticEventEnvelopeDatabaseSnapshot.idempotencyRecords,
      Object.freeze({
        idempotencyKey: syntheticEventKey,
        action: 'record_synthetic_event',
        eventName: request.eventName,
        resultLabel: 'event_envelope_recorded_once',
        auditRef: 'not_persisted'
      })
    ])
  });

  return syntheticEventEnvelopeDatabaseSnapshot;
}

export function resetSyntheticEventEnvelopeDatabaseRepository() {
  syntheticEventEnvelopeDatabaseSnapshot = buildInitialSyntheticEventEnvelopeDatabaseSnapshot();
  return syntheticEventEnvelopeDatabaseSnapshot;
}

function buildSyntheticEventEnvelopeDatabaseEnvelope({ request, action, snapshot, errors }) {
  return deepFreeze({
    requestId: sanitizeSafeToken(request.requestId, 'request-label-not-provided'),
    tenantId: sanitizeLabel(request.tenantLabel, 'synthetic_tenant_reference_site', syntheticEventRuntimeAllowedTenantLabels),
    data:
      errors.length === 0
        ? {
            moduleId: 'M26',
            actionLabel: action,
            storeScope: snapshot.storeScope,
            storeType: snapshot.storeType,
            seedVersion: snapshot.seedVersion,
            sourceSqlObjects: snapshot.sourceSqlObjects,
            catalogEventCount: snapshot.catalogEventCount,
            eventEnvelopeRowCount: snapshot.eventEnvelopeRows.length,
            idempotencyRecordCount: snapshot.idempotencyRecords.length,
            eventEnvelopeRows: snapshot.eventEnvelopeRows,
            idempotencyRecords: snapshot.idempotencyRecords,
            sourceLabels: syntheticEventEnvelopePersistenceDecisionPolicy.sourceArtifacts,
            disabledBehaviorFlags: eventDatabaseDisabledBehaviorFlags()
          }
        : null,
    warnings: Object.freeze([
      Object.freeze({
        code: 'SYNTHETIC_EVENT_ENVELOPE_DB_HARNESS_ONLY',
        message: 'Synthetic event envelope persistence uses an in-process harness and is not durable event storage'
      })
    ]),
    errors: Object.freeze(errors),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false,
      actorRoleLabel: sanitizeLabel(request.actorRoleLabel, 'synthetic_event_reviewer', syntheticEventRuntimeAllowedActorRoleLabels)
    })
  });
}

export function handleSyntheticEventEnvelopeDatabaseRequest(request = {}) {
  const action = typeof request.action === 'string' ? request.action : 'read_event_snapshot';
  const errors = buildSyntheticEventEnvelopeDatabaseErrors(request, action);
  let snapshot = syntheticEventEnvelopeDatabaseSnapshot;

  if (errors.length === 0 && action === 'record_synthetic_event') {
    snapshot = recordSyntheticEventEnvelopeDatabaseRow(request);
  } else if (errors.length === 0 && action === 'reset_synthetic_events') {
    snapshot = resetSyntheticEventEnvelopeDatabaseRepository();
  }

  return buildSyntheticEventEnvelopeDatabaseEnvelope({ request, action, snapshot, errors });
}

export function runSyntheticEventEnvelopeDatabaseRollbackProbe() {
  const before = syntheticEventEnvelopeDatabaseSnapshot;
  const recordResponse = handleSyntheticEventEnvelopeDatabaseRequest({
    action: 'record_synthetic_event',
    eventName: 'task.created',
    syntheticEventKey: 'event-db-rollback-probe'
  });
  const afterMutation = syntheticEventEnvelopeDatabaseSnapshot;
  syntheticEventEnvelopeDatabaseSnapshot = before;

  return deepFreeze({
    ok: recordResponse.errors.length === 0 && afterMutation.eventEnvelopeRows.length === before.eventEnvelopeRows.length + 1 && syntheticEventEnvelopeDatabaseSnapshot === before,
    sourceSqlObjects: syntheticEventEnvelopeSourceSqlObjects,
    rollbackMode: 'process_local_snapshot_restore_probe_only',
    durableRollbackExecuted: false,
    performsDatabaseAccess: false,
    auditRef: 'not_persisted'
  });
}

export function buildSyntheticEventEnvelopeDatabaseRepositoryReport() {
  resetSyntheticEventEnvelopeDatabaseRepository();
  const readResponse = handleSyntheticEventEnvelopeDatabaseRequest({ action: 'read_event_snapshot' });
  const recordResponse = handleSyntheticEventEnvelopeDatabaseRequest({
    action: 'record_synthetic_event',
    eventName: 'task.created',
    syntheticEventKey: 'event-db-task-created',
    requestId: 'event-db-record',
    tenantLabel: 'synthetic_tenant_reference_site',
    actorRoleLabel: 'M04 workflow reviewer',
    correlationLabel: 'event-db-workflow-correlation'
  });
  const repeatedRecordResponse = handleSyntheticEventEnvelopeDatabaseRequest({
    action: 'record_synthetic_event',
    eventName: 'task.created',
    syntheticEventKey: 'event-db-task-created'
  });
  const unknownEventResponse = handleSyntheticEventEnvelopeDatabaseRequest({
    action: 'record_synthetic_event',
    eventName: 'patient Jane Doe MRN 123',
    syntheticEventKey: 'event-db-unknown'
  });
  const legacyAliasResponse = handleSyntheticEventEnvelopeDatabaseRequest({
    action: 'record_synthetic_event',
    eventName: 'room.occupied',
    syntheticEventKey: 'event-db-legacy'
  });
  const unsupportedActionResponse = handleSyntheticEventEnvelopeDatabaseRequest({
    action: 'publish_event',
    eventName: 'task.created',
    syntheticEventKey: 'event-db-publish'
  });
  const rollbackProbe = runSyntheticEventEnvelopeDatabaseRollbackProbe();
  const resetResponse = handleSyntheticEventEnvelopeDatabaseRequest({ action: 'reset_synthetic_events' });
  const unsafeSerialized = JSON.stringify({ unknownEventResponse, legacyAliasResponse, unsupportedActionResponse });
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN 123', 'room.occupied', 'publish_event', 'DOB', 'SSN', 'phone', 'email', 'secret', 'token']);

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: syntheticEventEnvelopeDatabaseRepositoryPolicy,
    readResponse,
    recordResponse,
    repeatedRecordResponse,
    resetResponse,
    unknownEventResponse,
    legacyAliasResponse,
    unsupportedActionResponse,
    rollbackProbe,
    sourceSqlObjects: syntheticEventEnvelopeSourceSqlObjects,
    eventEnvelopeRowCountAfterRepeat: repeatedRecordResponse.data.eventEnvelopeRowCount,
    idempotencyRecordCountAfterRepeat: repeatedRecordResponse.data.idempotencyRecordCount,
    resetEventEnvelopeRowCount: resetResponse.data.eventEnvelopeRowCount,
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => unsafeSerialized.toLowerCase().includes(substring.toLowerCase()))),
    safety: syntheticEventEnvelopeDatabaseRepositorySafety
  });
}

export function validateSyntheticEventEnvelopeDatabaseRepository() {
  const report = buildSyntheticEventEnvelopeDatabaseRepositoryReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('synthetic event envelope DB repository policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1148') errors.push('synthetic event envelope DB repository must cite SPEC_GAP-1148');
  if (report.sourceSqlObjects.length !== 2) errors.push('synthetic event envelope DB repository must map two source SQL objects');
  if (report.readResponse.data.catalogEventCount !== 211) errors.push('event catalog count must remain 211');
  if (report.recordResponse.errors.length !== 0) errors.push('known event record must succeed');
  if (report.eventEnvelopeRowCountAfterRepeat !== 1) errors.push('event envelope records must be idempotent');
  if (report.idempotencyRecordCountAfterRepeat !== 1) errors.push('idempotency records must remain one for repeated event key');
  if (report.resetEventEnvelopeRowCount !== 0) errors.push('reset must clear process-local event envelope rows');
  if (report.rollbackProbe.ok !== true) errors.push('rollback probe must pass');
  if (report.unknownEventResponse.data !== null) errors.push('unknown event response must not include data');
  if (report.legacyAliasResponse.data !== null) errors.push('legacy alias response must not include data');
  if (report.unsupportedActionResponse.data !== null) errors.push('unsupported action response must not include data');
  if (report.forbiddenMatches.length !== 0) errors.push(`synthetic event DB repository echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);
  if (report.recordResponse.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.recordResponse.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible role scaffolding only');

  for (const [key, value] of Object.entries(syntheticEventEnvelopeDatabaseRepositorySafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'databaseBackedSyntheticPersistenceImplemented' ||
      key === 'usesSyntheticDatabaseHarness' ||
      key === 'sourceSqlObjectsMapped' ||
      key === 'deterministicResetImplemented' ||
      key === 'idempotencyImplemented' ||
      key === 'rollbackProbeImplemented'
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

const deadLetterReplaySourceSqlObjects = Object.freeze(['aura.m25_dead_letter_event', 'aura.m34_event_replay_job']);

export const syntheticEventDeadLetterReplayDecisionSafety = Object.freeze({
  syntheticDataOnly: true,
  decisionPacketImplemented: true,
  deadLetterPreviewAllowed: true,
  replayPreviewAllowed: true,
  deadLetterPersistenceImplemented: false,
  replayExecutionImplemented: false,
  replayJobCreationImplemented: false,
  startsEventBus: false,
  registersProducers: false,
  registersConsumers: false,
  emitsEvents: false,
  publishesEvents: false,
  consumesEvents: false,
  subscribesToEvents: false,
  persistsEventEnvelopes: false,
  createsDeadLetters: false,
  replaysEvents: false,
  advancesWorkflowFromEvents: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  performsWorkflowRouting: false,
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

export const syntheticEventDeadLetterReplayDecisionPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1149',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_dead_letter_replay_decision_packet',
  sourceSqlObjects: deadLetterReplaySourceSqlObjects,
  catalogSource: eventCatalogPath,
  operatorReviewRequired: true,
  executableReplayAuthorized: false,
  deadLetterPersistenceAuthorized: false,
  implementationAuthorized: false,
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1149-event-dead-letter-replay-decision-packet.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m25_dead_letter_event',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m34_event_replay_job',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json',
    'packages/events/src/index.mjs'
  ]),
  safety: syntheticEventDeadLetterReplayDecisionSafety
});

export const syntheticEventDeadLetterReplayDecisionMatrix = deepFreeze([
  {
    category: 'dead_letter_storage',
    currentDecision: 'metadata_only_no_dead_letter_records_created',
    sourceReference: 'aura.m25_dead_letter_event',
    currentStatus: 'blocked_until_future_spec_gap'
  },
  {
    category: 'replay_job_storage',
    currentDecision: 'metadata_only_no_replay_jobs_created',
    sourceReference: 'aura.m34_event_replay_job',
    currentStatus: 'blocked_until_future_spec_gap'
  },
  {
    category: 'replay_execution',
    currentDecision: 'blocked_no_event_replay_no_workflow_advancement',
    sourceReference: 'eventRuntimePlanningContract',
    currentStatus: 'blocked_until_future_spec_gap'
  },
  {
    category: 'operator_review',
    currentDecision: 'human_review_required_before_future_execution',
    sourceReference: 'AGENTS.md',
    currentStatus: 'metadata_only_defined_for_future_review'
  }
]);

export function buildSyntheticEventDeadLetterReplayDecisionReport() {
  const eventDbValidation = validateSyntheticEventEnvelopeDatabaseRepository();
  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: syntheticEventDeadLetterReplayDecisionPolicy,
    decisionMatrix: syntheticEventDeadLetterReplayDecisionMatrix,
    eventDatabaseHarnessValidationOk: eventDbValidation.ok,
    nextRequiredDecisions: Object.freeze([
      'dead_letter_storage_authorization',
      'replay_scope_and_operator_authorization',
      'payload_redaction_policy',
      'audit_persistence_policy',
      'workflow_advancement_policy',
      'integration_side_effect_policy'
    ]),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    safety: syntheticEventDeadLetterReplayDecisionSafety
  });
}

export function validateSyntheticEventDeadLetterReplayDecision() {
  const report = buildSyntheticEventDeadLetterReplayDecisionReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('dead-letter/replay decision policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1149') errors.push('dead-letter/replay decision must cite SPEC_GAP-1149');
  if (report.decisionMatrix.length !== 4) errors.push('dead-letter/replay decision matrix must cover four categories');
  if (report.eventDatabaseHarnessValidationOk !== true) errors.push('event DB harness validation must pass before replay preview decision');
  if (report.policy.operatorReviewRequired !== true) errors.push('operator review must be required');
  if (report.policy.executableReplayAuthorized !== false) errors.push('executable replay must remain unauthorized');
  if (report.policy.deadLetterPersistenceAuthorized !== false) errors.push('dead-letter persistence must remain unauthorized');
  if (report.policy.implementationAuthorized !== false) errors.push('dead-letter/replay implementation must remain blocked');
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible role scaffolding only');

  for (const [key, value] of Object.entries(syntheticEventDeadLetterReplayDecisionSafety)) {
    if (key === 'syntheticDataOnly' || key === 'decisionPacketImplemented' || key === 'deadLetterPreviewAllowed' || key === 'replayPreviewAllowed') {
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

export const syntheticEventDeadLetterReplayPreviewSafety = Object.freeze({
  syntheticDataOnly: true,
  importOnlyPreviewImplemented: true,
  phiSafeLabelsOnly: true,
  createsDeadLetterRecords: false,
  persistsDeadLetterRecords: false,
  createsReplayJobs: false,
  replaysEvents: false,
  emitsEvents: false,
  consumesEvents: false,
  advancesWorkflowFromEvents: false,
  persistsEventEnvelopes: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  performsWorkflowRouting: false,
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

export function previewSyntheticEventDeadLetterReplay(input = {}) {
  const eventName = typeof input.eventName === 'string' ? input.eventName : undefined;
  const schema = eventName ? eventSchemasByName[eventName] : undefined;
  const syntheticSnapshot = syntheticEventEnvelopeDatabaseRepository.readSnapshot();

  return deepFreeze({
    specGapId: 'SPEC_GAP-1150',
    ok: Boolean(schema),
    eventName: schema?.eventName ?? (eventName ? 'unknown_event' : 'missing_event_name'),
    moduleId: schema?.moduleId ?? 'unknown_module',
    schemaVersion: schema?.schemaVersion ?? 'unknown_schema_version',
    syntheticEventKey: sanitizeSafeToken(input.syntheticEventKey, 'synthetic-event-key'),
    deadLetterReasonLabel: typeof input.deadLetterReasonLabel === 'string' ? 'dead_letter_reason_label_present' : 'missing_dead_letter_reason_label',
    replayIntentLabel: typeof input.replayIntentLabel === 'string' ? 'replay_intent_label_present' : 'missing_replay_intent_label',
    sourceEventEnvelopeRowCount: syntheticSnapshot.eventEnvelopeRows.length,
    sourceSqlObjects: deadLetterReplaySourceSqlObjects,
    operatorReviewRequired: true,
    rawInputEchoed: false,
    createsDeadLetterRecords: false,
    createsReplayJobs: false,
    replaysEvents: false,
    advancesWorkflowFromEvents: false,
    performsDatabaseAccess: false,
    productBehaviorImplemented: false
  });
}

export function buildSyntheticEventDeadLetterReplayPreviewReport() {
  resetSyntheticEventEnvelopeDatabaseRepository();
  const recordResponse = handleSyntheticEventEnvelopeDatabaseRequest({
    action: 'record_synthetic_event',
    eventName: 'task.created',
    syntheticEventKey: 'dead-letter-preview-source-event'
  });
  const knownPreview = previewSyntheticEventDeadLetterReplay({
    eventName: 'task.created',
    syntheticEventKey: 'dead-letter-preview-source-event',
    deadLetterReasonLabel: 'validation_failure_label',
    replayIntentLabel: 'operator_review_only'
  });
  const unknownPreview = previewSyntheticEventDeadLetterReplay({
    eventName: 'patient Jane Doe MRN 123',
    syntheticEventKey: 'patient Jane Doe MRN 123',
    deadLetterReasonLabel: 'raw clinical text',
    replayIntentLabel: 'publish event'
  });
  const unsafeSerialized = JSON.stringify({ unknownPreview });
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN 123', 'raw clinical text', 'publish event', 'DOB', 'SSN', 'secret', 'token']);

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: Object.freeze({
      specGapId: 'SPEC_GAP-1150',
      status: 'resolved',
      selectedOption: 'option-1',
      implementation: 'import_only_dead_letter_replay_preview_helper'
    }),
    predecessorDecisionValidationOk: validateSyntheticEventDeadLetterReplayDecision().ok,
    recordResponse,
    knownPreview,
    unknownPreview,
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => unsafeSerialized.toLowerCase().includes(substring.toLowerCase()))),
    safety: syntheticEventDeadLetterReplayPreviewSafety
  });
}

export function validateSyntheticEventDeadLetterReplayPreview() {
  const report = buildSyntheticEventDeadLetterReplayPreviewReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('dead-letter/replay preview policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1150') errors.push('dead-letter/replay preview must cite SPEC_GAP-1150');
  if (report.predecessorDecisionValidationOk !== true) errors.push('dead-letter/replay decision validation must pass');
  if (report.recordResponse.errors.length !== 0) errors.push('source synthetic event record must succeed before preview');
  if (report.knownPreview.ok !== true) errors.push('known event preview must be ok');
  if (report.knownPreview.createsDeadLetterRecords !== false) errors.push('preview must not create dead letters');
  if (report.knownPreview.createsReplayJobs !== false) errors.push('preview must not create replay jobs');
  if (report.knownPreview.replaysEvents !== false) errors.push('preview must not replay events');
  if (report.knownPreview.advancesWorkflowFromEvents !== false) errors.push('preview must not advance workflows');
  if (report.unknownPreview.ok !== false) errors.push('unknown event preview must fail safely');
  if (report.unknownPreview.eventName !== 'unknown_event') errors.push('unknown event name must be redacted');
  if (report.unknownPreview.rawInputEchoed !== false) errors.push('unknown preview must not echo raw input');
  if (report.forbiddenMatches.length !== 0) errors.push(`dead-letter/replay preview echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(syntheticEventDeadLetterReplayPreviewSafety)) {
    if (key === 'syntheticDataOnly' || key === 'importOnlyPreviewImplemented' || key === 'phiSafeLabelsOnly') {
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

export const syntheticEventDeadLetterPersistenceDecisionSafety = Object.freeze({
  syntheticDataOnly: true,
  decisionPacketImplemented: true,
  sourceSqlObjectSelected: true,
  redactionBoundaryDefined: true,
  retentionBoundaryDefined: true,
  noReplayPolicyDefined: true,
  deadLetterPersistenceImplemented: false,
  createsDeadLetterRecords: false,
  persistsDeadLetterRecords: false,
  readsDeadLetterRecords: false,
  updatesDeadLetterRecords: false,
  deletesDeadLetterRecords: false,
  startsEventBus: false,
  registersProducers: false,
  registersConsumers: false,
  emitsEvents: false,
  publishesEvents: false,
  consumesEvents: false,
  subscribesToEvents: false,
  persistsEventEnvelopes: false,
  createsReplayJobs: false,
  replaysEvents: false,
  advancesWorkflowFromEvents: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  performsWorkflowRouting: false,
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

export const syntheticEventDeadLetterPersistenceDecisionPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1168',
  predecessorSpecGapIds: Object.freeze(['SPEC_GAP-1149', 'SPEC_GAP-1165', 'SPEC_GAP-1166', 'SPEC_GAP-1167']),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_dead_letter_persistence_decision',
  sourceSqlObject: 'aura.m25_dead_letter_event',
  tenantBoundary: 'tenant_label_only_no_enforcement',
  idempotencyBoundary: 'synthetic_dead_letter_key_label_only',
  redactionBoundary: 'store_safe_event_labels_counts_and_error_codes_only',
  retentionBoundary: 'future_policy_required_before_storage',
  auditBoundary: 'auditRef_not_persisted',
  replayFromDeadLetterAuthorized: false,
  durableDeadLetterPersistenceAuthorized: false,
  liveDatabaseAccessAuthorized: false,
  implementationAuthorized: false,
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1168-event-dead-letter-persistence-decision.md',
    'docs/spec-gaps/SPEC_GAP-1149-event-dead-letter-replay-decision-packet.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m25_dead_letter_event',
    'packages/events/src/index.mjs'
  ]),
  safety: syntheticEventDeadLetterPersistenceDecisionSafety
});

export const syntheticEventDeadLetterPersistenceDecisionMatrix = deepFreeze([
  {
    category: 'storage',
    sourceReference: 'aura.m25_dead_letter_event',
    currentDecision: 'source_object_label_only_no_dead_letter_records',
    currentStatus: 'blocked_until_future_spec_gap'
  },
  {
    category: 'redaction',
    sourceReference: 'event_validation_error_catalog',
    currentDecision: 'safe_labels_counts_and_error_codes_only_no_payload_snippets',
    currentStatus: 'metadata_only_defined_for_future_review'
  },
  {
    category: 'audit',
    sourceReference: 'auditRef',
    currentDecision: 'auditRef_not_persisted_no_audit_access_log_write',
    currentStatus: 'blocked_until_future_spec_gap'
  },
  {
    category: 'retention',
    sourceReference: 'future_dead_letter_retention_policy',
    currentDecision: 'retention_policy_required_before_storage',
    currentStatus: 'blocked_until_future_spec_gap'
  },
  {
    category: 'replay',
    sourceReference: 'eventRuntimePlanningContract',
    currentDecision: 'dead_letters_do_not_authorize_replay_execution',
    currentStatus: 'blocked_until_future_spec_gap'
  }
]);

export function buildSyntheticEventDeadLetterPersistenceDecisionReport() {
  const predecessorDecision = validateSyntheticEventDeadLetterReplayDecision();
  const schemaDecision = validateSyntheticEventEnvelopeDbSchemaDecision();
  const sqlMigrationDecision = validateSyntheticEventEnvelopeSqlMigrationDecision();
  const eventDbHarness = validateSyntheticEventEnvelopeDatabaseRepository();
  const serialized = JSON.stringify({
    policy: syntheticEventDeadLetterPersistenceDecisionPolicy,
    matrix: syntheticEventDeadLetterPersistenceDecisionMatrix
  });
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN 123', 'DOB', 'SSN', 'secret', 'token', 'clinical text', 'billing text']);

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: syntheticEventDeadLetterPersistenceDecisionPolicy,
    decisionMatrix: syntheticEventDeadLetterPersistenceDecisionMatrix,
    predecessorValidations: Object.freeze({
      deadLetterReplayDecision: predecessorDecision.ok,
      eventEnvelopeDbSchemaDecision: schemaDecision.ok,
      eventEnvelopeSqlMigrationDecision: sqlMigrationDecision.ok,
      eventEnvelopeDatabaseRepository: eventDbHarness.ok
    }),
    sourceSqlObject: syntheticEventDeadLetterPersistenceDecisionPolicy.sourceSqlObject,
    nextRequiredDecisions: Object.freeze([
      'durable_dead_letter_storage_authorization',
      'tenant_isolation_and_retention_policy',
      'dead_letter_payload_redaction_policy',
      'dead_letter_audit_persistence_policy',
      'dead_letter_replay_eligibility_policy',
      'dead_letter_rollback_policy'
    ]),
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => serialized.toLowerCase().includes(substring.toLowerCase()))),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    safety: syntheticEventDeadLetterPersistenceDecisionSafety
  });
}

export function validateSyntheticEventDeadLetterPersistenceDecision() {
  const report = buildSyntheticEventDeadLetterPersistenceDecisionReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('dead-letter persistence decision must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1168') errors.push('dead-letter persistence decision must cite SPEC_GAP-1168');
  if (report.policy.sourceSqlObject !== 'aura.m25_dead_letter_event') errors.push('dead-letter persistence decision must cite aura.m25_dead_letter_event');
  if (report.decisionMatrix.length !== 5) errors.push('dead-letter persistence matrix must cover five categories');
  if (Object.values(report.predecessorValidations).some((ok) => ok !== true)) errors.push('predecessor validations must pass');
  if (report.policy.replayFromDeadLetterAuthorized !== false) errors.push('dead letters must not authorize replay');
  if (report.policy.durableDeadLetterPersistenceAuthorized !== false) errors.push('durable dead-letter persistence must remain blocked');
  if (report.policy.liveDatabaseAccessAuthorized !== false) errors.push('live database access must remain blocked');
  if (report.policy.implementationAuthorized !== false) errors.push('dead-letter persistence implementation must remain blocked');
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`dead-letter persistence decision echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(syntheticEventDeadLetterPersistenceDecisionSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'decisionPacketImplemented' ||
      key === 'sourceSqlObjectSelected' ||
      key === 'redactionBoundaryDefined' ||
      key === 'retentionBoundaryDefined' ||
      key === 'noReplayPolicyDefined'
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

export const syntheticEventReplayJobSchemaDecisionSafety = Object.freeze({
  syntheticDataOnly: true,
  decisionPacketImplemented: true,
  sourceSqlObjectSelected: true,
  operatorAuthorizationBoundaryDefined: true,
  safetyGatesDefined: true,
  rollbackBoundaryDefined: true,
  replayJobStorageImplemented: false,
  createsReplayJobs: false,
  persistsReplayJobs: false,
  readsReplayJobs: false,
  updatesReplayJobs: false,
  deletesReplayJobs: false,
  startsEventBus: false,
  registersProducers: false,
  registersConsumers: false,
  emitsEvents: false,
  publishesEvents: false,
  consumesEvents: false,
  subscribesToEvents: false,
  createsDeadLetters: false,
  persistsDeadLetterRecords: false,
  persistsEventEnvelopes: false,
  replaysEvents: false,
  advancesWorkflowFromEvents: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  performsWorkflowRouting: false,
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

export const syntheticEventReplayJobSchemaDecisionPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1169',
  predecessorSpecGapIds: Object.freeze(['SPEC_GAP-1168', 'SPEC_GAP-1149', 'SPEC_GAP-1150']),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_replay_job_schema_decision',
  sourceSqlObject: 'aura.m34_event_replay_job',
  replayJobStorageBoundary: 'source_object_label_only_no_replay_job_records',
  operatorAuthorizationBoundary: 'future_identity_rbac_and_two_person_review_required',
  safetyGateBoundary: 'future_scope_redaction_audit_rollback_and_no_workflow_advancement_controls_required',
  rollbackBoundary: 'future_durable_rollback_policy_required_before_storage',
  replayJobStorageAuthorized: false,
  replayExecutionAuthorized: false,
  deadLetterPersistenceAuthorized: false,
  liveDatabaseAccessAuthorized: false,
  implementationAuthorized: false,
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1169-event-replay-job-schema-decision.md',
    'docs/spec-gaps/SPEC_GAP-1168-event-dead-letter-persistence-decision.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m34_event_replay_job',
    'packages/events/src/index.mjs'
  ]),
  safety: syntheticEventReplayJobSchemaDecisionSafety
});

export const syntheticEventReplayJobSchemaDecisionMatrix = deepFreeze([
  {
    category: 'schema_source',
    sourceReference: 'aura.m34_event_replay_job',
    currentDecision: 'source_object_label_only_no_replay_job_rows',
    currentStatus: 'blocked_until_future_spec_gap'
  },
  {
    category: 'operator_authorization',
    sourceReference: 'future_identity_rbac_policy',
    currentDecision: 'operator_authorization_required_before_storage_or_execution',
    currentStatus: 'blocked_until_future_spec_gap'
  },
  {
    category: 'safety_gates',
    sourceReference: 'future_replay_scope_redaction_and_audit_policy',
    currentDecision: 'safety_gates_required_before_replay_job_storage',
    currentStatus: 'blocked_until_future_spec_gap'
  },
  {
    category: 'rollback',
    sourceReference: 'future_replay_rollback_policy',
    currentDecision: 'rollback_policy_required_before_replay_job_storage',
    currentStatus: 'blocked_until_future_spec_gap'
  },
  {
    category: 'execution',
    sourceReference: 'eventRuntimePlanningContract',
    currentDecision: 'replay_execution_and_workflow_advancement_blocked',
    currentStatus: 'blocked_until_future_spec_gap'
  }
]);

export function buildSyntheticEventReplayJobSchemaDecisionReport() {
  const predecessorDecision = validateSyntheticEventDeadLetterPersistenceDecision();
  const previewValidation = validateSyntheticEventDeadLetterReplayPreview();
  const serialized = JSON.stringify({
    policy: syntheticEventReplayJobSchemaDecisionPolicy,
    matrix: syntheticEventReplayJobSchemaDecisionMatrix
  });
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN 123', 'DOB', 'SSN', 'payload', 'secret', 'token', 'clinical text', 'billing text']);

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: syntheticEventReplayJobSchemaDecisionPolicy,
    decisionMatrix: syntheticEventReplayJobSchemaDecisionMatrix,
    predecessorValidations: Object.freeze({
      deadLetterPersistenceDecision: predecessorDecision.ok,
      deadLetterReplayPreview: previewValidation.ok
    }),
    sourceSqlObject: syntheticEventReplayJobSchemaDecisionPolicy.sourceSqlObject,
    nextRequiredDecisions: Object.freeze([
      'operator_authorization_policy',
      'replay_scope_policy',
      'safe_payload_redaction_policy',
      'audit_persistence_policy',
      'rollback_policy',
      'workflow_advancement_policy'
    ]),
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => serialized.toLowerCase().includes(substring.toLowerCase()))),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    safety: syntheticEventReplayJobSchemaDecisionSafety
  });
}

export function validateSyntheticEventReplayJobSchemaDecision() {
  const report = buildSyntheticEventReplayJobSchemaDecisionReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('replay job schema decision must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1169') errors.push('replay job schema decision must cite SPEC_GAP-1169');
  if (report.policy.sourceSqlObject !== 'aura.m34_event_replay_job') errors.push('replay job schema decision must cite aura.m34_event_replay_job');
  if (report.decisionMatrix.length !== 5) errors.push('replay job schema matrix must cover five categories');
  if (Object.values(report.predecessorValidations).some((ok) => ok !== true)) errors.push('predecessor validations must pass');
  if (report.policy.replayJobStorageAuthorized !== false) errors.push('replay job storage must remain blocked');
  if (report.policy.replayExecutionAuthorized !== false) errors.push('replay execution must remain blocked');
  if (report.policy.deadLetterPersistenceAuthorized !== false) errors.push('dead-letter persistence must remain blocked');
  if (report.policy.liveDatabaseAccessAuthorized !== false) errors.push('live database access must remain blocked');
  if (report.policy.implementationAuthorized !== false) errors.push('replay job implementation must remain blocked');
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`replay job schema decision echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(syntheticEventReplayJobSchemaDecisionSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'decisionPacketImplemented' ||
      key === 'sourceSqlObjectSelected' ||
      key === 'operatorAuthorizationBoundaryDefined' ||
      key === 'safetyGatesDefined' ||
      key === 'rollbackBoundaryDefined'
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

export const syntheticEventReplayPreviewHardeningSafety = Object.freeze({
  syntheticDataOnly: true,
  importOnlyPreviewHardened: true,
  phiSafeLabelsOnly: true,
  unknownInputsRedacted: true,
  createsDeadLetterRecords: false,
  persistsDeadLetterRecords: false,
  createsReplayJobs: false,
  persistsReplayJobs: false,
  replaysEvents: false,
  emitsEvents: false,
  publishesEvents: false,
  consumesEvents: false,
  advancesWorkflowFromEvents: false,
  persistsEventEnvelopes: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  performsWorkflowRouting: false,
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

function replayPreviewDisabledBehaviorFlags() {
  return Object.freeze({
    createsDeadLetterRecords: false,
    persistsDeadLetterRecords: false,
    createsReplayJobs: false,
    persistsReplayJobs: false,
    replaysEvents: false,
    emitsEvents: false,
    consumesEvents: false,
    advancesWorkflowFromEvents: false,
    persistsEventEnvelopes: false,
    persistsAuditRecords: false,
    performsDatabaseAccess: false,
    performsWorkflowRouting: false,
    callsExternalSystems: false,
    sendsPatientCommunications: false,
    performsWriteback: false,
    productBehaviorImplemented: false,
    productionBehaviorImplemented: false
  });
}

export const syntheticEventReplayPreviewHardeningPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-1170',
  predecessorSpecGapIds: Object.freeze(['SPEC_GAP-1168', 'SPEC_GAP-1169', 'SPEC_GAP-1150']),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'import_only_replay_preview_hardening',
  previewBoundary: 'safe_labels_only_no_dead_letter_persistence_no_replay_jobs_no_execution',
  sourceSqlObjects: deadLetterReplaySourceSqlObjects,
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  implementationAuthorized: true,
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1170-event-replay-preview-hardening.md',
    'docs/spec-gaps/SPEC_GAP-1168-event-dead-letter-persistence-decision.md',
    'docs/spec-gaps/SPEC_GAP-1169-event-replay-job-schema-decision.md',
    'packages/events/src/index.mjs'
  ]),
  safety: syntheticEventReplayPreviewHardeningSafety
});

export function previewSyntheticEventReplayHardened(input = {}) {
  const basePreview = previewSyntheticEventDeadLetterReplay(input);

  return deepFreeze({
    specGapId: 'SPEC_GAP-1170',
    ok: basePreview.ok,
    previewKey: basePreview.ok ? `event-replay-preview-${basePreview.eventName.replaceAll('.', '-')}` : 'unknown_event_replay_preview',
    eventName: basePreview.eventName,
    moduleId: basePreview.moduleId,
    schemaVersion: basePreview.schemaVersion,
    syntheticEventKey: basePreview.syntheticEventKey,
    sourceEventEnvelopeRowCount: basePreview.sourceEventEnvelopeRowCount,
    sourceSqlObjects: syntheticEventReplayPreviewHardeningPolicy.sourceSqlObjects,
    deadLetterReasonLabel: basePreview.deadLetterReasonLabel,
    replayIntentLabel: basePreview.replayIntentLabel,
    operatorReviewRequired: true,
    rawInputEchoed: false,
    disabledBehaviorFlags: replayPreviewDisabledBehaviorFlags(),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    })
  });
}

export function buildSyntheticEventReplayPreviewHardeningReport() {
  resetSyntheticEventEnvelopeDatabaseRepository();
  const recordResponse = handleSyntheticEventEnvelopeDatabaseRequest({
    action: 'record_synthetic_event',
    eventName: 'task.created',
    syntheticEventKey: 'hardened-replay-preview-source-event'
  });
  const knownPreview = previewSyntheticEventReplayHardened({
    eventName: 'task.created',
    syntheticEventKey: 'hardened-replay-preview-source-event',
    deadLetterReasonLabel: 'validation_failure_label',
    replayIntentLabel: 'operator_review_only'
  });
  const unknownPreview = previewSyntheticEventReplayHardened({
    eventName: 'patient Jane Doe MRN 123',
    syntheticEventKey: 'patient Jane Doe MRN 123',
    deadLetterReasonLabel: 'raw clinical text',
    replayIntentLabel: 'publish event'
  });
  const deadLetterDecision = validateSyntheticEventDeadLetterPersistenceDecision();
  const replayJobDecision = validateSyntheticEventReplayJobSchemaDecision();
  const predecessorPreview = validateSyntheticEventDeadLetterReplayPreview();
  const unsafeSerialized = JSON.stringify({ unknownPreview });
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN 123', 'raw clinical text', 'publish event', 'DOB', 'SSN', 'payload', 'secret', 'token']);

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: syntheticEventReplayPreviewHardeningPolicy,
    predecessorValidations: Object.freeze({
      deadLetterPersistenceDecision: deadLetterDecision.ok,
      replayJobSchemaDecision: replayJobDecision.ok,
      deadLetterReplayPreview: predecessorPreview.ok
    }),
    recordResponse,
    knownPreview,
    unknownPreview,
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => unsafeSerialized.toLowerCase().includes(substring.toLowerCase()))),
    safety: syntheticEventReplayPreviewHardeningSafety
  });
}

export function validateSyntheticEventReplayPreviewHardening() {
  const report = buildSyntheticEventReplayPreviewHardeningReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('event replay preview hardening policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1170') errors.push('event replay preview hardening must cite SPEC_GAP-1170');
  if (Object.values(report.predecessorValidations).some((ok) => ok !== true)) errors.push('predecessor validations must pass');
  if (report.recordResponse.errors.length !== 0) errors.push('source synthetic event record must succeed before hardened preview');
  if (report.knownPreview.ok !== true) errors.push('known hardened replay preview must be ok');
  if (report.unknownPreview.ok !== false) errors.push('unknown hardened replay preview must fail safely');
  if (report.unknownPreview.rawInputEchoed !== false) errors.push('unknown hardened replay preview must not echo raw input');
  if (report.knownPreview.disabledBehaviorFlags.createsDeadLetterRecords !== false) errors.push('hardened preview must not create dead letters');
  if (report.knownPreview.disabledBehaviorFlags.createsReplayJobs !== false) errors.push('hardened preview must not create replay jobs');
  if (report.knownPreview.disabledBehaviorFlags.replaysEvents !== false) errors.push('hardened preview must not replay events');
  if (report.knownPreview.disabledBehaviorFlags.advancesWorkflowFromEvents !== false) errors.push('hardened preview must not advance workflows');
  if (report.knownPreview.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.knownPreview.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`hardened replay preview echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(syntheticEventReplayPreviewHardeningSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'importOnlyPreviewHardened' ||
      key === 'phiSafeLabelsOnly' ||
      key === 'unknownInputsRedacted'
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

export function buildEventContractReadinessReport() {
  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    }),
    readiness: eventPayloadReadinessContract,
    boundary: eventPayloadValidationBoundary,
    canonicalEventNameResolutions,
    eventValidationContract,
    runtimePlanning: eventRuntimePlanningContract,
    activationPrerequisitePolicy: eventRuntimeActivationPrerequisitePolicy,
    envelopePreviewContract: Object.freeze({
      specGapId: 'SPEC_GAP-0066',
      helperName: 'buildEventEnvelopePreview',
      sideEffectFree: true,
      productBehaviorImplemented: false
    }),
    producerConsumerDescriptorHardening: eventProducerConsumerDescriptorHardening,
    deadLetterReplayPreviewPolicy: Object.freeze({
      specGapId: 'SPEC_GAP-0068',
      helperName: 'planEventDeadLetterReplayPreview',
      sideEffectFree: true,
      productBehaviorImplemented: false
    }),
    runtimePhases: eventRuntimePhases,
    sideEffectClasses: eventSideEffectClasses,
    producerRegistry: eventProducerRegistry,
    consumerRegistry: eventConsumerRegistry,
    runtimeOwnership: eventRuntimeOwnership,
    legacyEventAliasPolicy,
    syntheticEventRuntime: buildSyntheticEventRuntimeReport(),
    syntheticEventCatalogEnforcement: buildSyntheticEventCatalogEnforcementReport(),
    syntheticEventEnvelopePersistenceDecision: buildSyntheticEventEnvelopePersistenceDecisionReport(),
    syntheticEventEnvelopeDbSchemaDecision: buildSyntheticEventEnvelopeDbSchemaDecisionReport(),
    syntheticEventEnvelopeSqlMigrationDecision: buildSyntheticEventEnvelopeSqlMigrationDecisionReport(),
    syntheticEventEnvelopeDatabaseRepository: buildSyntheticEventEnvelopeDatabaseRepositoryReport(),
    syntheticEventDeadLetterReplayDecision: buildSyntheticEventDeadLetterReplayDecisionReport(),
    syntheticEventDeadLetterReplayPreview: buildSyntheticEventDeadLetterReplayPreviewReport(),
    syntheticEventDeadLetterPersistenceDecision: buildSyntheticEventDeadLetterPersistenceDecisionReport(),
    syntheticEventReplayJobSchemaDecision: buildSyntheticEventReplayJobSchemaDecisionReport(),
    syntheticEventReplayPreviewHardening: buildSyntheticEventReplayPreviewHardeningReport(),
    safety: eventContractSafety
  });
}

export function validateEventContractReadiness() {
  const report = buildEventContractReadinessReport();

  return Object.freeze({
    ok:
      report.sourceHealth.generatedSpecGaps === 0 &&
      report.sourceHealth.productBehaviorImplemented === false &&
      report.readiness.generatedContractEventCount === 211 &&
      report.readiness.eventCatalogEventCount === 211 &&
      report.readiness.moduleCount === 36 &&
      report.readiness.eventsMissingJsonSchema.length === 0 &&
      report.readiness.eventsMissingPayloadShape.length === 0 &&
      report.readiness.eventsMissingEnvelope.length === 0 &&
      report.readiness.eventsMissingEventTypeConst.length === 0 &&
      report.readiness.eventsWithMismatchedEventTypeConst.length === 0 &&
      report.readiness.openEventNameDivergenceGaps.length === 0 &&
      report.readiness.resolvedEventNameDivergenceGaps.length === 4 &&
      report.readiness.payloadSchemasPresent === true &&
      report.readiness.eventNameDivergencesResolved === true &&
      report.readiness.canonicalEventAliasesDocumentationOnly === true &&
      report.readiness.payloadValidationImplemented === true &&
      report.readiness.payloadValidationSideEffectFree === true &&
      report.readiness.validationErrorOutputPhiSafe === true &&
      report.boundary.status === 'side_effect_free_runtime_validator_only' &&
      report.boundary.payloadValidationImplemented === true &&
      report.boundary.payloadValidationSideEffectFree === true &&
      report.boundary.validationErrorOutputPhiSafe === true &&
      report.boundary.productBehaviorImplemented === false &&
      report.eventValidationContract.status === 'resolved' &&
      report.eventValidationContract.outputPhiSafe === true &&
      report.eventValidationContract.throwsByDefault === false &&
      report.eventValidationContract.createsAuditRecords === false &&
      report.eventValidationContract.createsDeadLetterRecords === false &&
      report.eventValidationContract.storesEventEnvelopes === false &&
      report.eventValidationContract.routesDownstream === false &&
      report.runtimePlanning.status === 'resolved' &&
      report.runtimePlanning.currentPhase === eventRuntimeCurrentPhase &&
      report.runtimePlanning.allowedSideEffectClasses.length === 2 &&
      report.runtimePlanning.allowedSideEffectClasses.includes('S0_METADATA_ONLY') &&
      report.runtimePlanning.allowedSideEffectClasses.includes('S1_VALIDATION_ONLY') &&
      report.runtimePlanning.validEventsProduceRuntimeSideEffects === false &&
      report.runtimePlanning.invalidEventsProduceRuntimeSideEffects === false &&
      report.runtimePlanning.executableEventRuntimeRequiresFutureSpecGapDecision === true &&
      report.runtimePlanning.staticMetadataOnly === true &&
      report.runtimePlanning.productBehaviorImplemented === false &&
      report.activationPrerequisitePolicy.status === 'resolved' &&
      report.activationPrerequisitePolicy.startsEventBus === false &&
      report.activationPrerequisitePolicy.productBehaviorImplemented === false &&
      report.envelopePreviewContract.sideEffectFree === true &&
      report.producerConsumerDescriptorHardening.metadataOnly === true &&
      report.producerConsumerDescriptorHardening.publishesEvents === false &&
      report.deadLetterReplayPreviewPolicy.sideEffectFree === true &&
      report.producerRegistry.length === 211 &&
      report.consumerRegistry.length === 211 &&
      report.runtimeOwnership.length === 4 &&
      report.legacyEventAliasPolicy.newRuntimeMayEmitLegacyAliases === false &&
      report.legacyEventAliasPolicy.newRuntimeMayConsumeLegacyAliases === false &&
      report.legacyEventAliasPolicy.dualEmissionAllowed === false &&
      report.legacyEventAliasPolicy.eventBehaviorImplemented === false &&
      report.syntheticEventRuntime.validation.ok === true &&
      report.syntheticEventRuntime.policy.importOnlyRuntimeImplemented === true &&
      report.syntheticEventRuntime.policy.emitsEvents === false &&
      report.syntheticEventRuntime.policy.consumesEvents === false &&
      report.syntheticEventRuntime.policy.persistsEventEnvelopes === false &&
      report.syntheticEventRuntime.policy.performsWorkflowRouting === false &&
      report.syntheticEventRuntime.policy.performsDatabaseAccess === false &&
      report.syntheticEventRuntime.knownEventNameResponse.data.recordedEventCount ===
        report.syntheticEventRuntime.snapshot.eventRecords.length + 1 &&
      report.syntheticEventRuntime.unknownEventNameResponse.errors.length === 1 &&
      report.syntheticEventCatalogEnforcement.policy.status === 'resolved' &&
      report.syntheticEventCatalogEnforcement.policy.specGapId === 'SPEC_GAP-1146' &&
      report.syntheticEventCatalogEnforcement.catalogEventCount === 211 &&
      report.syntheticEventCatalogEnforcement.knownEventResponse.errors.length === 0 &&
      report.syntheticEventCatalogEnforcement.legacyAliasResponse.errors[0]?.code === 'SYNTHETIC_EVENT_LEGACY_ALIAS_NOT_RUNTIME' &&
      report.syntheticEventCatalogEnforcement.unknownEventResponse.errors[0]?.code === 'SYNTHETIC_EVENT_UNKNOWN_EVENT_NAME' &&
      report.syntheticEventCatalogEnforcement.forbiddenMatches.length === 0 &&
      report.syntheticEventEnvelopePersistenceDecision.policy.status === 'resolved' &&
      report.syntheticEventEnvelopePersistenceDecision.policy.specGapId === 'SPEC_GAP-1147' &&
      report.syntheticEventEnvelopePersistenceDecision.sourceSqlObjects.length === 2 &&
      report.syntheticEventEnvelopePersistenceDecision.policy.eventBusAuthorized === false &&
      report.syntheticEventEnvelopePersistenceDecision.policy.durablePersistenceAuthorized === false &&
      report.syntheticEventEnvelopePersistenceDecision.policy.implementationAuthorized === false &&
      report.syntheticEventEnvelopePersistenceDecision.forbiddenMatches.length === 0 &&
      report.syntheticEventEnvelopeDbSchemaDecision.policy.status === 'resolved' &&
      report.syntheticEventEnvelopeDbSchemaDecision.policy.specGapId === 'SPEC_GAP-1165' &&
      report.syntheticEventEnvelopeDbSchemaDecision.sourceSqlObjects.length === 2 &&
      report.syntheticEventEnvelopeDbSchemaDecision.catalogEventCount === 211 &&
      report.syntheticEventEnvelopeDbSchemaDecision.policy.eventBusAuthorized === false &&
      report.syntheticEventEnvelopeDbSchemaDecision.policy.durablePersistenceAuthorized === false &&
      report.syntheticEventEnvelopeDbSchemaDecision.policy.implementationAuthorized === false &&
      report.syntheticEventEnvelopeDbSchemaDecision.forbiddenMatches.length === 0 &&
      report.syntheticEventEnvelopeSqlMigrationDecision.policy.status === 'resolved' &&
      report.syntheticEventEnvelopeSqlMigrationDecision.policy.specGapId === 'SPEC_GAP-1166' &&
      report.syntheticEventEnvelopeSqlMigrationDecision.migrationAdded === false &&
      report.syntheticEventEnvelopeSqlMigrationDecision.migrationScaffoldAdded === false &&
      report.syntheticEventEnvelopeSqlMigrationDecision.sqlGenerated === false &&
      report.syntheticEventEnvelopeSqlMigrationDecision.sqlExecuted === false &&
      report.syntheticEventEnvelopeSqlMigrationDecision.policy.sqlMigrationAuthorized === false &&
      report.syntheticEventEnvelopeSqlMigrationDecision.policy.implementationAuthorized === false &&
      report.syntheticEventEnvelopeSqlMigrationDecision.forbiddenMatches.length === 0 &&
      report.syntheticEventEnvelopeDatabaseRepository.policy.status === 'resolved' &&
      report.syntheticEventEnvelopeDatabaseRepository.policy.specGapId === 'SPEC_GAP-1148' &&
      report.syntheticEventEnvelopeDatabaseRepository.sourceSqlObjects.length === 2 &&
      report.syntheticEventEnvelopeDatabaseRepository.eventEnvelopeRowCountAfterRepeat === 1 &&
      report.syntheticEventEnvelopeDatabaseRepository.idempotencyRecordCountAfterRepeat === 1 &&
      report.syntheticEventEnvelopeDatabaseRepository.resetEventEnvelopeRowCount === 0 &&
      report.syntheticEventEnvelopeDatabaseRepository.rollbackProbe.ok === true &&
      report.syntheticEventEnvelopeDatabaseRepository.forbiddenMatches.length === 0 &&
      report.syntheticEventDeadLetterReplayDecision.policy.status === 'resolved' &&
      report.syntheticEventDeadLetterReplayDecision.policy.specGapId === 'SPEC_GAP-1149' &&
      report.syntheticEventDeadLetterReplayDecision.policy.executableReplayAuthorized === false &&
      report.syntheticEventDeadLetterReplayDecision.policy.deadLetterPersistenceAuthorized === false &&
      report.syntheticEventDeadLetterReplayDecision.policy.implementationAuthorized === false &&
      report.syntheticEventDeadLetterReplayPreview.policy.status === 'resolved' &&
      report.syntheticEventDeadLetterReplayPreview.policy.specGapId === 'SPEC_GAP-1150' &&
      report.syntheticEventDeadLetterReplayPreview.knownPreview.ok === true &&
      report.syntheticEventDeadLetterReplayPreview.knownPreview.createsDeadLetterRecords === false &&
      report.syntheticEventDeadLetterReplayPreview.knownPreview.createsReplayJobs === false &&
      report.syntheticEventDeadLetterReplayPreview.knownPreview.replaysEvents === false &&
      report.syntheticEventDeadLetterReplayPreview.knownPreview.advancesWorkflowFromEvents === false &&
      report.syntheticEventDeadLetterReplayPreview.unknownPreview.ok === false &&
      report.syntheticEventDeadLetterReplayPreview.forbiddenMatches.length === 0 &&
      report.syntheticEventDeadLetterPersistenceDecision.policy.status === 'resolved' &&
      report.syntheticEventDeadLetterPersistenceDecision.policy.specGapId === 'SPEC_GAP-1168' &&
      report.syntheticEventDeadLetterPersistenceDecision.policy.sourceSqlObject === 'aura.m25_dead_letter_event' &&
      report.syntheticEventDeadLetterPersistenceDecision.policy.durableDeadLetterPersistenceAuthorized === false &&
      report.syntheticEventDeadLetterPersistenceDecision.policy.replayFromDeadLetterAuthorized === false &&
      report.syntheticEventDeadLetterPersistenceDecision.policy.implementationAuthorized === false &&
      report.syntheticEventDeadLetterPersistenceDecision.forbiddenMatches.length === 0 &&
      report.syntheticEventReplayJobSchemaDecision.policy.status === 'resolved' &&
      report.syntheticEventReplayJobSchemaDecision.policy.specGapId === 'SPEC_GAP-1169' &&
      report.syntheticEventReplayJobSchemaDecision.policy.sourceSqlObject === 'aura.m34_event_replay_job' &&
      report.syntheticEventReplayJobSchemaDecision.policy.replayJobStorageAuthorized === false &&
      report.syntheticEventReplayJobSchemaDecision.policy.replayExecutionAuthorized === false &&
      report.syntheticEventReplayJobSchemaDecision.policy.implementationAuthorized === false &&
      report.syntheticEventReplayJobSchemaDecision.forbiddenMatches.length === 0 &&
      report.syntheticEventReplayPreviewHardening.policy.status === 'resolved' &&
      report.syntheticEventReplayPreviewHardening.policy.specGapId === 'SPEC_GAP-1170' &&
      report.syntheticEventReplayPreviewHardening.knownPreview.ok === true &&
      report.syntheticEventReplayPreviewHardening.knownPreview.disabledBehaviorFlags.createsDeadLetterRecords === false &&
      report.syntheticEventReplayPreviewHardening.knownPreview.disabledBehaviorFlags.createsReplayJobs === false &&
      report.syntheticEventReplayPreviewHardening.knownPreview.disabledBehaviorFlags.replaysEvents === false &&
      report.syntheticEventReplayPreviewHardening.knownPreview.disabledBehaviorFlags.advancesWorkflowFromEvents === false &&
      report.syntheticEventReplayPreviewHardening.unknownPreview.ok === false &&
      report.syntheticEventReplayPreviewHardening.forbiddenMatches.length === 0 &&
      report.safety.productBehaviorImplemented === false &&
      report.safety.validatesPayloads === true &&
      report.safety.validationSideEffectFree === true &&
      report.safety.validationThrowsByDefault === false &&
      report.safety.emitsEvents === false &&
      report.safety.consumesEvents === false,
    generatedSpecGaps: report.sourceHealth.generatedSpecGaps,
    eventCatalogEventCount: report.readiness.eventCatalogEventCount,
    moduleCount: report.readiness.moduleCount,
    openEventNameDivergenceGaps: report.readiness.openEventNameDivergenceGaps,
    resolvedEventNameDivergenceGaps: report.readiness.resolvedEventNameDivergenceGaps,
    payloadSchemasPresent: report.readiness.payloadSchemasPresent,
    payloadValidationImplemented: report.readiness.payloadValidationImplemented,
    payloadValidationSideEffectFree: report.readiness.payloadValidationSideEffectFree,
    validationErrorOutputPhiSafe: report.readiness.validationErrorOutputPhiSafe,
    currentRuntimePhase: report.runtimePlanning.currentPhase,
    allowedSideEffectClasses: report.runtimePlanning.allowedSideEffectClasses,
    validEventsProduceRuntimeSideEffects: report.runtimePlanning.validEventsProduceRuntimeSideEffects,
    invalidEventsProduceRuntimeSideEffects: report.runtimePlanning.invalidEventsProduceRuntimeSideEffects,
    executableEventRuntimeRequiresFutureSpecGapDecision: report.runtimePlanning.executableEventRuntimeRequiresFutureSpecGapDecision,
    activationPolicySpecGapId: report.activationPrerequisitePolicy.specGapId,
    eventBehaviorImplemented: report.readiness.eventBehaviorImplemented,
    productBehaviorImplemented: report.readiness.productBehaviorImplemented,
    boundaryStatus: report.boundary.status
  });
}

export default Object.freeze({
  buildEventContractReadinessReport,
  canonicalEventNameResolutions,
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
  eventSchemaSummaries,
  eventSchemasByName,
  eventSideEffectClasses,
  eventConsumerRegistry,
  eventValidationContract,
  getEventSchema,
  getEventSchemasForModule,
  buildEventEnvelopePreview,
  legacyEventAliasPolicy,
  planEventDeadLetterReplayPreview,
  syntheticEventCatalogEnforcementPolicy,
  syntheticEventCatalogEnforcementSafety,
  buildSyntheticEventCatalogEnforcementReport,
  validateSyntheticEventCatalogEnforcement,
  syntheticEventEnvelopePersistenceDecisionPolicy,
  syntheticEventEnvelopePersistenceDecisionSafety,
  syntheticEventEnvelopePersistenceDecisionMatrix,
  buildSyntheticEventEnvelopePersistenceDecisionReport,
  validateSyntheticEventEnvelopePersistenceDecision,
  syntheticEventEnvelopeDbSchemaDecisionPolicy,
  syntheticEventEnvelopeDbSchemaDecisionSafety,
  syntheticEventEnvelopeDbSchemaDecisionMatrix,
  buildSyntheticEventEnvelopeDbSchemaDecisionReport,
  validateSyntheticEventEnvelopeDbSchemaDecision,
  syntheticEventEnvelopeSqlMigrationDecisionPolicy,
  syntheticEventEnvelopeSqlMigrationDecisionSafety,
  buildSyntheticEventEnvelopeSqlMigrationDecisionReport,
  validateSyntheticEventEnvelopeSqlMigrationDecision,
  syntheticEventEnvelopeDatabaseRepositoryPolicy,
  syntheticEventEnvelopeDatabaseRepositorySafety,
  syntheticEventEnvelopeDatabaseRepository,
  handleSyntheticEventEnvelopeDatabaseRequest,
  resetSyntheticEventEnvelopeDatabaseRepository,
  runSyntheticEventEnvelopeDatabaseRollbackProbe,
  buildSyntheticEventEnvelopeDatabaseRepositoryReport,
  validateSyntheticEventEnvelopeDatabaseRepository,
  syntheticEventDeadLetterReplayDecisionPolicy,
  syntheticEventDeadLetterReplayDecisionSafety,
  syntheticEventDeadLetterReplayDecisionMatrix,
  buildSyntheticEventDeadLetterReplayDecisionReport,
  validateSyntheticEventDeadLetterReplayDecision,
  syntheticEventDeadLetterReplayPreviewSafety,
  previewSyntheticEventDeadLetterReplay,
  buildSyntheticEventDeadLetterReplayPreviewReport,
  validateSyntheticEventDeadLetterReplayPreview,
  syntheticEventDeadLetterPersistenceDecisionPolicy,
  syntheticEventDeadLetterPersistenceDecisionSafety,
  syntheticEventDeadLetterPersistenceDecisionMatrix,
  buildSyntheticEventDeadLetterPersistenceDecisionReport,
  validateSyntheticEventDeadLetterPersistenceDecision,
  syntheticEventReplayJobSchemaDecisionPolicy,
  syntheticEventReplayJobSchemaDecisionSafety,
  syntheticEventReplayJobSchemaDecisionMatrix,
  buildSyntheticEventReplayJobSchemaDecisionReport,
  validateSyntheticEventReplayJobSchemaDecision,
  syntheticEventReplayPreviewHardeningPolicy,
  syntheticEventReplayPreviewHardeningSafety,
  previewSyntheticEventReplayHardened,
  buildSyntheticEventReplayPreviewHardeningReport,
  validateSyntheticEventReplayPreviewHardening,
  syntheticEventRuntimePolicy,
  syntheticEventRuntimeStore,
  handleSyntheticEventRuntimeRequest,
  resetSyntheticEventRuntimeStore,
  buildSyntheticEventRuntimeReport,
  validateSyntheticEventRuntime,
  validateEventEnvelope,
  validateEventContractReadiness
});
