import { contracts } from '../../contracts/src/index.mjs';
import {
  apiRuntimeActivationBlockerPolicy,
  crossRuntimeForbiddenExportScan,
  eventWorkflowActivationBlockerPolicy,
  fixtureAzureReleaseBlockerPolicy
} from './runtime-activation-prerequisites.mjs';
import {
  buildPostSpree327ReviewPackagingReport,
  validatePostSpree327ReviewPackaging
} from './post-spree327-review-packaging.mjs';
import {
  runtimeActivationDecisionPacketsV2,
  runtimeActivationPrerequisiteScorecard,
  validatePostSpree277Readiness
} from './post-spree277-readiness.mjs';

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

const disabledRuntimeSafety = Object.freeze({
  productBehaviorImplemented: false,
  enforcesRbacAbac: false,
  authorizesActions: false,
  deniesRealActions: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  startsApiServers: false,
  registersEndpointHandlers: false,
  performsHttpRequests: false,
  emitsEvents: false,
  consumesEvents: false,
  replaysEvents: false,
  createsDeadLetters: false,
  implementsWorkflowRouting: false,
  provisionsAzureResources: false,
  createsSyntheticPatientRecords: false,
  performsDatabaseAccess: false,
  performsWriteback: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false
});

const allowedPhiSafeEvidenceLabels = Object.freeze([
  'SPEC_GAP ID',
  'module ID',
  'screen ID',
  'route path',
  'operation ID',
  'event name',
  'database object name',
  'RBAC permission label',
  'test reference ID',
  'backlog ID',
  'source artifact reference',
  'readiness status label',
  'risk tier label',
  'blocker label',
  'dependency edge label',
  'future SPEC_GAP label',
  'disabled behavior flag',
  'count',
  'command label',
  'human review label'
]);

const forbiddenSensitiveValues = Object.freeze([
  'raw PHI',
  'raw patient identifiers',
  'clinical text',
  'billing text',
  'financial text',
  'AI output',
  'RTLS coordinates',
  'authorization numbers',
  'external IDs',
  'secrets',
  'tokens',
  'payload snippets',
  'free-text patient values',
  'patient-like records',
  'live integration data'
]);

const sourceArtifacts = Object.freeze([
  'AGENTS.md',
  'docs/generated/build-ledger.md',
  'docs/generated/spec-index.md',
  'docs/generated/SPEC_GAPS.md',
  'packages/contracts/src/index.mjs',
  'packages/runtime-governance/src/runtime-activation-prerequisites.mjs',
  'packages/runtime-governance/src/post-spree277-readiness.mjs',
  'packages/runtime-governance/src/post-spree327-review-packaging.mjs'
]);

const categoryPrerequisites = Object.freeze({
  cross_runtime_inventory: Object.freeze([
    'Spree 357 review packaging checkpoint accepted',
    'generatedSpecGaps remains zero',
    'runtime areas are compared as metadata only'
  ]),
  rbac_enforcement_decision_depth: Object.freeze([
    'future explicit RBAC/ABAC enforcement SPEC_GAP',
    'audit evidence and denied-action storage decisions remain unresolved',
    'break-glass and consent runtime behavior remain disabled'
  ]),
  audit_persistence_decision_depth: Object.freeze([
    'future explicit audit persistence SPEC_GAP',
    'storage envelope, retention, redaction, tenant isolation, and idempotency implementation decisions remain unresolved',
    'audit records must not be created or persisted in this tranche'
  ]),
  api_client_activation_decision_depth: Object.freeze([
    'future explicit API disabled-validation-shell SPEC_GAP',
    'endpoint handlers, listeners, network clients, and live request handling remain disabled',
    'request and response work stays metadata-only until approved'
  ]),
  event_workflow_activation_decision_depth: Object.freeze([
    'future explicit event runtime and workflow routing SPEC_GAP decisions',
    'event storage, dead-letter, replay, idempotency, and workflow routing remain unresolved',
    'event producers, consumers, routing, and replay remain disabled'
  ]),
  azure_fixture_activation_decision_depth: Object.freeze([
    'future explicit Azure provisioning SPEC_GAP',
    'future explicit synthetic record generation SPEC_GAP',
    'cloud resources, secrets, identity integrations, and patient-like generated records remain disabled'
  ]),
  sequencing_recommendation_checkpoint: Object.freeze([
    'cross-runtime decision dossier completed',
    'exactly one future first lane is recommended as non-executable metadata',
    'human review is required before implementing the recommended lane'
  ])
});

const trancheDefinitions = Object.freeze([
  ['SPEC_GAP-0366', 358, 'cross-runtime-readiness-inventory', 'Cross-runtime readiness inventory', 'cross_runtime_inventory'],
  ['SPEC_GAP-0367', 359, 'source-artifact-lock-for-runtime-decision', 'Source artifact lock for runtime decision', 'cross_runtime_inventory'],
  ['SPEC_GAP-0368', 360, 'runtime-area-readiness-matrix', 'Runtime area readiness matrix', 'cross_runtime_inventory'],
  ['SPEC_GAP-0369', 361, 'runtime-activation-dependency-graph', 'Runtime activation dependency graph', 'cross_runtime_inventory'],
  ['SPEC_GAP-0370', 362, 'runtime-blocker-register', 'Runtime blocker register', 'cross_runtime_inventory'],
  ['SPEC_GAP-0371', 363, 'runtime-risk-tier-model', 'Runtime risk tier model', 'cross_runtime_inventory'],
  ['SPEC_GAP-0372', 364, 'runtime-decision-evidence-label-policy', 'Runtime decision evidence label policy', 'cross_runtime_inventory'],
  ['SPEC_GAP-0373', 365, 'cross-runtime-inventory-checkpoint', 'Cross-runtime inventory checkpoint', 'cross_runtime_inventory'],
  ['SPEC_GAP-0374', 366, 'rbac-enforcement-readiness-depth', 'RBAC enforcement readiness depth', 'rbac_enforcement_decision_depth'],
  ['SPEC_GAP-0375', 367, 'rbac-denied-action-boundary-depth', 'RBAC denied-action boundary depth', 'rbac_enforcement_decision_depth'],
  ['SPEC_GAP-0376', 368, 'rbac-break-glass-dependency-depth', 'RBAC break-glass dependency depth', 'rbac_enforcement_decision_depth'],
  ['SPEC_GAP-0377', 369, 'rbac-consent-dependency-depth', 'RBAC consent dependency depth', 'rbac_enforcement_decision_depth'],
  ['SPEC_GAP-0378', 370, 'rbac-healthcare-safety-test-depth', 'RBAC healthcare-safety test depth', 'rbac_enforcement_decision_depth'],
  ['SPEC_GAP-0379', 371, 'rbac-static-preview-to-runtime-blocker', 'RBAC static preview to runtime blocker', 'rbac_enforcement_decision_depth'],
  ['SPEC_GAP-0380', 372, 'rbac-audit-coupling-sequencing', 'RBAC audit coupling sequencing', 'rbac_enforcement_decision_depth'],
  ['SPEC_GAP-0381', 373, 'rbac-enforcement-decision-checkpoint', 'RBAC enforcement decision checkpoint', 'rbac_enforcement_decision_depth'],
  ['SPEC_GAP-0382', 374, 'audit-persistence-readiness-depth', 'Audit persistence readiness depth', 'audit_persistence_decision_depth'],
  ['SPEC_GAP-0383', 375, 'audit-storage-envelope-depth', 'Audit storage envelope depth', 'audit_persistence_decision_depth'],
  ['SPEC_GAP-0384', 376, 'audit-retention-redaction-depth', 'Audit retention redaction depth', 'audit_persistence_decision_depth'],
  ['SPEC_GAP-0385', 377, 'audit-tenant-idempotency-depth', 'Audit tenant idempotency depth', 'audit_persistence_decision_depth'],
  ['SPEC_GAP-0386', 378, 'audit-evidence-validation-depth', 'Audit evidence validation depth', 'audit_persistence_decision_depth'],
  ['SPEC_GAP-0387', 379, 'audit-dead-letter-replay-coupling', 'Audit dead-letter replay coupling', 'audit_persistence_decision_depth'],
  ['SPEC_GAP-0388', 380, 'audit-healthcare-safety-test-depth', 'Audit healthcare-safety test depth', 'audit_persistence_decision_depth'],
  ['SPEC_GAP-0389', 381, 'audit-persistence-decision-checkpoint', 'Audit persistence decision checkpoint', 'audit_persistence_decision_depth'],
  ['SPEC_GAP-0390', 382, 'api-runtime-readiness-depth', 'API runtime readiness depth', 'api_client_activation_decision_depth'],
  ['SPEC_GAP-0391', 383, 'api-disabled-handler-boundary-depth', 'API disabled-handler boundary depth', 'api_client_activation_decision_depth'],
  ['SPEC_GAP-0392', 384, 'api-request-validation-preview-depth', 'API request validation preview depth', 'api_client_activation_decision_depth'],
  ['SPEC_GAP-0393', 385, 'api-response-envelope-preview-depth', 'API response envelope preview depth', 'api_client_activation_decision_depth'],
  ['SPEC_GAP-0394', 386, 'api-auth-audit-idempotency-coupling', 'API auth audit idempotency coupling', 'api_client_activation_decision_depth'],
  ['SPEC_GAP-0395', 387, 'api-client-transport-readiness-depth', 'API client transport readiness depth', 'api_client_activation_decision_depth'],
  ['SPEC_GAP-0396', 388, 'api-client-runtime-decision-checkpoint', 'API client runtime decision checkpoint', 'api_client_activation_decision_depth'],
  ['SPEC_GAP-0397', 389, 'event-runtime-readiness-depth', 'Event runtime readiness depth', 'event_workflow_activation_decision_depth'],
  ['SPEC_GAP-0398', 390, 'event-envelope-storage-depth', 'Event envelope storage depth', 'event_workflow_activation_decision_depth'],
  ['SPEC_GAP-0399', 391, 'event-dead-letter-depth', 'Event dead-letter depth', 'event_workflow_activation_decision_depth'],
  ['SPEC_GAP-0400', 392, 'event-replay-depth', 'Event replay depth', 'event_workflow_activation_decision_depth'],
  ['SPEC_GAP-0401', 393, 'event-idempotency-depth', 'Event idempotency depth', 'event_workflow_activation_decision_depth'],
  ['SPEC_GAP-0402', 394, 'workflow-routing-runtime-depth', 'Workflow routing runtime depth', 'event_workflow_activation_decision_depth'],
  ['SPEC_GAP-0403', 395, 'event-workflow-decision-checkpoint', 'Event workflow decision checkpoint', 'event_workflow_activation_decision_depth'],
  ['SPEC_GAP-0404', 396, 'azure-provisioning-readiness-depth', 'Azure provisioning readiness depth', 'azure_fixture_activation_decision_depth'],
  ['SPEC_GAP-0405', 397, 'azure-identity-secret-boundary-depth', 'Azure identity secret boundary depth', 'azure_fixture_activation_decision_depth'],
  ['SPEC_GAP-0406', 398, 'synthetic-fixture-generation-readiness-depth', 'Synthetic fixture generation readiness depth', 'azure_fixture_activation_decision_depth'],
  ['SPEC_GAP-0407', 399, 'synthetic-fixture-privacy-depth', 'Synthetic fixture privacy depth', 'azure_fixture_activation_decision_depth'],
  ['SPEC_GAP-0408', 400, 'azure-fixture-decision-checkpoint', 'Azure fixture decision checkpoint', 'azure_fixture_activation_decision_depth'],
  ['SPEC_GAP-0409', 401, 'cross-runtime-sequencing-recommendation', 'Cross-runtime sequencing recommendation', 'sequencing_recommendation_checkpoint'],
  ['SPEC_GAP-0410', 402, 'first-executable-lane-selection', 'First executable lane selection', 'sequencing_recommendation_checkpoint'],
  ['SPEC_GAP-0411', 403, 'api-disabled-validation-shell-future-spec', 'API disabled validation shell future spec', 'sequencing_recommendation_checkpoint'],
  ['SPEC_GAP-0412', 404, 'cross-runtime-healthcare-safety-review', 'Cross-runtime healthcare-safety review', 'sequencing_recommendation_checkpoint'],
  ['SPEC_GAP-0413', 405, 'cross-runtime-pr-evidence-pack', 'Cross-runtime PR evidence pack', 'sequencing_recommendation_checkpoint'],
  ['SPEC_GAP-0414', 406, 'cross-runtime-ci-checkpoint', 'Cross-runtime CI checkpoint', 'sequencing_recommendation_checkpoint'],
  ['SPEC_GAP-0415', 407, 'cross-runtime-human-review-checkpoint', 'Cross-runtime human review checkpoint', 'sequencing_recommendation_checkpoint']
]);

const runtimeAreaDefinitions = Object.freeze([
  {
    areaId: 'RBAC_ABAC_ENFORCEMENT',
    label: 'RBAC/ABAC enforcement',
    riskTier: 'high_healthcare_privacy_runtime_risk',
    readinessStatus: 'not_ready_for_execution',
    satisfiedPrerequisites: [
      'metadata-only RBAC grant inventory exists',
      'side-effect-free RBAC/ABAC preview exists',
      'denied-action trace consistency is side-effect-free'
    ],
    remainingBlockers: [
      'audit persistence is not active',
      'denied-action audit persistence is not active',
      'break-glass execution is not active',
      'consent evaluation is not active',
      'healthcare safety tests are metadata-only'
    ],
    candidateLabels: ['requires_authorization_first', 'requires_human_safety_review', 'not_ready_for_execution'],
    requiredFutureSpecGap: 'future_rbac_abac_enforcement_activation_spec_gap',
    requiredTestsBeforeActivation: [
      'authorization enforcement contract tests',
      'denied-action audit evidence tests',
      'break-glass and consent safety tests',
      'negative permission tests'
    ],
    forbiddenUntilActivation: [
      'authorize actions',
      'deny real actions',
      'open break-glass sessions',
      'evaluate real consent',
      'create denied-action audit records'
    ],
    recommendedFirstLaneCandidate: false
  },
  {
    areaId: 'AUDIT_PERSISTENCE',
    label: 'Audit persistence',
    riskTier: 'high_storage_privacy_runtime_risk',
    readinessStatus: 'not_ready_for_execution',
    satisfiedPrerequisites: [
      'metadata-only audit envelope policy exists',
      'retention and redaction policies exist',
      'tenant isolation and idempotency policies exist'
    ],
    remainingBlockers: [
      'database schema and migration activation are not approved',
      'audit envelope storage is not implemented',
      'redaction runtime is not implemented',
      'retention runtime is not implemented',
      'operator review workflow is not implemented'
    ],
    candidateLabels: ['requires_storage_first', 'requires_human_safety_review', 'not_ready_for_execution'],
    requiredFutureSpecGap: 'future_audit_persistence_activation_spec_gap',
    requiredTestsBeforeActivation: [
      'audit storage contract tests',
      'tenant isolation tests',
      'redaction no-raw-value tests',
      'idempotency tests',
      'retention policy tests'
    ],
    forbiddenUntilActivation: [
      'create audit records',
      'persist audit records',
      'redact live data',
      'deduplicate runtime audit records',
      'write audit database rows'
    ],
    recommendedFirstLaneCandidate: false
  },
  {
    areaId: 'API_RUNTIME',
    label: 'API runtime',
    riskTier: 'lowest_runtime_risk_when_disabled_validation_only',
    readinessStatus: 'candidate_for_next_explicit_activation_spec_gap',
    satisfiedPrerequisites: [
      'OpenAPI operation descriptors exist',
      'disabled API runtime shell exists',
      'request validation preview exists',
      'response envelope preview exists',
      'API handler activation blockers are documented'
    ],
    remainingBlockers: [
      'future SPEC_GAP must explicitly authorize disabled-handler-to-validation shell hardening',
      'endpoint handlers must remain unregistered',
      'server listeners must remain disabled',
      'live request handling must remain disabled'
    ],
    candidateLabels: ['lowest_runtime_risk', 'candidate_for_next_explicit_activation_spec_gap'],
    requiredFutureSpecGap: 'future_api_disabled_runtime_validation_shell_spec_gap',
    requiredTestsBeforeActivation: [
      'disabled server shell smoke tests',
      'request metadata validation tests',
      'unknown operation PHI-safe error tests',
      'no listener and no handler export tests'
    ],
    forbiddenUntilActivation: [
      'start API servers',
      'register endpoint handlers',
      'perform live request handling',
      'perform database access',
      'call services'
    ],
    recommendedFirstLaneCandidate: true
  },
  {
    areaId: 'API_CLIENT_TRANSPORT',
    label: 'API client transport',
    riskTier: 'medium_network_runtime_risk',
    readinessStatus: 'not_ready_for_execution',
    satisfiedPrerequisites: [
      'client transport boundary policy exists',
      'request descriptor builder preview exists',
      'envelope parser preview exists'
    ],
    remainingBlockers: [
      'network transport is not approved',
      'auth injection runtime is not approved',
      'retry and idempotency behavior are not approved',
      'live endpoint behavior is not active'
    ],
    candidateLabels: ['highest_dependency_risk', 'not_ready_for_execution'],
    requiredFutureSpecGap: 'future_api_client_transport_activation_spec_gap',
    requiredTestsBeforeActivation: [
      'no-network default tests',
      'auth injection boundary tests',
      'retry and idempotency policy tests',
      'response envelope parse tests'
    ],
    forbiddenUntilActivation: [
      'perform HTTP requests',
      'inject live auth',
      'retry live requests',
      'parse live payloads',
      'call external services'
    ],
    recommendedFirstLaneCandidate: false
  },
  {
    areaId: 'EVENT_RUNTIME',
    label: 'Event runtime',
    riskTier: 'high_integration_workflow_runtime_risk',
    readinessStatus: 'not_ready_for_execution',
    satisfiedPrerequisites: [
      'canonical event catalog exists',
      'side-effect-free event validator exists',
      'event producer and consumer descriptors are metadata-only',
      'event activation blockers are documented'
    ],
    remainingBlockers: [
      'event envelope storage is not implemented',
      'dead-letter behavior is not implemented',
      'replay behavior is not implemented',
      'idempotency runtime is not implemented',
      'audit persistence is not active'
    ],
    candidateLabels: ['requires_storage_first', 'requires_human_safety_review', 'not_ready_for_execution'],
    requiredFutureSpecGap: 'future_event_runtime_activation_spec_gap',
    requiredTestsBeforeActivation: [
      'event envelope schema tests',
      'dead-letter safety tests',
      'replay safety tests',
      'idempotency tests',
      'no-PHI validation error tests'
    ],
    forbiddenUntilActivation: [
      'emit events',
      'consume events',
      'route events',
      'persist event envelopes',
      'create dead letters',
      'replay events'
    ],
    recommendedFirstLaneCandidate: false
  },
  {
    areaId: 'WORKFLOW_ROUTING',
    label: 'Workflow routing',
    riskTier: 'high_operational_clinical_runtime_risk',
    readinessStatus: 'not_ready_for_execution',
    satisfiedPrerequisites: [
      'M04 future ownership metadata exists',
      'workflow activation blockers are documented'
    ],
    remainingBlockers: [
      'event runtime is not active',
      'audit persistence is not active',
      'RBAC enforcement is not active',
      'task persistence is not active',
      'human review routing rules are not executable'
    ],
    candidateLabels: ['requires_storage_first', 'requires_authorization_first', 'requires_human_safety_review', 'not_ready_for_execution'],
    requiredFutureSpecGap: 'future_workflow_routing_activation_spec_gap',
    requiredTestsBeforeActivation: [
      'workflow routing safety tests',
      'queue ownership tests',
      'audit projection tests',
      'human review escalation tests'
    ],
    forbiddenUntilActivation: [
      'route workflows',
      'create tasks',
      'advance workflow state',
      'send patient communications',
      'perform writeback'
    ],
    recommendedFirstLaneCandidate: false
  },
  {
    areaId: 'AZURE_PROVISIONING',
    label: 'Azure provisioning',
    riskTier: 'high_cloud_identity_secret_runtime_risk',
    readinessStatus: 'not_ready_for_execution',
    satisfiedPrerequisites: [
      'Azure deployment identity boundary policy exists',
      'Azure scaffold skeleton validation exists'
    ],
    remainingBlockers: [
      'cloud account selection is not approved in source',
      'secrets and Key Vault runtime are not approved',
      'Entra app registration is not approved',
      'provisioning mutation is not approved'
    ],
    candidateLabels: ['highest_dependency_risk', 'requires_human_safety_review', 'not_ready_for_execution'],
    requiredFutureSpecGap: 'future_azure_provisioning_activation_spec_gap',
    requiredTestsBeforeActivation: [
      'infrastructure plan validation tests',
      'secret absence tests',
      'least privilege tests',
      'no-live-mutation dry-run tests'
    ],
    forbiddenUntilActivation: [
      'provision Azure resources',
      'create Entra applications',
      'store secrets',
      'mutate cloud infrastructure',
      'deploy live services'
    ],
    recommendedFirstLaneCandidate: false
  },
  {
    areaId: 'SYNTHETIC_FIXTURE_GENERATION',
    label: 'Synthetic fixture generation',
    riskTier: 'medium_privacy_data_generation_risk',
    readinessStatus: 'not_ready_for_execution',
    satisfiedPrerequisites: [
      'reference clinic fixture field allowlist exists',
      'synthetic fixture privacy hygiene gate exists',
      'static scenario catalog exists'
    ],
    remainingBlockers: [
      'generated patient-like records are not approved',
      'seed execution is not approved',
      'database persistence is not active',
      'PHI-like value rejection must be enforced before generation'
    ],
    candidateLabels: ['requires_storage_first', 'requires_human_safety_review', 'not_ready_for_execution'],
    requiredFutureSpecGap: 'future_synthetic_record_generation_activation_spec_gap',
    requiredTestsBeforeActivation: [
      'synthetic-only generation tests',
      'no real identifier tests',
      'no PHI-like value tests',
      'no seed persistence tests'
    ],
    forbiddenUntilActivation: [
      'create synthetic patient records',
      'seed databases',
      'generate patient-like identifiers',
      'persist fixtures',
      'create clinical free text'
    ],
    recommendedFirstLaneCandidate: false
  }
]);

function createCrossRuntimeDecisionPolicy([specGapId, spree, slug, target, category]) {
  return deepFreeze({
    specGapId,
    spree,
    status: 'resolved',
    selectedOption: 'option-1',
    implementation: 'metadata_only_cross_runtime_activation_decision_dossier',
    target,
    category,
    sourceArtifacts: [...sourceArtifacts, `docs/spec-gaps/${specGapId}-${slug}.md`],
    allowedPhiSafeEvidenceLabels,
    forbiddenSensitiveValues,
    activationPrerequisites: categoryPrerequisites[category],
    metadataOnly: true,
    sideEffectFree: true,
    nonAuthoritative: true,
    currentPhase: 'cross_runtime_activation_decision_dossier_metadata_only',
    recommendedFirstLaneIsExecutable: false,
    futureSpecGapDecisionRequired: true,
    ...disabledRuntimeSafety
  });
}

export const crossRuntimeDecisionDossierPolicies = deepFreeze(
  trancheDefinitions.map(createCrossRuntimeDecisionPolicy)
);

export const crossRuntimeDecisionDossierPoliciesBySpecGapId = deepFreeze(
  Object.fromEntries(crossRuntimeDecisionDossierPolicies.map((policy) => [policy.specGapId, policy]))
);

export const crossRuntimeDecisionDossierPoliciesByCategory = deepFreeze(
  crossRuntimeDecisionDossierPolicies.reduce((accumulator, policy) => {
    accumulator[policy.category] ??= [];
    accumulator[policy.category].push(policy);
    return accumulator;
  }, {})
);

export const runtimeActivationAreaReadinessMatrix = deepFreeze({
  specGapRange: ['SPEC_GAP-0366', 'SPEC_GAP-0415'],
  generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
  productBehaviorImplemented: contracts.safety.productBehaviorImplemented,
  sourceCounts: {
    modules: contracts.modules.length,
    screens: contracts.screens.length,
    routes: contracts.routes.length,
    openapiOperations: contracts.openapiOperations.length,
    events: contracts.events.length,
    rbacPermissions: contracts.rbacPermissions.length,
    databaseTables: contracts.database.tables.length,
    databaseIndexes: contracts.database.indexes.length,
    databaseTriggers: contracts.database.triggers.length,
    testReferences: contracts.testReferences.length,
    backlogItems: contracts.backlogItems.length
  },
  areas: runtimeAreaDefinitions.map((area) => ({
    ...area,
    readyForExecutableRuntime: false,
    executableRuntimeActivated: false,
    allowedPhiSafeEvidenceLabels,
    forbiddenSensitiveValues,
    ...disabledRuntimeSafety
  }))
});

export const runtimeActivationDependencyGraph = deepFreeze({
  specGapId: 'SPEC_GAP-0369',
  graphType: 'static_metadata_only_dependency_graph',
  nodes: [
    ...runtimeAreaDefinitions.map((area) => area.areaId),
    'API_DISABLED_RUNTIME_VALIDATION_SHELL'
  ],
  edges: [
    ['RBAC_ABAC_ENFORCEMENT', 'AUDIT_PERSISTENCE', 'requires denied-action audit evidence before enforcement'],
    ['RBAC_ABAC_ENFORCEMENT', 'BREAK_GLASS_AND_CONSENT_POLICIES', 'requires break-glass and consent runtime decisions before enforcement'],
    ['AUDIT_PERSISTENCE', 'DATABASE_STORAGE_DECISION', 'requires storage envelope and migrations before persistence'],
    ['EVENT_RUNTIME', 'AUDIT_PERSISTENCE', 'requires audit and envelope storage before event runtime'],
    ['EVENT_RUNTIME', 'DEAD_LETTER_AND_REPLAY_DECISIONS', 'requires dead-letter, replay, and idempotency policies before runtime'],
    ['WORKFLOW_ROUTING', 'EVENT_RUNTIME', 'requires event runtime before event-driven workflow routing'],
    ['WORKFLOW_ROUTING', 'RBAC_ABAC_ENFORCEMENT', 'requires authorization before task execution'],
    ['API_CLIENT_TRANSPORT', 'API_RUNTIME', 'requires approved endpoint behavior before live transport'],
    ['AZURE_PROVISIONING', 'IDENTITY_SECRET_DECISION', 'requires Entra, secret, and cloud account decisions before provisioning'],
    ['SYNTHETIC_FIXTURE_GENERATION', 'DATABASE_STORAGE_DECISION', 'requires fixture generation and persistence decisions before records'],
    ['API_DISABLED_RUNTIME_VALIDATION_SHELL', 'OPENAPI_DESCRIPTORS', 'can remain metadata-only and disabled for the first future lane']
  ].map(([from, to, rationale]) => ({ from, to, rationale })),
  executableGraphRuntimeImplemented: false,
  productBehaviorImplemented: false
});

export const recommendedFirstExecutableLane = deepFreeze({
  laneId: 'API_DISABLED_RUNTIME_VALIDATION_SHELL',
  recommendationLabel: 'API runtime disabled-handler-to-validation shell hardening',
  status: 'recommended_for_future_explicit_spec_gap_only',
  recommendedBySpecGapId: 'SPEC_GAP-0410',
  requiredFutureSpecGap: 'future_api_disabled_runtime_validation_shell_activation_spec_gap',
  rationale: [
    'can begin with request metadata and OpenAPI descriptors only',
    'does not require audit storage or denied-action audit persistence',
    'does not require RBAC/ABAC enforcement',
    'does not require event middleware, dead-letter, replay, or workflow routing',
    'does not require Azure provisioning or generated patient-like records',
    'can preserve disabled handlers, no listeners, no network clients, and no database access'
  ],
  competingLanesRemainBlocked: runtimeAreaDefinitions
    .filter((area) => area.areaId !== 'API_RUNTIME')
    .map((area) => ({
      areaId: area.areaId,
      readinessStatus: area.readinessStatus,
      remainingBlockers: area.remainingBlockers
    })),
  nonExecutableRecommendationOnly: true,
  executableRuntimeActivated: false,
  futureSpecGapDecisionRequired: true,
  ...disabledRuntimeSafety
});

export const runtimeActivationBlockerRegister = deepFreeze({
  specGapId: 'SPEC_GAP-0370',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_runtime_activation_blocker_register',
  blockers: runtimeAreaDefinitions.flatMap((area) =>
    area.remainingBlockers.map((blocker) => ({
      areaId: area.areaId,
      blocker,
      riskTier: area.riskTier,
      requiredFutureSpecGap: area.requiredFutureSpecGap,
      phiSafe: true
    }))
  ),
  sourcePolicies: {
    apiRuntimeActivationBlockerPolicy,
    eventWorkflowActivationBlockerPolicy,
    fixtureAzureReleaseBlockerPolicy,
    runtimeActivationPrerequisiteScorecard
  },
  productBehaviorImplemented: false,
  ...disabledRuntimeSafety
});

export const crossRuntimeActivationDecisionDossier = deepFreeze({
  specGapRange: ['SPEC_GAP-0366', 'SPEC_GAP-0415'],
  spreeRange: [358, 407],
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_cross_runtime_activation_decision_dossier',
  sourceArtifacts,
  policyCount: crossRuntimeDecisionDossierPolicies.length,
  categoryCounts: Object.fromEntries(
    Object.entries(crossRuntimeDecisionDossierPoliciesByCategory).map(([category, policies]) => [category, policies.length])
  ),
  runtimeActivationAreaReadinessMatrix,
  runtimeActivationDependencyGraph,
  runtimeActivationBlockerRegister,
  recommendedFirstExecutableLane,
  previousCheckpoint: {
    postSpree327ReviewPackagingPolicyCount: buildPostSpree327ReviewPackagingReport().policyCount,
    generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
    productBehaviorImplemented: contracts.safety.productBehaviorImplemented
  },
  noRuntimeActivation: true,
  humanReviewRequiredBeforeImplementingRecommendation: true,
  allowedPhiSafeEvidenceLabels,
  forbiddenSensitiveValues,
  ...disabledRuntimeSafety
});

export function buildCrossRuntimeDecisionDossierReport() {
  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    },
    policyCount: crossRuntimeDecisionDossierPolicies.length,
    categoryCounts: Object.fromEntries(
      Object.entries(crossRuntimeDecisionDossierPoliciesByCategory).map(([category, policies]) => [category, policies.length])
    ),
    policies: crossRuntimeDecisionDossierPolicies,
    dossier: crossRuntimeActivationDecisionDossier,
    readinessMatrix: runtimeActivationAreaReadinessMatrix,
    dependencyGraph: runtimeActivationDependencyGraph,
    blockerRegister: runtimeActivationBlockerRegister,
    recommendedFirstExecutableLane,
    priorDecisionPackets: runtimeActivationDecisionPacketsV2,
    forbiddenExportScan: crossRuntimeForbiddenExportScan,
    previousCheckpoint: buildPostSpree327ReviewPackagingReport(),
    safety: disabledRuntimeSafety
  });
}

export function validateCrossRuntimeDecisionDossier(input = {}) {
  const report = buildCrossRuntimeDecisionDossierReport();
  const postSpree277Validation = validatePostSpree277Readiness();
  const postSpree327Validation = validatePostSpree327ReviewPackaging();
  const errors = [];

  const requestLabel = typeof input?.areaId === 'string' ? input.areaId : 'missing_area_label';
  const knownArea = runtimeActivationAreaReadinessMatrix.areas.find((area) => area.areaId === requestLabel);

  if (report.sourceHealth.generatedSpecGaps !== 0) errors.push('generated spec gaps must remain zero');
  if (report.sourceHealth.productBehaviorImplemented !== false) errors.push('product behavior must remain disabled');
  if (report.policyCount !== 50) errors.push('exactly fifty cross-runtime decision dossier policies are required');
  if (report.categoryCounts.cross_runtime_inventory !== 8) errors.push('cross-runtime inventory policy count must be 8');
  if (report.categoryCounts.rbac_enforcement_decision_depth !== 8) errors.push('RBAC decision-depth policy count must be 8');
  if (report.categoryCounts.audit_persistence_decision_depth !== 8) errors.push('audit decision-depth policy count must be 8');
  if (report.categoryCounts.api_client_activation_decision_depth !== 7) errors.push('API/client decision-depth policy count must be 7');
  if (report.categoryCounts.event_workflow_activation_decision_depth !== 7) errors.push('event/workflow decision-depth policy count must be 7');
  if (report.categoryCounts.azure_fixture_activation_decision_depth !== 5) errors.push('Azure/fixture decision-depth policy count must be 5');
  if (report.categoryCounts.sequencing_recommendation_checkpoint !== 7) {
    errors.push('sequencing recommendation checkpoint policy count must be 7');
  }
  if (report.readinessMatrix.areas.length !== 8) errors.push('runtime readiness matrix must cover eight runtime areas');
  if (report.recommendedFirstExecutableLane.laneId !== 'API_DISABLED_RUNTIME_VALIDATION_SHELL') {
    errors.push('recommended first executable lane must be API_DISABLED_RUNTIME_VALIDATION_SHELL');
  }
  if (report.recommendedFirstExecutableLane.executableRuntimeActivated !== false) {
    errors.push('recommended first lane must remain non-executable');
  }
  if (report.readinessMatrix.areas.filter((area) => area.recommendedFirstLaneCandidate).length !== 1) {
    errors.push('exactly one runtime area may be marked as recommended first-lane candidate');
  }
  if (report.readinessMatrix.areas.some((area) => area.readyForExecutableRuntime !== false)) {
    errors.push('no runtime area may be ready for executable runtime in this tranche');
  }
  if (report.blockerRegister.blockers.length < 30) errors.push('runtime blocker register must retain explicit blockers');
  if (report.forbiddenExportScan.forbiddenExportsDetected.length !== 0) errors.push('forbidden runtime exports must remain absent');
  if (!postSpree277Validation.ok) errors.push('Spree 277 readiness validation must remain passing');
  if (!postSpree327Validation.ok) errors.push('Spree 327 review packaging validation must remain passing');

  for (const policy of report.policies) {
    if (policy.status !== 'resolved' || policy.selectedOption !== 'option-1') {
      errors.push(`${policy.specGapId} must be resolved with option 1`);
    }

    for (const [key, value] of Object.entries(disabledRuntimeSafety)) {
      if (policy[key] !== value) errors.push(`${policy.specGapId} must keep ${key} as ${value}`);
    }
  }

  for (const [key, value] of Object.entries(report.safety)) {
    if (value !== false) errors.push(`${key} must remain false`);
  }

  return deepFreeze({
    ok: errors.length === 0,
    errors,
    requestedAreaStatus: knownArea
      ? {
          areaId: knownArea.areaId,
          status: knownArea.readinessStatus,
          phiSafe: true
        }
      : {
          areaId: 'unknown_or_missing',
          status: 'unknown_runtime_area',
          phiSafe: true,
          rawInputEchoed: false
        },
    report
  });
}
