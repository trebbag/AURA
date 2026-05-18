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
  auditEnvelopePreviewContract: AuditEnvelopePreviewContract;
  auditPersistenceActivationPlan: AuditPersistenceActivationPlan;
  apiRuntimeBoundaryPolicy: ApiRuntimeBoundaryPolicy;
  apiClientTransportPolicy: Readonly<Record<string, unknown>>;
  referenceClinicFixtureFieldAllowlist: Readonly<Record<string, unknown>>;
  syntheticFixturePrivacyHygieneGate: Readonly<Record<string, unknown>>;
  azureDeploymentIdentityBoundaryPolicy: Readonly<Record<string, unknown>>;
  azureScaffoldSkeletonValidation: Readonly<Record<string, unknown>>;
  nextStaticShellExpansionReadiness: Readonly<Record<string, unknown>>;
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
  auditEnvelopePreviewContract: AuditEnvelopePreviewContract;
  auditPersistenceActivationPlan: AuditPersistenceActivationPlan;
  apiRuntimeBoundaryPolicy: ApiRuntimeBoundaryPolicy;
  apiClientTransportPolicy: Readonly<Record<string, unknown>>;
  referenceClinicFixtureFieldAllowlist: Readonly<Record<string, unknown>>;
  syntheticFixturePrivacyHygieneGate: Readonly<Record<string, unknown>>;
  azureDeploymentIdentityBoundaryPolicy: Readonly<Record<string, unknown>>;
  azureScaffoldSkeletonValidation: Readonly<Record<string, unknown>>;
  nextStaticShellExpansionReadiness: Readonly<Record<string, unknown>>;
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
export declare const auditEnvelopePreviewContract: AuditEnvelopePreviewContract;
export declare const auditPersistenceActivationPlan: AuditPersistenceActivationPlan;
export declare const apiRuntimeBoundaryPolicy: ApiRuntimeBoundaryPolicy;
export declare const apiClientTransportPolicy: Readonly<Record<string, unknown>>;
export declare const referenceClinicFixtureFieldAllowlist: Readonly<Record<string, unknown>>;
export declare const syntheticFixturePrivacyHygieneGate: Readonly<Record<string, unknown>>;
export declare const azureDeploymentIdentityBoundaryPolicy: Readonly<Record<string, unknown>>;
export declare const azureScaffoldSkeletonValidation: Readonly<Record<string, unknown>>;
export declare const nextStaticShellExpansionReadiness: Readonly<Record<string, unknown>>;
export declare const runtimeGovernanceCandidateTranches: readonly RuntimeGovernanceCandidateTranche[];
export declare const runtimeGovernanceReadinessGates: readonly RuntimeGovernanceReadinessGate[];
export declare const runtimeGovernanceForbiddenExports: readonly string[];
export declare const runtimeGovernanceContract: RuntimeGovernanceContract;
export declare function previewRbacAbacEvaluation(input?: RbacAbacEvaluationInput): RbacAbacEvaluationPreview;
export declare function buildAuditEnvelopePreview(input?: AuditEnvelopePreviewInput): AuditEnvelopePreview;
export declare function buildRuntimeGovernanceReport(): RuntimeGovernanceReport;
export declare function validateRuntimeGovernanceReadiness(): RuntimeGovernanceValidationResult;

declare const defaultExport: Readonly<{
  auditReplayDeadLetterPolicy: typeof auditReplayDeadLetterPolicy;
  auditRetentionRedactionPolicy: typeof auditRetentionRedactionPolicy;
  auditStorageEnvelopePolicy: typeof auditStorageEnvelopePolicy;
  auditTenantIsolationIdempotencyPolicy: typeof auditTenantIsolationIdempotencyPolicy;
  apiRuntimeBoundaryPolicy: typeof apiRuntimeBoundaryPolicy;
  apiClientTransportPolicy: typeof apiClientTransportPolicy;
  auditEnvelopePreviewContract: typeof auditEnvelopePreviewContract;
  auditPersistenceActivationPlan: typeof auditPersistenceActivationPlan;
  azureDeploymentIdentityBoundaryPolicy: typeof azureDeploymentIdentityBoundaryPolicy;
  azureScaffoldSkeletonValidation: typeof azureScaffoldSkeletonValidation;
  breakGlassAuditPolicy: typeof breakGlassAuditPolicy;
  buildAuditEnvelopePreview: typeof buildAuditEnvelopePreview;
  buildRuntimeGovernanceReport: typeof buildRuntimeGovernanceReport;
  consentDecisionPolicy: typeof consentDecisionPolicy;
  deniedActionAuditPolicy: typeof deniedActionAuditPolicy;
  nextStaticShellExpansionReadiness: typeof nextStaticShellExpansionReadiness;
  previewRbacAbacEvaluation: typeof previewRbacAbacEvaluation;
  referenceClinicFixtureFieldAllowlist: typeof referenceClinicFixtureFieldAllowlist;
  rbacAbacEvaluationContract: typeof rbacAbacEvaluationContract;
  rbacAuditHealthcareSafetyTestPolicy: typeof rbacAuditHealthcareSafetyTestPolicy;
  runtimeGovernanceCandidateTranches: typeof runtimeGovernanceCandidateTranches;
  runtimeGovernanceContract: typeof runtimeGovernanceContract;
  runtimeGovernanceDecision: typeof runtimeGovernanceDecision;
  runtimeGovernanceForbiddenExports: typeof runtimeGovernanceForbiddenExports;
  runtimeGovernanceReadinessGates: typeof runtimeGovernanceReadinessGates;
  runtimeGovernanceSafety: typeof runtimeGovernanceSafety;
  syntheticFixturePrivacyHygieneGate: typeof syntheticFixturePrivacyHygieneGate;
  validateRuntimeGovernanceReadiness: typeof validateRuntimeGovernanceReadiness;
}>;

export default defaultExport;
