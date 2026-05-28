export type RuntimeGovernanceGateStatus =
  | 'passing_current_metadata'
  | 'passing_side_effect_free_contract'
  | 'requires_future_spec_gap_decision'
  | 'blocked';

export type RuntimeGovernanceTrancheStatus =
  | 'blocked_until_dedicated_spec_gap_decision'
  | 'blocked_until_source_backed_scenario_fields'
  | 'blocked_until_deployment_identity_boundary_decision'
  | 'available_only_after_explicit_module_tranche_selection';

export interface RuntimeGovernanceSafety {
  syntheticDataOnly: true;
  productBehaviorImplemented: false;
  containsPhi: false;
  containsSecrets: false;
  implementsEventRuntime: false;
  implementsRbacAbacEnforcement: false;
  implementsDeniedActionAudit: false;
  persistsAuditRecords: false;
  persistsEventEnvelopes: false;
  createsDeadLetters: false;
  replaysEvents: false;
  implementsWorkflowRouting: false;
  implementsApiHandlers: false;
  implementsApiClients: false;
  expandsSyntheticPatientFixtures: false;
  scaffoldsAzureResources: false;
  performsDatabaseAccess: false;
  callsExternalSystems: false;
  performsWriteback: false;
  sendsPatientCommunications: false;
  performsClinicalDecisioning: false;
  performsBillingCodingOrClaimActions: false;
  performsInfectionControlDecisioning: false;
  performsAiBehavior: false;
}

export interface RuntimeGovernanceDecision {
  specGapId: 'SPEC_GAP-0042';
  status: 'resolved';
  selectedOption: 'option-1';
  selectedTranche: 'METADATA_TEST_FIRST_RUNTIME_GOVERNANCE';
  decisionDate: '2026-05-17';
  decisionSource: string;
  sourceArtifacts: readonly string[];
  productBehaviorImplemented: false;
}

export interface DeniedActionAuditPolicy {
  specGapId: 'SPEC_GAP-0043';
  status: 'resolved';
  selectedOption: 'option-1';
  implementation: 'metadata_only_policy';
  sourceArtifacts: readonly string[];
  governingModule: 'M01';
  sourceRule: string;
  denyByDefault: true;
  uiVisibilityIsAuthorization: false;
  explicitPermissionRequiredForHighRiskActions: true;
  auditReasonRequiredForHighRiskActions: true;
  metadataOnly: true;
  futureAuditEvidenceCategories: readonly string[];
  allowedPhiSafeEvidence: readonly string[];
  forbiddenEvidenceValues: readonly string[];
  activationPrerequisites: readonly string[];
  authorizationEvaluatorImplemented: false;
  deniedActionRuntimeImplemented: false;
  deniedActionAuditPersistenceImplemented: false;
  createsAuditRecords: false;
  writesAuditStorage: false;
  callsExternalSystems: false;
  productBehaviorImplemented: false;
}

export interface AuditStorageEnvelopeOwnershipMetadata {
  moduleId: 'M01' | 'M04' | 'M24' | 'M26';
  futureResponsibility: string;
}

export interface AuditStorageEnvelopePolicy {
  specGapId: 'SPEC_GAP-0044';
  status: 'resolved';
  selectedOption: 'option-1';
  implementation: 'metadata_only_policy';
  sourceArtifacts: readonly string[];
  governingModules: readonly ['M01', 'M04', 'M24', 'M26'];
  ownershipMetadata: readonly AuditStorageEnvelopeOwnershipMetadata[];
  metadataOnly: true;
  auditPersistenceImplemented: false;
  createsAuditRecords: false;
  writesAuditStorage: false;
  projectsAuditEvents: false;
  createsEventEnvelopes: false;
  createsDeadLetters: false;
  performsDatabaseAccess: false;
  allowedEnvelopeFieldNames: readonly string[];
  allowedPhiSafeEvidence: readonly string[];
  forbiddenEnvelopeValues: readonly string[];
  activationPrerequisites: readonly string[];
  productBehaviorImplemented: false;
}

export interface AuditRetentionRedactionPolicy {
  specGapId: 'SPEC_GAP-0045';
  status: 'resolved';
  selectedOption: 'option-1';
  implementation: 'metadata_only_policy';
  sourceArtifacts: readonly string[];
  governingModules: readonly ['M01', 'M24', 'M26'];
  metadataOnly: true;
  allowedPhiSafeEvidenceLabels: readonly string[];
  forbiddenSensitiveValues: readonly string[];
  activationPrerequisites: readonly string[];
  retentionRuntimeImplemented: false;
  redactsLiveData: false;
  persistsAuditRecords: false;
  createsAuditRecords: false;
  performsDatabaseAccess: false;
  callsExternalSystems: false;
  implementsWorkflowRouting: false;
  performsWriteback: false;
  productBehaviorImplemented: false;
}

export interface AuditTenantIsolationIdempotencyPolicy {
  specGapId: 'SPEC_GAP-0046';
  status: 'resolved';
  selectedOption: 'option-1';
  implementation: 'metadata_only_policy';
  sourceArtifacts: readonly string[];
  governingModules: readonly ['M01', 'M26'];
  metadataOnly: true;
  allowedPhiSafeEvidenceLabels: readonly string[];
  forbiddenSensitiveValues: readonly string[];
  activationPrerequisites: readonly string[];
  createsTenantPartitions: false;
  createsIdempotencyStores: false;
  deduplicatesRuntimeRequests: false;
  writesAuditStorage: false;
  createsAuditRecords: false;
  performsDatabaseAccess: false;
  callsExternalSystems: false;
  implementsWorkflowRouting: false;
  performsWriteback: false;
  productBehaviorImplemented: false;
}

export interface AuditReplayDeadLetterPolicy {
  specGapId: 'SPEC_GAP-0047';
  status: 'resolved';
  selectedOption: 'option-1';
  implementation: 'metadata_only_policy';
  sourceArtifacts: readonly string[];
  governingModules: readonly ['M04', 'M25', 'M26', 'M34'];
  metadataOnly: true;
  allowedPhiSafeEvidenceLabels: readonly string[];
  forbiddenSensitiveValues: readonly string[];
  activationPrerequisites: readonly string[];
  createsDeadLetterRecords: false;
  createsReplayJobs: false;
  replaysEvents: false;
  createsEventEnvelopes: false;
  projectsAuditEvents: false;
  runsMigrationAdapters: false;
  handlesEvents: false;
  performsDatabaseAccess: false;
  callsExternalSystems: false;
  implementsWorkflowRouting: false;
  performsWriteback: false;
  productBehaviorImplemented: false;
}

export interface BreakGlassAuditPolicy {
  specGapId: 'SPEC_GAP-0048';
  status: 'resolved';
  selectedOption: 'option-1';
  implementation: 'metadata_only_policy';
  sourceArtifacts: readonly string[];
  governingModule: 'M01';
  metadataOnly: true;
  allowedPhiSafeEvidenceLabels: readonly string[];
  forbiddenSensitiveValues: readonly string[];
  activationPrerequisites: readonly string[];
  opensBreakGlassSessions: false;
  closesBreakGlassSessions: false;
  evaluatesAccess: false;
  authorizesActions: false;
  persistsAuditRecords: false;
  callsIdentitySystems: false;
  performsDatabaseAccess: false;
  implementsWorkflowRouting: false;
  performsWriteback: false;
  productBehaviorImplemented: false;
}

export interface ConsentDecisionPolicy {
  specGapId: 'SPEC_GAP-0049';
  status: 'resolved';
  selectedOption: 'option-1';
  implementation: 'metadata_only_policy';
  sourceArtifacts: readonly string[];
  governingModule: 'M01';
  metadataOnly: true;
  allowedPhiSafeEvidenceLabels: readonly string[];
  forbiddenSensitiveValues: readonly string[];
  activationPrerequisites: readonly string[];
  evaluatesConsent: false;
  grantsCaregiverAccess: false;
  blocksCare: false;
  persistsConsentRecords: false;
  callsApis: false;
  enforcesAuthorization: false;
  performsDatabaseAccess: false;
  implementsWorkflowRouting: false;
  performsWriteback: false;
  productBehaviorImplemented: false;
}

export interface RbacAuditHealthcareSafetyTestPolicy {
  specGapId: 'SPEC_GAP-0050';
  status: 'resolved';
  selectedOption: 'option-1';
  implementation: 'metadata_only_policy';
  sourceArtifacts: readonly string[];
  governingModules: readonly ['M01', 'M04', 'M14', 'M15', 'M21', 'M23', 'M24', 'M26'];
  metadataOnly: true;
  requiredAcceptanceCategories: readonly string[];
  allowedPhiSafeEvidenceLabels: readonly string[];
  forbiddenSensitiveValues: readonly string[];
  activationPrerequisites: readonly string[];
  executesHealthcareSafetyTests: false;
  implementsRuntimeBehavior: false;
  implementsRbacAbacEnforcement: false;
  persistsAuditRecords: false;
  performsDatabaseAccess: false;
  callsExternalSystems: false;
  implementsWorkflowRouting: false;
  performsWriteback: false;
  productBehaviorImplemented: false;
}

export type RbacAbacDecisionPreview =
  | 'allowed'
  | 'denied'
  | 'missing_permission'
  | 'missing_context'
  | 'break_glass_required'
  | 'consent_required'
  | 'future_policy_required';

export interface RbacAbacEvaluationContract {
  specGapId: 'SPEC_GAP-0051';
  status: 'resolved';
  selectedOption: 'option-1';
  implementation: 'side_effect_free_contract_helper';
  sourceArtifacts: readonly string[];
  governingModule: 'M01';
  helperName: 'previewRbacAbacEvaluation';
  staticPermissionSource: 'contracts.rbacPermissions';
  sideEffectFree: true;
  nonAuthoritative: true;
  metadataOnlyOutput: true;
  allowedDecisionPreviews: readonly RbacAbacDecisionPreview[];
  allowedPhiSafeEvidenceLabels: readonly string[];
  allowedContextLabels: readonly string[];
  forbiddenSensitiveValues: readonly string[];
  activationPrerequisites: readonly string[];
  enforcesRbacAbac: false;
  authorizesActions: false;
  deniesRealActions: false;
  opensBreakGlassSessions: false;
  closesBreakGlassSessions: false;
  evaluatesRealConsent: false;
  grantsCaregiverAccess: false;
  persistsAuditRecords: false;
  createsDeniedActionAuditRecords: false;
  performsDatabaseAccess: false;
  callsIdentitySystems: false;
  callsApis: false;
  implementsWorkflowRouting: false;
  emitsEvents: false;
  consumesEvents: false;
  replaysEvents: false;
  createsDeadLetters: false;
  performsWriteback: false;
  sendsPatientCommunications: false;
  performsClinicalDecisioning: false;
  performsBillingCodingOrClaimActions: false;
  performsInfectionControlDecisioning: false;
  performsAiBehavior: false;
  productBehaviorImplemented: false;
}

export interface RbacAbacEvaluationInput {
  role?: string;
  moduleId?: string;
  permission?: string;
  contextLabels?: readonly string[];
  highRiskAction?: boolean;
  breakGlassRequired?: boolean;
  consentRequired?: boolean;
}

export interface RbacAbacEvaluationPreview {
  specGapId: 'SPEC_GAP-0051';
  helperName: 'previewRbacAbacEvaluation';
  decisionPreview: RbacAbacDecisionPreview;
  nonAuthoritative: true;
  sideEffectFree: true;
  metadataOnlyOutput: true;
  evidence: {
    roleLabel: string;
    moduleId: string;
    permissionLabel: string;
    requiredContextLabels: readonly string[];
    missingContextLabels: readonly string[];
    acceptedContextLabels: readonly string[];
  };
  reasonCodes: readonly string[];
  sourceArtifacts: readonly string[];
  safety: {
    enforcesRbacAbac: false;
    authorizesActions: false;
    deniesRealActions: false;
    opensBreakGlassSessions: false;
    closesBreakGlassSessions: false;
    evaluatesRealConsent: false;
    grantsCaregiverAccess: false;
    persistsAuditRecords: false;
    createsDeniedActionAuditRecords: false;
    performsDatabaseAccess: false;
    callsIdentitySystems: false;
    callsApis: false;
    implementsWorkflowRouting: false;
    emitsEvents: false;
    consumesEvents: false;
    replaysEvents: false;
    createsDeadLetters: false;
    performsWriteback: false;
    sendsPatientCommunications: false;
    performsClinicalDecisioning: false;
    performsBillingCodingOrClaimActions: false;
    performsInfectionControlDecisioning: false;
    performsAiBehavior: false;
    productBehaviorImplemented: false;
  };
}

export type DeniedActionTraceConsistencyPreviewStatus =
  | 'trace_consistent'
  | 'trace_incomplete'
  | 'trace_unknown_reference'
  | 'trace_mismatch'
  | 'future_policy_required';

export interface DeniedActionTraceConsistencyContract {
  specGapId: 'SPEC_GAP-0115';
  status: 'resolved';
  selectedOption: 'option-1';
  implementation: 'side_effect_free_contract_helper';
  sourceArtifacts: readonly string[];
  governingModules: readonly ['M01', 'M24', 'M26', 'M34'];
  helperName: 'previewDeniedActionTraceConsistency';
  staticSources: readonly string[];
  sideEffectFree: true;
  nonAuthoritative: true;
  metadataOnlyOutput: true;
  allowedConsistencyPreviews: readonly DeniedActionTraceConsistencyPreviewStatus[];
  requiredTraceLabels: readonly string[];
  allowedPhiSafeEvidenceLabels: readonly string[];
  forbiddenSensitiveValues: readonly string[];
  activationPrerequisites: readonly string[];
  enforcesRbacAbac: false;
  authorizesActions: false;
  deniesRealActions: false;
  createsDeniedActionAuditRecords: false;
  createsAuditRecords: false;
  persistsAuditRecords: false;
  writesAuditStorage: false;
  performsDatabaseAccess: false;
  callsIdentitySystems: false;
  callsApis: false;
  implementsWorkflowRouting: false;
  emitsEvents: false;
  consumesEvents: false;
  replaysEvents: false;
  createsDeadLetters: false;
  performsWriteback: false;
  sendsPatientCommunications: false;
  performsClinicalDecisioning: false;
  performsBillingCodingOrClaimActions: false;
  performsInfectionControlDecisioning: false;
  performsAiBehavior: false;
  productBehaviorImplemented: false;
}

export interface DeniedActionTraceConsistencyInput extends RbacAbacEvaluationInput {
  screenId?: string;
  routePath?: string;
  actionCategory?: string;
  safetyClassification?: string;
}

export interface DeniedActionTraceConsistencyPreview {
  specGapId: 'SPEC_GAP-0115';
  helperName: 'previewDeniedActionTraceConsistency';
  consistencyPreview: DeniedActionTraceConsistencyPreviewStatus;
  nonAuthoritative: true;
  sideEffectFree: true;
  metadataOnlyOutput: true;
  evidence: {
    moduleId: string;
    screenId: string;
    routePath: string;
    routeScreenModuleAlignment: string;
    roleLabel: string;
    permissionLabel: string;
    decisionPreview: RbacAbacDecisionPreview;
    auditEventTypeLabel: string;
    actionCategoryLabel: string;
    safetyClassificationLabel: string;
    policyGateId: string;
    requiredContextLabels: readonly string[];
    missingContextLabels: readonly string[];
    missingTraceLabels: readonly string[];
    rbacGrantCountForModule: number;
  };
  auditEnvelopePreview: {
    sideEffectFree: true;
    nonPersistent: true;
    missingRequiredFieldLabels: readonly string[];
    rejectedInputValuePolicy: 'raw unknown values are never echoed';
  };
  reasonCodes: readonly string[];
  sourceArtifacts: readonly string[];
  safety: {
    enforcesRbacAbac: false;
    authorizesActions: false;
    deniesRealActions: false;
    createsDeniedActionAuditRecords: false;
    createsAuditRecords: false;
    persistsAuditRecords: false;
    writesAuditStorage: false;
    performsDatabaseAccess: false;
    callsIdentitySystems: false;
    callsApis: false;
    implementsWorkflowRouting: false;
    emitsEvents: false;
    consumesEvents: false;
    replaysEvents: false;
    createsDeadLetters: false;
    performsWriteback: false;
    sendsPatientCommunications: false;
    performsClinicalDecisioning: false;
    performsBillingCodingOrClaimActions: false;
    performsInfectionControlDecisioning: false;
    performsAiBehavior: false;
    productBehaviorImplemented: false;
  };
}

export interface RbacAuditDenialGovernancePolicy {
  specGapId: string;
  status: 'resolved';
  selectedOption: 'option-1';
  implementation: 'metadata_only_policy' | 'side_effect_free_contract_helper';
  sourceArtifacts: readonly string[];
  governingModules: readonly string[];
  policyName: string;
  metadataOnly: true;
  sideEffectFree: boolean;
  nonAuthoritative: true;
  allowedPhiSafeEvidenceLabels: readonly string[];
  forbiddenSensitiveValues: readonly string[];
  staticEvidenceLabels: readonly string[];
  activationPrerequisites: readonly string[];
  enforcesRbacAbac: false;
  authorizesActions: false;
  deniesRealActions: false;
  createsDeniedActionAuditRecords: false;
  createsAuditRecords: false;
  persistsAuditRecords: false;
  writesAuditStorage: false;
  performsDatabaseAccess: false;
  callsIdentitySystems: false;
  callsApis: false;
  implementsWorkflowRouting: false;
  emitsEvents: false;
  consumesEvents: false;
  replaysEvents: false;
  createsDeadLetters: false;
  performsWriteback: false;
  sendsPatientCommunications: false;
  performsClinicalDecisioning: false;
  performsBillingCodingOrClaimActions: false;
  performsInfectionControlDecisioning: false;
  performsAiBehavior: false;
  productBehaviorImplemented: false;
}

export interface RbacAuditDenialGovernanceCoveragePreview {
  specGapIds: readonly string[];
  helperName: 'previewRbacAuditDenialGovernanceCoverage';
  coveragePreview: 'source_trace_available' | 'source_trace_incomplete' | 'unknown_module';
  nonAuthoritative: true;
  sideEffectFree: true;
  metadataOnlyOutput: true;
  evidence: {
    moduleId: string;
    screenCount: number;
    routeCount: number;
    rbacGrantCount: number;
    testReferenceCount: number;
    readinessGateIds: readonly string[];
    forbiddenRuntimeExportCount: number;
  };
  safety: Readonly<Record<string, false>>;
}

export interface AuditEnvelopePreviewContract {
  specGapId: 'SPEC_GAP-0052';
  status: 'resolved';
  selectedOption: 'option-1';
  implementation: 'side_effect_free_contract_helper';
  sourceArtifacts: readonly string[];
  governingModules: readonly ['M01', 'M04', 'M24', 'M26'];
  helperName: 'buildAuditEnvelopePreview';
  sideEffectFree: true;
  nonPersistent: true;
  metadataOnlyOutput: true;
  allowedAuditEventTypeLabels: readonly string[];
  allowedActionCategoryLabels: readonly string[];
  allowedDecisionCodeLabels: readonly string[];
  allowedPhiSafeEvidenceLabels: readonly string[];
  forbiddenSensitiveValues: readonly string[];
  activationPrerequisites: readonly string[];
  createsAuditRecords: false;
  persistsAuditRecords: false;
  writesAuditStorage: false;
  createsEventEnvelopes: false;
  createsDeadLetters: false;
  performsDatabaseAccess: false;
  callsApis: false;
  callsExternalSystems: false;
  implementsWorkflowRouting: false;
  emitsEvents: false;
  consumesEvents: false;
  replaysEvents: false;
  performsWriteback: false;
  productBehaviorImplemented: false;
}

export interface AuditEnvelopePreviewInput {
  auditEventType?: string;
  moduleId?: string;
  sourceArtifact?: string;
  policyGateId?: string;
  actorRole?: string;
  permissionName?: string;
  actionCategory?: string;
  decisionCode?: string;
  reasonCode?: string;
  correlationLabel?: string;
  tenantScopeLabel?: string;
  safetyClassification?: string;
}

export interface AuditEnvelopePreview {
  specGapId: 'SPEC_GAP-0052';
  helperName: 'buildAuditEnvelopePreview';
  sideEffectFree: true;
  nonPersistent: true;
  metadataOnlyOutput: true;
  envelopePreview: {
    auditEventType: string;
    moduleId: string;
    sourceArtifact: string;
    policyGateId: string;
    actorRole: string;
    permissionName: string;
    actionCategory: string;
    decisionCode: string;
    reasonCodeLabel: string;
    correlationLabel: string;
    tenantScopeLabel: string;
    safetyClassification: string;
  };
  missingRequiredFieldLabels: readonly string[];
  rejectedInputValuePolicy: 'raw unknown values are never echoed';
  sourceArtifacts: readonly string[];
  safety: {
    createsAuditRecords: false;
    persistsAuditRecords: false;
    writesAuditStorage: false;
    createsEventEnvelopes: false;
    createsDeadLetters: false;
    performsDatabaseAccess: false;
    callsApis: false;
    callsExternalSystems: false;
    implementsWorkflowRouting: false;
    emitsEvents: false;
    consumesEvents: false;
    replaysEvents: false;
    performsWriteback: false;
    productBehaviorImplemented: false;
  };
}

export interface AuditPersistenceActivationPlan {
  specGapId: 'SPEC_GAP-0053';
  status: 'resolved';
  selectedOption: 'option-1';
  implementation: 'metadata_only_activation_plan';
  sourceArtifacts: readonly string[];
  governingModules: readonly ['M01', 'M04', 'M24', 'M26'];
  metadataOnly: true;
  currentStatus: 'persistence_blocked_pending_future_storage_decision';
  requiredFutureDecisions: readonly string[];
  allowedPhiSafeEvidenceLabels: readonly string[];
  forbiddenSensitiveValues: readonly string[];
  activationPrerequisites: readonly string[];
  createsAuditRecords: false;
  persistsAuditRecords: false;
  writesAuditStorage: false;
  createsDatabaseMigrations: false;
  performsDatabaseAccess: false;
  callsApis: false;
  implementsAuditQueries: false;
  implementsWorkflowRouting: false;
  emitsEvents: false;
  performsWriteback: false;
  productBehaviorImplemented: false;
}

export interface ApiRuntimeBoundaryPolicy {
  specGapId: 'SPEC_GAP-0054';
  status: 'resolved';
  selectedOption: 'option-1';
  implementation: 'metadata_only_runtime_boundary_policy';
  sourceArtifacts: readonly string[];
  governingModule: 'M34';
  metadataOnly: true;
  runtimeDependencyPolicy: 'no_runtime_dependencies_installed_in_this_tranche';
  requestValidationPolicy: 'metadata_only_request_validation_contract_pending_future_runtime_task';
  responseEnvelopePolicy: 'metadata_only_openapi_success_error_envelope_alignment';
  authAuditIdempotencyPolicy: 'metadata_only_auth_audit_idempotency_prerequisites_defined_outside_runtime';
  allowedPhiSafeEvidenceLabels: readonly string[];
  forbiddenSensitiveValues: readonly string[];
  activationPrerequisites: readonly string[];
  installsRuntimeDependencies: false;
  startsApiServers: false;
  registersEndpointHandlers: false;
  validatesLiveRequests: false;
  serializesRuntimeResponses: false;
  enforcesAuthorization: false;
  createsAuditRecords: false;
  performsIdempotencyDeduplication: false;
  performsDatabaseAccess: false;
  callsExternalSystems: false;
  emitsEvents: false;
  implementsWorkflowRouting: false;
  performsWriteback: false;
  productBehaviorImplemented: false;
}

export interface RuntimeGovernanceCandidateTranche {
  trancheId: string;
  status: RuntimeGovernanceTrancheStatus;
  governingModules: readonly string[];
  prerequisiteGateIds: readonly string[];
  forbiddenUntilActivated: readonly string[];
}

export interface RuntimeGovernanceReadinessGate {
  gateId: string;
  status: RuntimeGovernanceGateStatus;
  evidence: string;
  currentValue: unknown;
  requiredValue: unknown;
}

export interface RuntimeGovernanceContract {
  specGapId: 'SPEC_GAP-0042';
  status: 'resolved';
  selectedTranche: 'METADATA_TEST_FIRST_RUNTIME_GOVERNANCE';
  candidateTrancheCount: number;
  runtimeActivationPrerequisitePolicyCount: number;
  reviewReadinessPolicyCount: number;
  staticQaReleaseReadinessPolicyCount: number;
  postSpree277ReadinessPolicyCount: number;
  postSpree327ReviewPackagingPolicyCount: number;
  crossRuntimeDecisionDossierPolicyCount: number;
  readinessGateCount: number;
  passingMetadataGateCount: number;
  passingSideEffectFreeContractGateCount: number;
  futureDecisionGateCount: number;
  forbiddenExports: readonly string[];
  eventRuntimeCurrentPhase: 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING';
  staticMetadataOnly: true;
  productBehaviorImplemented: false;
  deniedActionAuditPolicy: DeniedActionAuditPolicy;
  auditStorageEnvelopePolicy: AuditStorageEnvelopePolicy;
  auditRetentionRedactionPolicy: AuditRetentionRedactionPolicy;
  auditTenantIsolationIdempotencyPolicy: AuditTenantIsolationIdempotencyPolicy;
  auditReplayDeadLetterPolicy: AuditReplayDeadLetterPolicy;
  breakGlassAuditPolicy: BreakGlassAuditPolicy;
  consentDecisionPolicy: ConsentDecisionPolicy;
  rbacAuditHealthcareSafetyTestPolicy: RbacAuditHealthcareSafetyTestPolicy;
  rbacAbacEvaluationContract: RbacAbacEvaluationContract;
  deniedActionTraceConsistencyContract: DeniedActionTraceConsistencyContract;
  rbacAuditDenialGovernancePolicies: readonly RbacAuditDenialGovernancePolicy[];
  auditEnvelopePreviewContract: AuditEnvelopePreviewContract;
  auditPersistenceActivationPlan: AuditPersistenceActivationPlan;
  apiRuntimeBoundaryPolicy: ApiRuntimeBoundaryPolicy;
  apiClientTransportPolicy: Readonly<Record<string, unknown>>;
  referenceClinicFixtureFieldAllowlist: Readonly<Record<string, unknown>>;
  syntheticFixturePrivacyHygieneGate: Readonly<Record<string, unknown>>;
  azureDeploymentIdentityBoundaryPolicy: Readonly<Record<string, unknown>>;
  azureScaffoldSkeletonValidation: Readonly<Record<string, unknown>>;
  nextStaticShellExpansionReadiness: Readonly<Record<string, unknown>>;
  runtimeActivationPrerequisites: RuntimeActivationPrerequisiteReport;
  reviewReadiness: ReviewReadinessReport;
  staticQaReleaseReadiness: StaticQaReleaseReadinessReport;
  postSpree277Readiness: PostSpree277ReadinessReport;
  postSpree327ReviewPackaging: PostSpree327ReviewPackagingReport;
  crossRuntimeDecisionDossier: CrossRuntimeDecisionDossierReport;
  safety: RuntimeGovernanceSafety;
}

export interface RuntimeGovernanceReport {
  sourceHealth: {
    generatedSpecGaps: number;
    productBehaviorImplemented: boolean;
  };
  decision: RuntimeGovernanceDecision;
  deniedActionAuditPolicy: DeniedActionAuditPolicy;
  auditStorageEnvelopePolicy: AuditStorageEnvelopePolicy;
  auditRetentionRedactionPolicy: AuditRetentionRedactionPolicy;
  auditTenantIsolationIdempotencyPolicy: AuditTenantIsolationIdempotencyPolicy;
  auditReplayDeadLetterPolicy: AuditReplayDeadLetterPolicy;
  breakGlassAuditPolicy: BreakGlassAuditPolicy;
  consentDecisionPolicy: ConsentDecisionPolicy;
  rbacAuditHealthcareSafetyTestPolicy: RbacAuditHealthcareSafetyTestPolicy;
  rbacAbacEvaluationContract: RbacAbacEvaluationContract;
  deniedActionTraceConsistencyContract: DeniedActionTraceConsistencyContract;
  rbacAuditDenialGovernancePolicies: readonly RbacAuditDenialGovernancePolicy[];
  auditEnvelopePreviewContract: AuditEnvelopePreviewContract;
  auditPersistenceActivationPlan: AuditPersistenceActivationPlan;
  apiRuntimeBoundaryPolicy: ApiRuntimeBoundaryPolicy;
  apiClientTransportPolicy: Readonly<Record<string, unknown>>;
  referenceClinicFixtureFieldAllowlist: Readonly<Record<string, unknown>>;
  syntheticFixturePrivacyHygieneGate: Readonly<Record<string, unknown>>;
  azureDeploymentIdentityBoundaryPolicy: Readonly<Record<string, unknown>>;
  azureScaffoldSkeletonValidation: Readonly<Record<string, unknown>>;
  nextStaticShellExpansionReadiness: Readonly<Record<string, unknown>>;
  runtimeActivationPrerequisites: RuntimeActivationPrerequisiteReport;
  reviewReadiness: ReviewReadinessReport;
  staticQaReleaseReadiness: StaticQaReleaseReadinessReport;
  postSpree277Readiness: PostSpree277ReadinessReport;
  postSpree327ReviewPackaging: PostSpree327ReviewPackagingReport;
  crossRuntimeDecisionDossier: CrossRuntimeDecisionDossierReport;
  contract: RuntimeGovernanceContract;
  candidateTranches: readonly RuntimeGovernanceCandidateTranche[];
  readinessGates: readonly RuntimeGovernanceReadinessGate[];
  eventRuntimePlanning: {
    currentPhase: 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING';
    allowedSideEffectClasses: readonly string[];
    productBehaviorImplemented: false;
    executableEventRuntimeRequiresFutureSpecGapDecision: true;
  };
  safety: RuntimeGovernanceSafety;
}

export interface RuntimeGovernanceValidationResult {
  ok: boolean;
  errors: readonly string[];
  report: RuntimeGovernanceReport;
}

export type RuntimeActivationPrerequisitePolicy = Readonly<Record<string, unknown>>;
export type ReviewReadinessPolicy = Readonly<Record<string, unknown>>;
export type StaticQaReleaseReadinessPolicy = Readonly<Record<string, unknown>>;
export type PostSpree277ReadinessPolicy = Readonly<Record<string, unknown>>;
export type PostSpree327ReviewPackagingPolicy = Readonly<Record<string, unknown>>;
export type CrossRuntimeDecisionDossierPolicy = Readonly<Record<string, unknown>>;

export interface RuntimeActivationPrerequisiteReport {
  sourceHealth: {
    generatedSpecGaps: number;
    productBehaviorImplemented: boolean;
  };
  policyCount: number;
  categoryCounts: Readonly<Record<string, number>>;
  policies: readonly RuntimeActivationPrerequisitePolicy[];
  ciSecurityReadinessEvidence: Readonly<Record<string, unknown>>;
  contractProvenanceManifest: Readonly<Record<string, unknown>>;
  openApiOperationCoverageMatrix: Readonly<Record<string, unknown>>;
  databaseObjectCoverageMatrix: Readonly<Record<string, unknown>>;
  eventContractCoverageMatrix: Readonly<Record<string, unknown>>;
  rbacContractCoverageMatrix: Readonly<Record<string, unknown>>;
  testReferenceCoverageMatrix: Readonly<Record<string, unknown>>;
  backlogTraceabilityCoverageMatrix: Readonly<Record<string, unknown>>;
  permissionRiskTierMatrix: Readonly<Record<string, unknown>>;
  auditEvidencePreviewValidatorContract: Readonly<Record<string, unknown>>;
  deniedActionAuditPreviewCompositionContract: Readonly<Record<string, unknown>>;
  apiRuntimeActivationBlockerPolicy: Readonly<Record<string, unknown>>;
  eventWorkflowActivationBlockerPolicy: Readonly<Record<string, unknown>>;
  fixtureAzureReleaseBlockerPolicy: Readonly<Record<string, unknown>>;
  crossRuntimeForbiddenExportScan: Readonly<Record<string, unknown>>;
  safety: Readonly<Record<string, boolean>>;
}

export interface RuntimeActivationValidationResult {
  ok: boolean;
  errors: readonly string[];
  report: RuntimeActivationPrerequisiteReport;
}

export interface ReviewReadinessReport {
  sourceHealth: {
    generatedSpecGaps: number;
    productBehaviorImplemented: boolean;
  };
  policyCount: number;
  categoryCounts: Readonly<Record<string, number>>;
  policies: readonly ReviewReadinessPolicy[];
  worktreeCleanupReviewEvidence: Readonly<Record<string, unknown>>;
  ciReleaseSecurityReadinessMatrix: Readonly<Record<string, unknown>>;
  runtimeActivationDecisionPacketIndex: Readonly<Record<string, unknown>>;
  staticShellReviewEvidenceIndex: Readonly<Record<string, unknown>>;
  commercialReviewCheckpointPackage: Readonly<Record<string, unknown>>;
  safety: Readonly<Record<string, boolean>>;
}

export interface ReviewReadinessValidationResult {
  ok: boolean;
  errors: readonly string[];
  report: ReviewReadinessReport;
}

export interface StaticQaReleaseReadinessReport {
  sourceHealth: {
    generatedSpecGaps: number;
    productBehaviorImplemented: boolean;
  };
  policyCount: number;
  categoryCounts: Readonly<Record<string, number>>;
  policies: readonly StaticQaReleaseReadinessPolicy[];
  reviewBatchFileManifest: Readonly<Record<string, unknown>>;
  staticShellQaEvidence: Readonly<Record<string, unknown>>;
  generatedContractIntegrityReviewEvidence: Readonly<Record<string, unknown>>;
  governancePreviewHardeningEvidence: Readonly<Record<string, unknown>>;
  runtimeDecisionInputChecklistIndex: Readonly<Record<string, unknown>>;
  commercialStaticReadinessEvidencePack: Readonly<Record<string, unknown>>;
  safety: Readonly<Record<string, boolean>>;
}

export interface StaticQaReleaseReadinessValidationResult {
  ok: boolean;
  errors: readonly string[];
  report: StaticQaReleaseReadinessReport;
}

export interface PostSpree277ReadinessReport {
  sourceHealth: {
    generatedSpecGaps: number;
    productBehaviorImplemented: boolean;
  };
  policyCount: number;
  categoryCounts: Readonly<Record<string, number>>;
  policies: readonly PostSpree277ReadinessPolicy[];
  reviewStabilizationEvidence: Readonly<Record<string, unknown>>;
  staticShellQaDepthEvidence: Readonly<Record<string, unknown>>;
  generatedControlIntegrityEvidenceV2: Readonly<Record<string, unknown>>;
  ciSecurityEvidencePackV2: Readonly<Record<string, unknown>>;
  governancePreviewProofEvidence: Readonly<Record<string, unknown>>;
  runtimeActivationPrerequisiteScorecard: Readonly<Record<string, unknown>>;
  runtimeActivationDecisionPacketsV2: readonly Readonly<Record<string, unknown>>[];
  safety: Readonly<Record<string, boolean>>;
}

export interface PostSpree277ReadinessValidationResult {
  ok: boolean;
  errors: readonly string[];
  report: PostSpree277ReadinessReport;
}

export interface PostSpree327ReviewPackagingReport {
  sourceHealth: {
    generatedSpecGaps: number;
    productBehaviorImplemented: boolean;
  };
  policyCount: number;
  categoryCounts: Readonly<Record<string, number>>;
  policies: readonly PostSpree327ReviewPackagingPolicy[];
  reviewPackagingSetup: Readonly<Record<string, unknown>>;
  reviewPackagingEvidencePacks: Readonly<Record<string, unknown>>;
  reviewPackagingGuardrails: Readonly<Record<string, unknown>>;
  reviewPackagingHumanHandoff: Readonly<Record<string, unknown>>;
  harnessEvidence: Readonly<Record<string, unknown>>;
  priorCheckpoint: Readonly<Record<string, unknown>>;
  safety: Readonly<Record<string, boolean>>;
}

export interface PostSpree327ReviewPackagingValidationResult {
  ok: boolean;
  errors: readonly string[];
  report: PostSpree327ReviewPackagingReport;
}

export interface CrossRuntimeDecisionDossierReport {
  sourceHealth: {
    generatedSpecGaps: number;
    productBehaviorImplemented: boolean;
  };
  policyCount: number;
  categoryCounts: Readonly<Record<string, number>>;
  policies: readonly CrossRuntimeDecisionDossierPolicy[];
  dossier: Readonly<Record<string, unknown>>;
  readinessMatrix: Readonly<Record<string, unknown>>;
  dependencyGraph: Readonly<Record<string, unknown>>;
  blockerRegister: Readonly<Record<string, unknown>>;
  recommendedFirstExecutableLane: Readonly<Record<string, unknown>>;
  priorDecisionPackets: readonly Readonly<Record<string, unknown>>[];
  forbiddenExportScan: Readonly<Record<string, unknown>>;
  previousCheckpoint: Readonly<Record<string, unknown>>;
  safety: Readonly<Record<string, boolean>>;
}

export interface CrossRuntimeDecisionDossierValidationResult {
  ok: boolean;
  errors: readonly string[];
  requestedAreaStatus: Readonly<Record<string, unknown>>;
  report: CrossRuntimeDecisionDossierReport;
}

export declare const runtimeGovernanceSafety: RuntimeGovernanceSafety;
export declare const runtimeGovernanceDecision: RuntimeGovernanceDecision;
export declare const deniedActionAuditPolicy: DeniedActionAuditPolicy;
export declare const auditStorageEnvelopePolicy: AuditStorageEnvelopePolicy;
export declare const auditRetentionRedactionPolicy: AuditRetentionRedactionPolicy;
export declare const auditTenantIsolationIdempotencyPolicy: AuditTenantIsolationIdempotencyPolicy;
export declare const auditReplayDeadLetterPolicy: AuditReplayDeadLetterPolicy;
export declare const breakGlassAuditPolicy: BreakGlassAuditPolicy;
export declare const consentDecisionPolicy: ConsentDecisionPolicy;
export declare const rbacAuditHealthcareSafetyTestPolicy: RbacAuditHealthcareSafetyTestPolicy;
export declare const rbacAbacEvaluationContract: RbacAbacEvaluationContract;
export declare const deniedActionTraceConsistencyContract: DeniedActionTraceConsistencyContract;
export declare const deniedActionRoleScreenCoverageMatrix: RbacAuditDenialGovernancePolicy;
export declare const permissionDeniedShellStatePolicy: RbacAuditDenialGovernancePolicy;
export declare const deniedActionReasonCodeCatalog: RbacAuditDenialGovernancePolicy;
export declare const highRiskPermissionClassificationPolicy: RbacAuditDenialGovernancePolicy;
export declare const breakGlassDeniedActionReviewConsistency: RbacAuditDenialGovernancePolicy;
export declare const consentDeniedActionTraceConsistency: RbacAuditDenialGovernancePolicy;
export declare const auditEvidenceLabelCoverageMatrix: RbacAuditDenialGovernancePolicy;
export declare const rbacTestReferenceDeniedActionCrosslinks: RbacAuditDenialGovernancePolicy;
export declare const forbiddenRuntimeExportAuditHardening: RbacAuditDenialGovernancePolicy;
export declare const rbacAuditDenialGovernanceCheckpoint: RbacAuditDenialGovernancePolicy;
export declare const rbacAuditDenialGovernancePolicies: readonly RbacAuditDenialGovernancePolicy[];
export declare const auditEnvelopePreviewContract: AuditEnvelopePreviewContract;
export declare const auditPersistenceActivationPlan: AuditPersistenceActivationPlan;
export declare const apiRuntimeBoundaryPolicy: ApiRuntimeBoundaryPolicy;
export declare const apiClientTransportPolicy: Readonly<Record<string, unknown>>;
export declare const referenceClinicFixtureFieldAllowlist: Readonly<Record<string, unknown>>;
export declare const syntheticFixturePrivacyHygieneGate: Readonly<Record<string, unknown>>;
export declare const azureDeploymentIdentityBoundaryPolicy: Readonly<Record<string, unknown>>;
export declare const azureScaffoldSkeletonValidation: Readonly<Record<string, unknown>>;
export declare const nextStaticShellExpansionReadiness: Readonly<Record<string, unknown>>;
export declare const runtimeActivationPrerequisitePolicies: readonly RuntimeActivationPrerequisitePolicy[];
export declare const runtimeActivationPrerequisitePoliciesBySpecGapId: Readonly<Record<string, RuntimeActivationPrerequisitePolicy>>;
export declare const runtimeActivationPrerequisitePoliciesByCategory: Readonly<Record<string, readonly RuntimeActivationPrerequisitePolicy[]>>;
export declare const reviewReadinessPolicies: readonly ReviewReadinessPolicy[];
export declare const reviewReadinessPoliciesBySpecGapId: Readonly<Record<string, ReviewReadinessPolicy>>;
export declare const reviewReadinessPoliciesByCategory: Readonly<Record<string, readonly ReviewReadinessPolicy[]>>;
export declare const staticQaReleaseReadinessPolicies: readonly StaticQaReleaseReadinessPolicy[];
export declare const staticQaReleaseReadinessPoliciesBySpecGapId: Readonly<Record<string, StaticQaReleaseReadinessPolicy>>;
export declare const staticQaReleaseReadinessPoliciesByCategory: Readonly<Record<string, readonly StaticQaReleaseReadinessPolicy[]>>;
export declare const postSpree277ReadinessPolicies: readonly PostSpree277ReadinessPolicy[];
export declare const postSpree277ReadinessPoliciesBySpecGapId: Readonly<Record<string, PostSpree277ReadinessPolicy>>;
export declare const postSpree277ReadinessPoliciesByCategory: Readonly<Record<string, readonly PostSpree277ReadinessPolicy[]>>;
export declare const postSpree327ReviewPackagingPolicies: readonly PostSpree327ReviewPackagingPolicy[];
export declare const postSpree327ReviewPackagingPoliciesBySpecGapId: Readonly<Record<string, PostSpree327ReviewPackagingPolicy>>;
export declare const postSpree327ReviewPackagingPoliciesByCategory: Readonly<Record<string, readonly PostSpree327ReviewPackagingPolicy[]>>;
export declare const crossRuntimeDecisionDossierPolicies: readonly CrossRuntimeDecisionDossierPolicy[];
export declare const crossRuntimeDecisionDossierPoliciesBySpecGapId: Readonly<Record<string, CrossRuntimeDecisionDossierPolicy>>;
export declare const crossRuntimeDecisionDossierPoliciesByCategory: Readonly<Record<string, readonly CrossRuntimeDecisionDossierPolicy[]>>;
export declare const reviewStabilizationPolicies: readonly PostSpree277ReadinessPolicy[];
export declare const staticShellQaDepthPolicies: readonly PostSpree277ReadinessPolicy[];
export declare const generatedControlIntegrityPolicies: readonly PostSpree277ReadinessPolicy[];
export declare const ciSecurityEvidencePolicies: readonly PostSpree277ReadinessPolicy[];
export declare const governancePreviewProofPolicies: readonly PostSpree277ReadinessPolicy[];
export declare const runtimeActivationDecisionPacketsV2: readonly Readonly<Record<string, unknown>>[];
export declare const reviewPackagingSetupPolicies: readonly PostSpree327ReviewPackagingPolicy[];
export declare const subsystemReviewPackPolicies: readonly PostSpree327ReviewPackagingPolicy[];
export declare const reviewPackagingGuardrailPolicies: readonly PostSpree327ReviewPackagingPolicy[];
export declare const humanReviewHandoffPolicies: readonly PostSpree327ReviewPackagingPolicy[];
export declare const ciSecurityReadinessEvidence: Readonly<Record<string, unknown>>;
export declare const worktreeCleanupReviewEvidence: Readonly<Record<string, unknown>>;
export declare const ciReleaseSecurityReadinessMatrix: Readonly<Record<string, unknown>>;
export declare const runtimeActivationDecisionPacketIndex: Readonly<Record<string, unknown>>;
export declare const staticShellReviewEvidenceIndex: Readonly<Record<string, unknown>>;
export declare const commercialReviewCheckpointPackage: Readonly<Record<string, unknown>>;
export declare const reviewBatchFileManifest: Readonly<Record<string, unknown>>;
export declare const staticShellQaEvidence: Readonly<Record<string, unknown>>;
export declare const generatedContractIntegrityReviewEvidence: Readonly<Record<string, unknown>>;
export declare const governancePreviewHardeningEvidence: Readonly<Record<string, unknown>>;
export declare const runtimeDecisionInputChecklistIndex: Readonly<Record<string, unknown>>;
export declare const commercialStaticReadinessEvidencePack: Readonly<Record<string, unknown>>;
export declare const reviewStabilizationEvidence: Readonly<Record<string, unknown>>;
export declare const staticShellQaDepthEvidence: Readonly<Record<string, unknown>>;
export declare const generatedControlIntegrityEvidenceV2: Readonly<Record<string, unknown>>;
export declare const ciSecurityEvidencePackV2: Readonly<Record<string, unknown>>;
export declare const governancePreviewProofEvidence: Readonly<Record<string, unknown>>;
export declare const runtimeActivationPrerequisiteScorecard: Readonly<Record<string, unknown>>;
export declare const reviewPackagingEvidencePacks: Readonly<Record<string, unknown>>;
export declare const reviewPackagingGuardrails: Readonly<Record<string, unknown>>;
export declare const reviewPackagingHumanHandoff: Readonly<Record<string, unknown>>;
export declare const crossRuntimeActivationDecisionDossier: Readonly<Record<string, unknown>>;
export declare const runtimeActivationAreaReadinessMatrix: Readonly<Record<string, unknown>>;
export declare const runtimeActivationDependencyGraph: Readonly<Record<string, unknown>>;
export declare const recommendedFirstExecutableLane: Readonly<Record<string, unknown>>;
export declare const runtimeActivationBlockerRegister: Readonly<Record<string, unknown>>;
export declare const contractProvenanceManifest: Readonly<Record<string, unknown>>;
export declare const openApiOperationCoverageMatrix: Readonly<Record<string, unknown>>;
export declare const databaseObjectCoverageMatrix: Readonly<Record<string, unknown>>;
export declare const eventContractCoverageMatrix: Readonly<Record<string, unknown>>;
export declare const rbacContractCoverageMatrix: Readonly<Record<string, unknown>>;
export declare const testReferenceCoverageMatrix: Readonly<Record<string, unknown>>;
export declare const backlogTraceabilityCoverageMatrix: Readonly<Record<string, unknown>>;
export declare const permissionRiskTierMatrix: Readonly<Record<string, unknown>>;
export declare const auditEvidencePreviewValidatorContract: Readonly<Record<string, unknown>>;
export declare const deniedActionAuditPreviewCompositionContract: Readonly<Record<string, unknown>>;
export declare const apiRuntimeActivationBlockerPolicy: Readonly<Record<string, unknown>>;
export declare const eventWorkflowActivationBlockerPolicy: Readonly<Record<string, unknown>>;
export declare const fixtureAzureReleaseBlockerPolicy: Readonly<Record<string, unknown>>;
export declare const crossRuntimeForbiddenExportScan: Readonly<Record<string, unknown>>;
export declare const runtimeGovernanceCandidateTranches: readonly RuntimeGovernanceCandidateTranche[];
export declare const runtimeGovernanceReadinessGates: readonly RuntimeGovernanceReadinessGate[];
export declare const runtimeGovernanceForbiddenExports: readonly string[];
export declare const runtimeGovernanceContract: RuntimeGovernanceContract;
export declare function previewRbacAbacEvaluation(input?: RbacAbacEvaluationInput): RbacAbacEvaluationPreview;
export declare function previewDeniedActionTraceConsistency(
  input?: DeniedActionTraceConsistencyInput
): DeniedActionTraceConsistencyPreview;
export declare function previewRbacAuditDenialGovernanceCoverage(input?: {
  moduleId?: string;
}): RbacAuditDenialGovernanceCoveragePreview;
export declare function buildAuditEnvelopePreview(input?: AuditEnvelopePreviewInput): AuditEnvelopePreview;
export declare function buildRuntimeGovernanceReport(): RuntimeGovernanceReport;
export declare function validateRuntimeGovernanceReadiness(): RuntimeGovernanceValidationResult;
export declare function buildRuntimeActivationPrerequisiteReport(): RuntimeActivationPrerequisiteReport;
export declare function validateRuntimeActivationPrerequisites(): RuntimeActivationValidationResult;
export declare function buildReviewReadinessReport(): ReviewReadinessReport;
export declare function validateReviewReadinessPolicies(): ReviewReadinessValidationResult;
export declare function buildStaticQaReleaseReadinessReport(): StaticQaReleaseReadinessReport;
export declare function validateStaticQaReleaseReadiness(): StaticQaReleaseReadinessValidationResult;
export declare function buildPostSpree277ReadinessReport(): PostSpree277ReadinessReport;
export declare function validatePostSpree277Readiness(): PostSpree277ReadinessValidationResult;
export declare function buildPostSpree327ReviewPackagingReport(): PostSpree327ReviewPackagingReport;
export declare function validatePostSpree327ReviewPackaging(): PostSpree327ReviewPackagingValidationResult;
export declare function buildCrossRuntimeDecisionDossierReport(): CrossRuntimeDecisionDossierReport;
export declare function validateCrossRuntimeDecisionDossier(input?: { areaId?: string }): CrossRuntimeDecisionDossierValidationResult;
export declare function validateAuditEvidencePreview(input?: { label?: string }): Readonly<Record<string, unknown>>;
export declare function previewDeniedActionAuditComposition(input?: {
  evidenceLabel?: string;
  reasonCode?: string;
}): Readonly<Record<string, unknown>>;

declare const defaultExport: Readonly<{
  apiRuntimeActivationBlockerPolicy: typeof apiRuntimeActivationBlockerPolicy;
  auditReplayDeadLetterPolicy: typeof auditReplayDeadLetterPolicy;
  auditRetentionRedactionPolicy: typeof auditRetentionRedactionPolicy;
  auditStorageEnvelopePolicy: typeof auditStorageEnvelopePolicy;
  auditTenantIsolationIdempotencyPolicy: typeof auditTenantIsolationIdempotencyPolicy;
  apiRuntimeBoundaryPolicy: typeof apiRuntimeBoundaryPolicy;
  apiClientTransportPolicy: typeof apiClientTransportPolicy;
  auditEvidencePreviewValidatorContract: typeof auditEvidencePreviewValidatorContract;
  auditEnvelopePreviewContract: typeof auditEnvelopePreviewContract;
  auditPersistenceActivationPlan: typeof auditPersistenceActivationPlan;
  azureDeploymentIdentityBoundaryPolicy: typeof azureDeploymentIdentityBoundaryPolicy;
  azureScaffoldSkeletonValidation: typeof azureScaffoldSkeletonValidation;
  backlogTraceabilityCoverageMatrix: typeof backlogTraceabilityCoverageMatrix;
  breakGlassAuditPolicy: typeof breakGlassAuditPolicy;
  buildAuditEnvelopePreview: typeof buildAuditEnvelopePreview;
  buildCrossRuntimeDecisionDossierReport: typeof buildCrossRuntimeDecisionDossierReport;
  buildPostSpree277ReadinessReport: typeof buildPostSpree277ReadinessReport;
  buildPostSpree327ReviewPackagingReport: typeof buildPostSpree327ReviewPackagingReport;
  buildReviewReadinessReport: typeof buildReviewReadinessReport;
  buildRuntimeActivationPrerequisiteReport: typeof buildRuntimeActivationPrerequisiteReport;
  buildStaticQaReleaseReadinessReport: typeof buildStaticQaReleaseReadinessReport;
  buildRuntimeGovernanceReport: typeof buildRuntimeGovernanceReport;
  ciSecurityEvidencePackV2: typeof ciSecurityEvidencePackV2;
  ciSecurityEvidencePolicies: typeof ciSecurityEvidencePolicies;
  ciSecurityReadinessEvidence: typeof ciSecurityReadinessEvidence;
  ciReleaseSecurityReadinessMatrix: typeof ciReleaseSecurityReadinessMatrix;
  commercialReviewCheckpointPackage: typeof commercialReviewCheckpointPackage;
  commercialStaticReadinessEvidencePack: typeof commercialStaticReadinessEvidencePack;
  consentDecisionPolicy: typeof consentDecisionPolicy;
  contractProvenanceManifest: typeof contractProvenanceManifest;
  crossRuntimeActivationDecisionDossier: typeof crossRuntimeActivationDecisionDossier;
  crossRuntimeDecisionDossierPolicies: typeof crossRuntimeDecisionDossierPolicies;
  crossRuntimeDecisionDossierPoliciesByCategory: typeof crossRuntimeDecisionDossierPoliciesByCategory;
  crossRuntimeDecisionDossierPoliciesBySpecGapId: typeof crossRuntimeDecisionDossierPoliciesBySpecGapId;
  crossRuntimeForbiddenExportScan: typeof crossRuntimeForbiddenExportScan;
  databaseObjectCoverageMatrix: typeof databaseObjectCoverageMatrix;
  deniedActionAuditPolicy: typeof deniedActionAuditPolicy;
  deniedActionAuditPreviewCompositionContract: typeof deniedActionAuditPreviewCompositionContract;
  deniedActionTraceConsistencyContract: typeof deniedActionTraceConsistencyContract;
  auditEvidenceLabelCoverageMatrix: typeof auditEvidenceLabelCoverageMatrix;
  breakGlassDeniedActionReviewConsistency: typeof breakGlassDeniedActionReviewConsistency;
  consentDeniedActionTraceConsistency: typeof consentDeniedActionTraceConsistency;
  deniedActionReasonCodeCatalog: typeof deniedActionReasonCodeCatalog;
  deniedActionRoleScreenCoverageMatrix: typeof deniedActionRoleScreenCoverageMatrix;
  eventContractCoverageMatrix: typeof eventContractCoverageMatrix;
  eventWorkflowActivationBlockerPolicy: typeof eventWorkflowActivationBlockerPolicy;
  fixtureAzureReleaseBlockerPolicy: typeof fixtureAzureReleaseBlockerPolicy;
  generatedControlIntegrityEvidenceV2: typeof generatedControlIntegrityEvidenceV2;
  generatedControlIntegrityPolicies: typeof generatedControlIntegrityPolicies;
  generatedContractIntegrityReviewEvidence: typeof generatedContractIntegrityReviewEvidence;
  governancePreviewProofEvidence: typeof governancePreviewProofEvidence;
  governancePreviewProofPolicies: typeof governancePreviewProofPolicies;
  governancePreviewHardeningEvidence: typeof governancePreviewHardeningEvidence;
  forbiddenRuntimeExportAuditHardening: typeof forbiddenRuntimeExportAuditHardening;
  highRiskPermissionClassificationPolicy: typeof highRiskPermissionClassificationPolicy;
  humanReviewHandoffPolicies: typeof humanReviewHandoffPolicies;
  nextStaticShellExpansionReadiness: typeof nextStaticShellExpansionReadiness;
  openApiOperationCoverageMatrix: typeof openApiOperationCoverageMatrix;
  permissionRiskTierMatrix: typeof permissionRiskTierMatrix;
  recommendedFirstExecutableLane: typeof recommendedFirstExecutableLane;
  postSpree327ReviewPackagingPolicies: typeof postSpree327ReviewPackagingPolicies;
  postSpree327ReviewPackagingPoliciesByCategory: typeof postSpree327ReviewPackagingPoliciesByCategory;
  postSpree327ReviewPackagingPoliciesBySpecGapId: typeof postSpree327ReviewPackagingPoliciesBySpecGapId;
  postSpree277ReadinessPolicies: typeof postSpree277ReadinessPolicies;
  postSpree277ReadinessPoliciesByCategory: typeof postSpree277ReadinessPoliciesByCategory;
  postSpree277ReadinessPoliciesBySpecGapId: typeof postSpree277ReadinessPoliciesBySpecGapId;
  previewRbacAbacEvaluation: typeof previewRbacAbacEvaluation;
  previewDeniedActionTraceConsistency: typeof previewDeniedActionTraceConsistency;
  previewDeniedActionAuditComposition: typeof previewDeniedActionAuditComposition;
  previewRbacAuditDenialGovernanceCoverage: typeof previewRbacAuditDenialGovernanceCoverage;
  permissionDeniedShellStatePolicy: typeof permissionDeniedShellStatePolicy;
  referenceClinicFixtureFieldAllowlist: typeof referenceClinicFixtureFieldAllowlist;
  reviewPackagingEvidencePacks: typeof reviewPackagingEvidencePacks;
  reviewPackagingGuardrails: typeof reviewPackagingGuardrails;
  reviewPackagingGuardrailPolicies: typeof reviewPackagingGuardrailPolicies;
  reviewPackagingHumanHandoff: typeof reviewPackagingHumanHandoff;
  reviewPackagingSetupPolicies: typeof reviewPackagingSetupPolicies;
  reviewBatchFileManifest: typeof reviewBatchFileManifest;
  reviewStabilizationEvidence: typeof reviewStabilizationEvidence;
  reviewStabilizationPolicies: typeof reviewStabilizationPolicies;
  reviewReadinessPolicies: typeof reviewReadinessPolicies;
  reviewReadinessPoliciesByCategory: typeof reviewReadinessPoliciesByCategory;
  reviewReadinessPoliciesBySpecGapId: typeof reviewReadinessPoliciesBySpecGapId;
  rbacAbacEvaluationContract: typeof rbacAbacEvaluationContract;
  rbacAuditDenialGovernanceCheckpoint: typeof rbacAuditDenialGovernanceCheckpoint;
  rbacAuditDenialGovernancePolicies: typeof rbacAuditDenialGovernancePolicies;
  rbacAuditHealthcareSafetyTestPolicy: typeof rbacAuditHealthcareSafetyTestPolicy;
  rbacContractCoverageMatrix: typeof rbacContractCoverageMatrix;
  rbacTestReferenceDeniedActionCrosslinks: typeof rbacTestReferenceDeniedActionCrosslinks;
  runtimeActivationDecisionPacketIndex: typeof runtimeActivationDecisionPacketIndex;
  runtimeActivationAreaReadinessMatrix: typeof runtimeActivationAreaReadinessMatrix;
  runtimeActivationBlockerRegister: typeof runtimeActivationBlockerRegister;
  runtimeActivationDependencyGraph: typeof runtimeActivationDependencyGraph;
  runtimeActivationPrerequisitePolicies: typeof runtimeActivationPrerequisitePolicies;
  runtimeActivationPrerequisitePoliciesByCategory: typeof runtimeActivationPrerequisitePoliciesByCategory;
  runtimeActivationPrerequisitePoliciesBySpecGapId: typeof runtimeActivationPrerequisitePoliciesBySpecGapId;
  runtimeActivationDecisionPacketsV2: typeof runtimeActivationDecisionPacketsV2;
  runtimeActivationPrerequisiteScorecard: typeof runtimeActivationPrerequisiteScorecard;
  runtimeDecisionInputChecklistIndex: typeof runtimeDecisionInputChecklistIndex;
  runtimeGovernanceCandidateTranches: typeof runtimeGovernanceCandidateTranches;
  runtimeGovernanceContract: typeof runtimeGovernanceContract;
  runtimeGovernanceDecision: typeof runtimeGovernanceDecision;
  runtimeGovernanceForbiddenExports: typeof runtimeGovernanceForbiddenExports;
  runtimeGovernanceReadinessGates: typeof runtimeGovernanceReadinessGates;
  runtimeGovernanceSafety: typeof runtimeGovernanceSafety;
  staticShellQaDepthEvidence: typeof staticShellQaDepthEvidence;
  staticShellQaDepthPolicies: typeof staticShellQaDepthPolicies;
  subsystemReviewPackPolicies: typeof subsystemReviewPackPolicies;
  staticQaReleaseReadinessPolicies: typeof staticQaReleaseReadinessPolicies;
  staticQaReleaseReadinessPoliciesByCategory: typeof staticQaReleaseReadinessPoliciesByCategory;
  staticQaReleaseReadinessPoliciesBySpecGapId: typeof staticQaReleaseReadinessPoliciesBySpecGapId;
  staticShellQaEvidence: typeof staticShellQaEvidence;
  staticShellReviewEvidenceIndex: typeof staticShellReviewEvidenceIndex;
  syntheticFixturePrivacyHygieneGate: typeof syntheticFixturePrivacyHygieneGate;
  testReferenceCoverageMatrix: typeof testReferenceCoverageMatrix;
  validateAuditEvidencePreview: typeof validateAuditEvidencePreview;
  validateCrossRuntimeDecisionDossier: typeof validateCrossRuntimeDecisionDossier;
  validateReviewReadinessPolicies: typeof validateReviewReadinessPolicies;
  validateRuntimeActivationPrerequisites: typeof validateRuntimeActivationPrerequisites;
  validatePostSpree277Readiness: typeof validatePostSpree277Readiness;
  validatePostSpree327ReviewPackaging: typeof validatePostSpree327ReviewPackaging;
  validateStaticQaReleaseReadiness: typeof validateStaticQaReleaseReadiness;
  validateRuntimeGovernanceReadiness: typeof validateRuntimeGovernanceReadiness;
  worktreeCleanupReviewEvidence: typeof worktreeCleanupReviewEvidence;
}>;

export default defaultExport;
