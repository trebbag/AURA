import { contracts } from '../../contracts/src/index.mjs';
import { apiClientTransportPolicy } from '../../api-client/src/index.mjs';
import {
  referenceClinicFixtureFieldAllowlist,
  syntheticFixturePrivacyHygieneGate
} from '../../test-fixtures/src/index.mjs';
import {
  azureDeploymentIdentityBoundaryPolicy,
  azureScaffoldSkeletonValidation
} from '../../azure-scaffold/src/index.mjs';
import {
  eventContractSafety,
  eventRuntimeCurrentPhase,
  eventRuntimePlanningContract
} from '../../events/src/index.mjs';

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

export const runtimeGovernanceSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  containsPhi: false,
  containsSecrets: false,
  implementsEventRuntime: false,
  implementsRbacAbacEnforcement: false,
  implementsDeniedActionAudit: false,
  persistsAuditRecords: false,
  persistsEventEnvelopes: false,
  createsDeadLetters: false,
  replaysEvents: false,
  implementsWorkflowRouting: false,
  implementsApiHandlers: false,
  implementsApiClients: false,
  expandsSyntheticPatientFixtures: false,
  scaffoldsAzureResources: false,
  performsDatabaseAccess: false,
  callsExternalSystems: false,
  performsWriteback: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false
});

export const runtimeGovernanceDecision = deepFreeze({
  specGapId: 'SPEC_GAP-0042',
  status: 'resolved',
  selectedOption: 'option-1',
  selectedTranche: 'METADATA_TEST_FIRST_RUNTIME_GOVERNANCE',
  decisionDate: '2026-05-17',
  decisionSource: 'User instruction: Continue with your recommendation',
  sourceArtifacts: [
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/generated/build-order.md',
    'docs/generated/SPEC_GAPS.md',
    'docs/spec-gaps/SPEC_GAP-0039-api-runtime-behavior-boundary.md',
    'docs/spec-gaps/SPEC_GAP-0040-event-payload-validation-failure-policy.md',
    'docs/spec-gaps/SPEC_GAP-0041-event-runtime-side-effect-policy.md',
    'docs/spec-gaps/SPEC_GAP-0042-next-build-tranche-metadata-test-first.md'
  ],
  productBehaviorImplemented: false
});

export const deniedActionAuditPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-0043',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_policy',
  sourceArtifacts: [
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
    'docs/spec-gaps/SPEC_GAP-0043-denied-action-audit-policy.md'
  ],
  governingModule: 'M01',
  sourceRule:
    'deny-by-default; high-risk clinical/billing/infection/AI/writeback actions require explicit permission and audit reason',
  denyByDefault: true,
  uiVisibilityIsAuthorization: false,
  explicitPermissionRequiredForHighRiskActions: true,
  auditReasonRequiredForHighRiskActions: true,
  metadataOnly: true,
  futureAuditEvidenceCategories: [
    'module ID',
    'permission name',
    'role name',
    'policy source artifact',
    'reason-code label',
    'policy gate ID',
    'action category',
    'high-risk category label'
  ],
  allowedPhiSafeEvidence: [
    'field paths',
    'module IDs',
    'permission names',
    'role names',
    'source artifact references',
    'reason-code labels',
    'policy gate IDs'
  ],
  forbiddenEvidenceValues: [
    'raw patient identifiers',
    'clinical text',
    'billing text',
    'financial text',
    'AI output',
    'RTLS coordinates',
    'authorization numbers',
    'secrets',
    'payload snippets'
  ],
  activationPrerequisites: [
    'future RBAC/ABAC enforcement SPEC_GAP decision',
    'future audit storage and envelope policy',
    'future audit retention and redaction policy',
    'future break-glass audit policy',
    'future consent decision policy',
    'future healthcare safety tests'
  ],
  authorizationEvaluatorImplemented: false,
  deniedActionRuntimeImplemented: false,
  deniedActionAuditPersistenceImplemented: false,
  createsAuditRecords: false,
  writesAuditStorage: false,
  callsExternalSystems: false,
  productBehaviorImplemented: false
});

export const auditStorageEnvelopePolicy = deepFreeze({
  specGapId: 'SPEC_GAP-0044',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_policy',
  sourceArtifacts: [
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/spec-gaps/SPEC_GAP-0043-denied-action-audit-policy.md',
    'docs/spec-gaps/SPEC_GAP-0044-audit-storage-envelope-policy.md'
  ],
  governingModules: ['M01', 'M04', 'M24', 'M26'],
  ownershipMetadata: [
    {
      moduleId: 'M01',
      futureResponsibility: 'Identity, RBAC, consent, privacy, and break-glass audit policy metadata.'
    },
    {
      moduleId: 'M04',
      futureResponsibility: 'Workflow, task, queue, SLA, and escalation audit projection metadata.'
    },
    {
      moduleId: 'M24',
      futureResponsibility: 'AI safety, model governance, and regulated evidence audit policy metadata.'
    },
    {
      moduleId: 'M26',
      futureResponsibility: 'Future audit/event-envelope storage, retention, and redaction metadata.'
    }
  ],
  metadataOnly: true,
  auditPersistenceImplemented: false,
  createsAuditRecords: false,
  writesAuditStorage: false,
  projectsAuditEvents: false,
  createsEventEnvelopes: false,
  createsDeadLetters: false,
  performsDatabaseAccess: false,
  allowedEnvelopeFieldNames: [
    'audit_event_type',
    'module_id',
    'source_artifact',
    'policy_gate_id',
    'actor_role',
    'permission_name',
    'action_category',
    'decision_code',
    'reason_code',
    'correlation_id',
    'occurred_at',
    'tenant_scope_label',
    'safety_classification'
  ],
  allowedPhiSafeEvidence: [
    'module IDs',
    'source artifact references',
    'policy gate IDs',
    'role labels',
    'permission names',
    'action category labels',
    'decision code labels',
    'reason code labels',
    'correlation labels',
    'tenant scope labels',
    'safety classification labels'
  ],
  forbiddenEnvelopeValues: [
    'raw patient identifiers',
    'clinical text',
    'billing text',
    'financial text',
    'AI output',
    'RTLS coordinates',
    'authorization numbers',
    'secrets',
    'access tokens',
    'payload snippets',
    'external IDs',
    'free-text notes'
  ],
  activationPrerequisites: [
    'future audit persistence SPEC_GAP decision',
    'future tenant isolation policy',
    'future audit retention and redaction policy',
    'future audit idempotency policy',
    'future replay and dead-letter policy',
    'future break-glass audit policy',
    'future consent decision policy',
    'future healthcare safety tests'
  ],
  productBehaviorImplemented: false
});

export const auditRetentionRedactionPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-0045',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_policy',
  sourceArtifacts: [
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/spec-gaps/SPEC_GAP-0044-audit-storage-envelope-policy.md',
    'docs/spec-gaps/SPEC_GAP-0045-audit-retention-redaction-policy.md'
  ],
  governingModules: ['M01', 'M24', 'M26'],
  metadataOnly: true,
  allowedPhiSafeEvidenceLabels: [
    'retention class label',
    'redaction policy label',
    'source artifact reference',
    'policy gate ID',
    'module ID',
    'safety classification label',
    'audit envelope field name'
  ],
  forbiddenSensitiveValues: [
    'raw PHI',
    'raw patient identifiers',
    'clinical text',
    'billing text',
    'financial text',
    'AI output',
    'free-text payloads',
    'external IDs',
    'secrets',
    'tokens',
    'payload snippets',
    'RTLS coordinates',
    'authorization numbers'
  ],
  activationPrerequisites: [
    'future audit persistence SPEC_GAP decision',
    'future retention schedule implementation decision',
    'future redaction implementation decision',
    'future tenant isolation policy',
    'future idempotency policy',
    'future healthcare safety tests'
  ],
  retentionRuntimeImplemented: false,
  redactsLiveData: false,
  persistsAuditRecords: false,
  createsAuditRecords: false,
  performsDatabaseAccess: false,
  callsExternalSystems: false,
  implementsWorkflowRouting: false,
  performsWriteback: false,
  productBehaviorImplemented: false
});

export const auditTenantIsolationIdempotencyPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-0046',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_policy',
  sourceArtifacts: [
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/spec-gaps/SPEC_GAP-0044-audit-storage-envelope-policy.md',
    'docs/spec-gaps/SPEC_GAP-0046-audit-tenant-isolation-idempotency-policy.md'
  ],
  governingModules: ['M01', 'M26'],
  metadataOnly: true,
  allowedPhiSafeEvidenceLabels: [
    'tenant scope label',
    'correlation label',
    'replay-safe label',
    'idempotency key label',
    'duplicate-prevention label',
    'source artifact reference',
    'policy gate ID',
    'module ID'
  ],
  forbiddenSensitiveValues: [
    'tenant secrets',
    'raw tenant identifiers',
    'raw patient identifiers',
    'clinical text',
    'billing text',
    'financial text',
    'AI output',
    'external IDs',
    'tokens',
    'payload snippets',
    'authorization numbers'
  ],
  activationPrerequisites: [
    'future audit persistence SPEC_GAP decision',
    'future tenant partition/storage decision',
    'future idempotency storage decision',
    'future duplicate-prevention algorithm decision',
    'future replay/dead-letter policy',
    'future healthcare safety tests'
  ],
  createsTenantPartitions: false,
  createsIdempotencyStores: false,
  deduplicatesRuntimeRequests: false,
  writesAuditStorage: false,
  createsAuditRecords: false,
  performsDatabaseAccess: false,
  callsExternalSystems: false,
  implementsWorkflowRouting: false,
  performsWriteback: false,
  productBehaviorImplemented: false
});

export const auditReplayDeadLetterPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-0047',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_policy',
  sourceArtifacts: [
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/spec-gaps/SPEC_GAP-0041-event-runtime-side-effect-policy.md',
    'docs/spec-gaps/SPEC_GAP-0044-audit-storage-envelope-policy.md',
    'docs/spec-gaps/SPEC_GAP-0047-audit-replay-dead-letter-policy.md'
  ],
  governingModules: ['M04', 'M25', 'M26', 'M34'],
  metadataOnly: true,
  allowedPhiSafeEvidenceLabels: [
    'replay intent label',
    'replay source label',
    'dead-letter reason label',
    'validation failure category',
    'operator review requirement label',
    'source artifact reference',
    'policy gate ID',
    'module ID'
  ],
  forbiddenSensitiveValues: [
    'raw payloads',
    'payload snippets',
    'raw patient identifiers',
    'clinical text',
    'billing text',
    'financial text',
    'AI output',
    'RTLS coordinates',
    'external IDs',
    'tokens',
    'secrets'
  ],
  activationPrerequisites: [
    'future event runtime SPEC_GAP decision',
    'future audit persistence SPEC_GAP decision',
    'future event-envelope storage decision',
    'future operator review workflow decision',
    'future replay execution safety tests',
    'future healthcare safety tests'
  ],
  createsDeadLetterRecords: false,
  createsReplayJobs: false,
  replaysEvents: false,
  createsEventEnvelopes: false,
  projectsAuditEvents: false,
  runsMigrationAdapters: false,
  handlesEvents: false,
  performsDatabaseAccess: false,
  callsExternalSystems: false,
  implementsWorkflowRouting: false,
  performsWriteback: false,
  productBehaviorImplemented: false
});

export const breakGlassAuditPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-0048',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_policy',
  sourceArtifacts: [
    'AGENTS.md',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
    'docs/spec-gaps/SPEC_GAP-0043-denied-action-audit-policy.md',
    'docs/spec-gaps/SPEC_GAP-0048-break-glass-audit-policy.md'
  ],
  governingModule: 'M01',
  metadataOnly: true,
  allowedPhiSafeEvidenceLabels: [
    'role label',
    'policy gate ID',
    'reason-code label',
    'module ID',
    'safety classification label',
    'review requirement label',
    'closure requirement label',
    'source artifact reference'
  ],
  forbiddenSensitiveValues: [
    'raw patient identifiers',
    'clinical text',
    'billing text',
    'financial text',
    'AI output',
    'external IDs',
    'secrets',
    'tokens',
    'payload snippets',
    'free-text reason details'
  ],
  activationPrerequisites: [
    'future RBAC/ABAC enforcement SPEC_GAP decision',
    'future break-glass workflow decision',
    'future audit persistence SPEC_GAP decision',
    'future consent decision policy',
    'future healthcare safety tests'
  ],
  opensBreakGlassSessions: false,
  closesBreakGlassSessions: false,
  evaluatesAccess: false,
  authorizesActions: false,
  persistsAuditRecords: false,
  callsIdentitySystems: false,
  performsDatabaseAccess: false,
  implementsWorkflowRouting: false,
  performsWriteback: false,
  productBehaviorImplemented: false
});

export const consentDecisionPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-0049',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_policy',
  sourceArtifacts: [
    'AGENTS.md',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
    'docs/spec-gaps/SPEC_GAP-0043-denied-action-audit-policy.md',
    'docs/spec-gaps/SPEC_GAP-0049-consent-decision-policy.md'
  ],
  governingModule: 'M01',
  metadataOnly: true,
  allowedPhiSafeEvidenceLabels: [
    'consent source label',
    'consent state label',
    'module ID',
    'policy gate ID',
    'review requirement label',
    'source artifact reference',
    'privacy workflow label'
  ],
  forbiddenSensitiveValues: [
    'raw patient identifiers',
    'caregiver identifiers',
    'clinical text',
    'billing text',
    'financial text',
    'AI output',
    'external IDs',
    'secrets',
    'tokens',
    'payload snippets',
    'free-text consent notes'
  ],
  activationPrerequisites: [
    'future RBAC/ABAC enforcement SPEC_GAP decision',
    'future consent evaluation implementation decision',
    'future caregiver-access workflow decision',
    'future audit persistence SPEC_GAP decision',
    'future healthcare safety tests'
  ],
  evaluatesConsent: false,
  grantsCaregiverAccess: false,
  blocksCare: false,
  persistsConsentRecords: false,
  callsApis: false,
  enforcesAuthorization: false,
  performsDatabaseAccess: false,
  implementsWorkflowRouting: false,
  performsWriteback: false,
  productBehaviorImplemented: false
});

export const rbacAuditHealthcareSafetyTestPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-0050',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_policy',
  sourceArtifacts: [
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/spec-gaps/SPEC_GAP-0043-denied-action-audit-policy.md',
    'docs/spec-gaps/SPEC_GAP-0044-audit-storage-envelope-policy.md',
    'docs/spec-gaps/SPEC_GAP-0045-audit-retention-redaction-policy.md',
    'docs/spec-gaps/SPEC_GAP-0046-audit-tenant-isolation-idempotency-policy.md',
    'docs/spec-gaps/SPEC_GAP-0047-audit-replay-dead-letter-policy.md',
    'docs/spec-gaps/SPEC_GAP-0048-break-glass-audit-policy.md',
    'docs/spec-gaps/SPEC_GAP-0049-consent-decision-policy.md',
    'docs/spec-gaps/SPEC_GAP-0050-rbac-audit-healthcare-safety-test-policy.md'
  ],
  governingModules: ['M01', 'M04', 'M14', 'M15', 'M21', 'M23', 'M24', 'M26'],
  metadataOnly: true,
  requiredAcceptanceCategories: [
    'clinical safety',
    'billing safety',
    'infection-control safety',
    'AI safety',
    'privacy',
    'writeback',
    'break-glass',
    'consent',
    'denied-action',
    'audit-retention'
  ],
  allowedPhiSafeEvidenceLabels: [
    'acceptance category label',
    'module ID',
    'policy gate ID',
    'source artifact reference',
    'test reference ID',
    'safety classification label',
    'forbidden behavior label'
  ],
  forbiddenSensitiveValues: [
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
    'payload snippets'
  ],
  activationPrerequisites: [
    'future RBAC/ABAC enforcement SPEC_GAP decision',
    'future audit persistence SPEC_GAP decision',
    'future executable healthcare safety test harness decision',
    'future runtime-specific acceptance criteria',
    'future human review checkpoint'
  ],
  executesHealthcareSafetyTests: false,
  implementsRuntimeBehavior: false,
  implementsRbacAbacEnforcement: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  callsExternalSystems: false,
  implementsWorkflowRouting: false,
  performsWriteback: false,
  productBehaviorImplemented: false
});

export const rbacAbacEvaluationContract = deepFreeze({
  specGapId: 'SPEC_GAP-0051',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'side_effect_free_contract_helper',
  sourceArtifacts: [
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
    'docs/spec-gaps/SPEC_GAP-0043-denied-action-audit-policy.md',
    'docs/spec-gaps/SPEC_GAP-0048-break-glass-audit-policy.md',
    'docs/spec-gaps/SPEC_GAP-0049-consent-decision-policy.md',
    'docs/spec-gaps/SPEC_GAP-0050-rbac-audit-healthcare-safety-test-policy.md',
    'docs/spec-gaps/SPEC_GAP-0051-rbac-abac-side-effect-free-evaluation-contract.md'
  ],
  governingModule: 'M01',
  helperName: 'previewRbacAbacEvaluation',
  staticPermissionSource: 'contracts.rbacPermissions',
  sideEffectFree: true,
  nonAuthoritative: true,
  metadataOnlyOutput: true,
  allowedDecisionPreviews: [
    'allowed',
    'denied',
    'missing_permission',
    'missing_context',
    'break_glass_required',
    'consent_required',
    'future_policy_required'
  ],
  allowedPhiSafeEvidenceLabels: [
    'role label',
    'module ID',
    'permission label',
    'decision preview',
    'reason code',
    'required context label',
    'missing context label',
    'policy gate ID',
    'source artifact reference'
  ],
  allowedContextLabels: [
    'tenant_scope_label',
    'policy_gate_id',
    'safety_classification_label',
    'break_glass_reason_code_label',
    'break_glass_review_requirement_label',
    'consent_state_label',
    'consent_review_requirement_label'
  ],
  forbiddenSensitiveValues: [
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
    'free-text values'
  ],
  activationPrerequisites: [
    'future RBAC/ABAC enforcement SPEC_GAP decision',
    'future audit persistence SPEC_GAP decision',
    'future break-glass execution decision',
    'future consent evaluation decision',
    'future healthcare safety tests',
    'future human review checkpoint'
  ],
  enforcesRbacAbac: false,
  authorizesActions: false,
  deniesRealActions: false,
  opensBreakGlassSessions: false,
  closesBreakGlassSessions: false,
  evaluatesRealConsent: false,
  grantsCaregiverAccess: false,
  persistsAuditRecords: false,
  createsDeniedActionAuditRecords: false,
  performsDatabaseAccess: false,
  callsIdentitySystems: false,
  callsApis: false,
  implementsWorkflowRouting: false,
  emitsEvents: false,
  consumesEvents: false,
  replaysEvents: false,
  createsDeadLetters: false,
  performsWriteback: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productBehaviorImplemented: false
});

const rbacPermissionRows = contracts.rbacPermissions ?? [];
const knownRbacRoles = new Set(rbacPermissionRows.map((grant) => grant.role));
const knownModuleIds = new Set(contracts.modules.map((module) => module.moduleId));
const knownPermissionLabels = new Set(rbacPermissionRows.flatMap((grant) => grant.grantedPermissions));
const allowedRbacContextLabels = new Set(rbacAbacEvaluationContract.allowedContextLabels);
const highRiskPermissionLabels = new Set(['approve_high_risk', 'writeback']);

function unique(values) {
  return [...new Set(values)];
}

function hasKnownContext(contextLabels, label) {
  return contextLabels.includes(label);
}

export function previewRbacAbacEvaluation(input = {}) {
  const role = typeof input.role === 'string' ? input.role : undefined;
  const moduleId = typeof input.moduleId === 'string' ? input.moduleId : undefined;
  const permission = typeof input.permission === 'string' ? input.permission : undefined;
  const contextLabels = Array.isArray(input.contextLabels)
    ? unique(input.contextLabels.filter((label) => typeof label === 'string' && allowedRbacContextLabels.has(label)))
    : [];
  const highRiskAction = input.highRiskAction === true || highRiskPermissionLabels.has(permission);
  const breakGlassRequired = input.breakGlassRequired === true;
  const consentRequired = input.consentRequired === true;
  const roleKnown = role ? knownRbacRoles.has(role) : false;
  const moduleKnown = moduleId ? knownModuleIds.has(moduleId) : false;
  const permissionKnown = permission ? knownPermissionLabels.has(permission) : false;
  const requiredContextLabels = ['tenant_scope_label'];

  if (highRiskAction) {
    requiredContextLabels.push('policy_gate_id', 'safety_classification_label');
  }

  if (breakGlassRequired) {
    requiredContextLabels.push('break_glass_reason_code_label', 'break_glass_review_requirement_label');
  }

  if (consentRequired) {
    requiredContextLabels.push('consent_state_label', 'consent_review_requirement_label');
  }

  const missingContextLabels = unique(requiredContextLabels).filter((label) => !hasKnownContext(contextLabels, label));
  const grant = rbacPermissionRows.find((row) => row.role === role && row.moduleId === moduleId);
  const permissionGranted = grant?.grantedPermissions.includes(permission) === true;
  const reasonCodes = [];
  let decisionPreview = 'future_policy_required';

  if (!role) reasonCodes.push('ROLE_LABEL_MISSING');
  if (!moduleId) reasonCodes.push('MODULE_ID_MISSING');
  if (!permission) reasonCodes.push('PERMISSION_LABEL_MISSING');

  if (role && !roleKnown) reasonCodes.push('ROLE_UNKNOWN');
  if (moduleId && !moduleKnown) reasonCodes.push('MODULE_UNKNOWN');
  if (permission && !permissionKnown) reasonCodes.push('PERMISSION_UNKNOWN');

  if (reasonCodes.some((code) => code.endsWith('_MISSING'))) {
    decisionPreview = 'missing_context';
  } else if (!roleKnown || !moduleKnown) {
    decisionPreview = 'future_policy_required';
  } else if (!permissionKnown) {
    decisionPreview = 'missing_permission';
  } else if (breakGlassRequired) {
    decisionPreview = 'break_glass_required';
    reasonCodes.push('BREAK_GLASS_REQUIRED');
  } else if (consentRequired) {
    decisionPreview = 'consent_required';
    reasonCodes.push('CONSENT_REQUIRED');
  } else if (missingContextLabels.length > 0) {
    decisionPreview = 'missing_context';
    reasonCodes.push('REQUIRED_CONTEXT_LABELS_MISSING');
  } else if (permissionGranted) {
    decisionPreview = 'allowed';
    reasonCodes.push('STATIC_PERMISSION_PRESENT');
  } else {
    decisionPreview = 'denied';
    reasonCodes.push('STATIC_PERMISSION_NOT_GRANTED');
  }

  return deepFreeze({
    specGapId: rbacAbacEvaluationContract.specGapId,
    helperName: rbacAbacEvaluationContract.helperName,
    decisionPreview,
    nonAuthoritative: true,
    sideEffectFree: true,
    metadataOnlyOutput: true,
    evidence: {
      roleLabel: roleKnown ? role : role ? 'unknown_role' : 'missing_role_label',
      moduleId: moduleKnown ? moduleId : moduleId ? 'unknown_module' : 'missing_module_id',
      permissionLabel: permissionKnown ? permission : permission ? 'unknown_permission' : 'missing_permission_label',
      requiredContextLabels: unique(requiredContextLabels),
      missingContextLabels,
      acceptedContextLabels: contextLabels
    },
    reasonCodes: unique(reasonCodes),
    sourceArtifacts: rbacAbacEvaluationContract.sourceArtifacts,
    safety: {
      enforcesRbacAbac: false,
      authorizesActions: false,
      deniesRealActions: false,
      opensBreakGlassSessions: false,
      closesBreakGlassSessions: false,
      evaluatesRealConsent: false,
      grantsCaregiverAccess: false,
      persistsAuditRecords: false,
      createsDeniedActionAuditRecords: false,
      performsDatabaseAccess: false,
      callsIdentitySystems: false,
      callsApis: false,
      implementsWorkflowRouting: false,
      emitsEvents: false,
      consumesEvents: false,
      replaysEvents: false,
      createsDeadLetters: false,
      performsWriteback: false,
      sendsPatientCommunications: false,
      performsClinicalDecisioning: false,
      performsBillingCodingOrClaimActions: false,
      performsInfectionControlDecisioning: false,
      performsAiBehavior: false,
      productBehaviorImplemented: false
    }
  });
}

export const auditEnvelopePreviewContract = deepFreeze({
  specGapId: 'SPEC_GAP-0052',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'side_effect_free_contract_helper',
  sourceArtifacts: [
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/spec-gaps/SPEC_GAP-0044-audit-storage-envelope-policy.md',
    'docs/spec-gaps/SPEC_GAP-0045-audit-retention-redaction-policy.md',
    'docs/spec-gaps/SPEC_GAP-0046-audit-tenant-isolation-idempotency-policy.md',
    'docs/spec-gaps/SPEC_GAP-0047-audit-replay-dead-letter-policy.md',
    'docs/spec-gaps/SPEC_GAP-0051-rbac-abac-side-effect-free-evaluation-contract.md',
    'docs/spec-gaps/SPEC_GAP-0052-audit-envelope-side-effect-free-preview-contract.md'
  ],
  governingModules: ['M01', 'M04', 'M24', 'M26'],
  helperName: 'buildAuditEnvelopePreview',
  sideEffectFree: true,
  nonPersistent: true,
  metadataOnlyOutput: true,
  allowedAuditEventTypeLabels: [
    'authorization.preview',
    'denied_action.preview',
    'break_glass.preview',
    'consent.preview',
    'event_validation.preview',
    'api_request.preview',
    'workflow.preview',
    'writeback.preview'
  ],
  allowedActionCategoryLabels: [
    'read',
    'create_task',
    'approve_high_risk',
    'writeback',
    'export',
    'configure',
    'validation',
    'preview_only'
  ],
  allowedDecisionCodeLabels: [
    'allowed',
    'denied',
    'missing_permission',
    'missing_context',
    'break_glass_required',
    'consent_required',
    'future_policy_required',
    'validation_failed'
  ],
  allowedPhiSafeEvidenceLabels: [
    'audit event type label',
    'module ID',
    'source artifact reference',
    'policy gate ID',
    'role label',
    'permission label',
    'action category label',
    'decision code label',
    'reason code label',
    'correlation label',
    'tenant scope label',
    'safety classification label'
  ],
  forbiddenSensitiveValues: [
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
    'free-text values'
  ],
  activationPrerequisites: [
    'future audit persistence SPEC_GAP decision',
    'future audit storage implementation decision',
    'future retention and redaction implementation decision',
    'future tenant isolation implementation decision',
    'future idempotency implementation decision',
    'future healthcare safety tests'
  ],
  createsAuditRecords: false,
  persistsAuditRecords: false,
  writesAuditStorage: false,
  createsEventEnvelopes: false,
  createsDeadLetters: false,
  performsDatabaseAccess: false,
  callsApis: false,
  callsExternalSystems: false,
  implementsWorkflowRouting: false,
  emitsEvents: false,
  consumesEvents: false,
  replaysEvents: false,
  performsWriteback: false,
  productBehaviorImplemented: false
});

const allowedAuditEventTypeLabels = new Set(auditEnvelopePreviewContract.allowedAuditEventTypeLabels);
const allowedActionCategoryLabels = new Set(auditEnvelopePreviewContract.allowedActionCategoryLabels);
const allowedDecisionCodeLabels = new Set(auditEnvelopePreviewContract.allowedDecisionCodeLabels);

function safeKnownLabel(value, allowedLabels, missingLabel, unknownLabel) {
  if (typeof value !== 'string') return missingLabel;
  return allowedLabels.has(value) ? value : unknownLabel;
}

export function buildAuditEnvelopePreview(input = {}) {
  const auditEventType = safeKnownLabel(
    input.auditEventType,
    allowedAuditEventTypeLabels,
    'missing_audit_event_type',
    'unknown_audit_event_type'
  );
  const actionCategory = safeKnownLabel(
    input.actionCategory,
    allowedActionCategoryLabels,
    'missing_action_category',
    'unknown_action_category'
  );
  const decisionCode = safeKnownLabel(
    input.decisionCode,
    allowedDecisionCodeLabels,
    'missing_decision_code',
    'unknown_decision_code'
  );
  const moduleId =
    typeof input.moduleId === 'string' && knownModuleIds.has(input.moduleId)
      ? input.moduleId
      : typeof input.moduleId === 'string'
        ? 'unknown_module'
        : 'missing_module_id';
  const actorRole =
    typeof input.actorRole === 'string' && knownRbacRoles.has(input.actorRole)
      ? input.actorRole
      : typeof input.actorRole === 'string'
        ? 'unknown_role'
        : 'missing_actor_role';
  const permissionName =
    typeof input.permissionName === 'string' && knownPermissionLabels.has(input.permissionName)
      ? input.permissionName
      : typeof input.permissionName === 'string'
        ? 'unknown_permission'
        : 'missing_permission_name';
  const policyGateId =
    typeof input.policyGateId === 'string' && runtimeGovernanceReadinessGates.some((gate) => gate.gateId === input.policyGateId)
      ? input.policyGateId
      : typeof input.policyGateId === 'string'
        ? 'unknown_policy_gate'
        : 'missing_policy_gate_id';
  const sourceArtifact =
    typeof input.sourceArtifact === 'string' && auditEnvelopePreviewContract.sourceArtifacts.includes(input.sourceArtifact)
      ? input.sourceArtifact
      : typeof input.sourceArtifact === 'string'
        ? 'unknown_source_artifact'
        : 'missing_source_artifact';
  const safetyClassification =
    typeof input.safetyClassification === 'string' &&
    ['routine', 'privacy_sensitive', 'clinical_safety', 'billing_safety', 'infection_control', 'ai_safety'].includes(input.safetyClassification)
      ? input.safetyClassification
      : typeof input.safetyClassification === 'string'
        ? 'unknown_safety_classification'
        : 'missing_safety_classification';
  const correlationLabel = typeof input.correlationLabel === 'string' ? 'correlation_label_present' : 'missing_correlation_label';
  const tenantScopeLabel = typeof input.tenantScopeLabel === 'string' ? 'tenant_scope_label_present' : 'missing_tenant_scope_label';
  const reasonCodeLabel = typeof input.reasonCode === 'string' ? 'reason_code_label_present' : 'missing_reason_code';
  const missingRequiredFieldLabels = Object.entries({
    audit_event_type: auditEventType,
    module_id: moduleId,
    source_artifact: sourceArtifact,
    policy_gate_id: policyGateId,
    actor_role: actorRole,
    permission_name: permissionName,
    action_category: actionCategory,
    decision_code: decisionCode,
    reason_code: reasonCodeLabel,
    correlation_id: correlationLabel,
    tenant_scope_label: tenantScopeLabel,
    safety_classification: safetyClassification
  })
    .filter(([, value]) => value.startsWith('missing_'))
    .map(([fieldName]) => fieldName);

  return deepFreeze({
    specGapId: auditEnvelopePreviewContract.specGapId,
    helperName: auditEnvelopePreviewContract.helperName,
    sideEffectFree: true,
    nonPersistent: true,
    metadataOnlyOutput: true,
    envelopePreview: {
      auditEventType,
      moduleId,
      sourceArtifact,
      policyGateId,
      actorRole,
      permissionName,
      actionCategory,
      decisionCode,
      reasonCodeLabel,
      correlationLabel,
      tenantScopeLabel,
      safetyClassification
    },
    missingRequiredFieldLabels,
    rejectedInputValuePolicy: 'raw unknown values are never echoed',
    sourceArtifacts: auditEnvelopePreviewContract.sourceArtifacts,
    safety: {
      createsAuditRecords: false,
      persistsAuditRecords: false,
      writesAuditStorage: false,
      createsEventEnvelopes: false,
      createsDeadLetters: false,
      performsDatabaseAccess: false,
      callsApis: false,
      callsExternalSystems: false,
      implementsWorkflowRouting: false,
      emitsEvents: false,
      consumesEvents: false,
      replaysEvents: false,
      performsWriteback: false,
      productBehaviorImplemented: false
    }
  });
}

export const auditPersistenceActivationPlan = deepFreeze({
  specGapId: 'SPEC_GAP-0053',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_activation_plan',
  sourceArtifacts: [
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/spec-gaps/SPEC_GAP-0044-audit-storage-envelope-policy.md',
    'docs/spec-gaps/SPEC_GAP-0045-audit-retention-redaction-policy.md',
    'docs/spec-gaps/SPEC_GAP-0046-audit-tenant-isolation-idempotency-policy.md',
    'docs/spec-gaps/SPEC_GAP-0047-audit-replay-dead-letter-policy.md',
    'docs/spec-gaps/SPEC_GAP-0050-rbac-audit-healthcare-safety-test-policy.md',
    'docs/spec-gaps/SPEC_GAP-0052-audit-envelope-side-effect-free-preview-contract.md',
    'docs/spec-gaps/SPEC_GAP-0053-audit-persistence-activation-plan.md'
  ],
  governingModules: ['M01', 'M04', 'M24', 'M26'],
  metadataOnly: true,
  currentStatus: 'persistence_blocked_pending_future_storage_decision',
  requiredFutureDecisions: [
    'storage technology selection',
    'tenant partitioning implementation',
    'idempotency storage implementation',
    'retention schedule implementation',
    'redaction implementation',
    'replay/dead-letter storage implementation',
    'audit query access policy',
    'healthcare safety test execution'
  ],
  allowedPhiSafeEvidenceLabels: [
    'future decision label',
    'module ID',
    'policy gate ID',
    'source artifact reference',
    'storage boundary label',
    'retention class label',
    'redaction policy label',
    'tenant scope label'
  ],
  forbiddenSensitiveValues: auditEnvelopePreviewContract.forbiddenSensitiveValues,
  activationPrerequisites: [
    'future audit persistence implementation SPEC_GAP decision',
    'future database/storage migration decision',
    'future audit access-control decision',
    'future executable healthcare safety test results',
    'future human review checkpoint'
  ],
  createsAuditRecords: false,
  persistsAuditRecords: false,
  writesAuditStorage: false,
  createsDatabaseMigrations: false,
  performsDatabaseAccess: false,
  callsApis: false,
  implementsAuditQueries: false,
  implementsWorkflowRouting: false,
  emitsEvents: false,
  performsWriteback: false,
  productBehaviorImplemented: false
});

export const apiRuntimeBoundaryPolicy = deepFreeze({
  specGapId: 'SPEC_GAP-0054',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_runtime_boundary_policy',
  sourceArtifacts: [
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml',
    'docs/spec-gaps/SPEC_GAP-0039-api-runtime-behavior-boundary.md',
    'docs/spec-gaps/SPEC_GAP-0054-api-runtime-dependency-request-boundary-policy.md'
  ],
  governingModule: 'M34',
  metadataOnly: true,
  runtimeDependencyPolicy: 'no_runtime_dependencies_installed_in_this_tranche',
  requestValidationPolicy: 'metadata_only_request_validation_contract_pending_future_runtime_task',
  responseEnvelopePolicy: 'metadata_only_openapi_success_error_envelope_alignment',
  authAuditIdempotencyPolicy: 'metadata_only_auth_audit_idempotency_prerequisites_defined_outside_runtime',
  allowedPhiSafeEvidenceLabels: [
    'operation ID',
    'HTTP method label',
    'route path template',
    'module ID',
    'request validation policy label',
    'response envelope policy label',
    'auth audit idempotency policy label',
    'source artifact reference'
  ],
  forbiddenSensitiveValues: [
    'request bodies',
    'response bodies',
    'raw patient identifiers',
    'clinical text',
    'billing text',
    'financial text',
    'AI output',
    'authorization headers',
    'cookies',
    'secrets',
    'tokens',
    'payload snippets'
  ],
  activationPrerequisites: [
    'future executable API runtime SPEC_GAP decision',
    'future runtime dependency installation task',
    'future request validator implementation decision',
    'future response serializer implementation decision',
    'future auth/audit/idempotency implementation decision',
    'future endpoint handler disabled-state tests'
  ],
  installsRuntimeDependencies: false,
  startsApiServers: false,
  registersEndpointHandlers: false,
  validatesLiveRequests: false,
  serializesRuntimeResponses: false,
  enforcesAuthorization: false,
  createsAuditRecords: false,
  performsIdempotencyDeduplication: false,
  performsDatabaseAccess: false,
  callsExternalSystems: false,
  emitsEvents: false,
  implementsWorkflowRouting: false,
  performsWriteback: false,
  productBehaviorImplemented: false
});

export const nextStaticShellExpansionReadiness = deepFreeze({
  specGapId: 'SPEC_GAP-0074',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_static_shell_expansion_readiness',
  sourceArtifacts: [
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/generated/build-order.md',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
    'docs/spec-gaps/SPEC_GAP-0074-next-static-shell-expansion-readiness.md'
  ],
  selectedFutureModuleTranche: ['M05', 'M06', 'M09', 'M10', 'M12'],
  selectionRationale: 'source-cataloged static shell expansion readiness only; no routes or screens are implemented in this tranche',
  metadataOnly: true,
  implementsRoutes: false,
  implementsScreens: false,
  callsApis: false,
  persistsData: false,
  enforcesRbac: false,
  persistsAuditRecords: false,
  implementsWorkflowRouting: false,
  performsWriteback: false,
  productBehaviorImplemented: false
});

export const runtimeGovernanceCandidateTranches = deepFreeze([
  {
    trancheId: 'EVENT_RUNTIME_POLICY',
    status: 'blocked_until_dedicated_spec_gap_decision',
    governingModules: ['M04', 'M25', 'M26', 'M34'],
    prerequisiteGateIds: ['EVENT_STORAGE_POLICY', 'EVENT_AUDIT_POLICY', 'EVENT_DEAD_LETTER_POLICY', 'EVENT_REPLAY_POLICY', 'EVENT_IDEMPOTENCY_POLICY', 'HEALTHCARE_SAFETY_TESTS'],
    forbiddenUntilActivated: ['emit events', 'consume events', 'route events', 'persist event envelopes', 'create dead-letter records', 'create audit projections', 'replay events', 'advance workflows from events']
  },
  {
    trancheId: 'RBAC_ABAC_ENFORCEMENT',
    status: 'blocked_until_dedicated_spec_gap_decision',
    governingModules: ['M01'],
    prerequisiteGateIds: ['DENIED_ACTION_AUDIT_POLICY', 'AUDIT_STORAGE_ENVELOPE_POLICY', 'BREAK_GLASS_AUDIT_POLICY', 'CONSENT_DECISION_POLICY', 'HEALTHCARE_SAFETY_TESTS'],
    forbiddenUntilActivated: ['authorize actions', 'deny actions', 'evaluate ABAC policies', 'open break-glass sessions', 'evaluate consent decisions']
  },
  {
    trancheId: 'AUDIT_PERSISTENCE',
    status: 'blocked_until_dedicated_spec_gap_decision',
    governingModules: ['M01', 'M04', 'M24', 'M26'],
    prerequisiteGateIds: ['AUDIT_STORAGE_ENVELOPE_POLICY', 'AUDIT_RETENTION_POLICY', 'SENSITIVE_PAYLOAD_REDACTION_POLICY', 'AUDIT_IDEMPOTENCY_POLICY', 'HEALTHCARE_SAFETY_TESTS'],
    forbiddenUntilActivated: ['persist audit records', 'persist regulated payloads', 'project audit events', 'write audit database records']
  },
  {
    trancheId: 'EXECUTABLE_API_RUNTIME_SHELL',
    status: 'blocked_until_dedicated_spec_gap_decision',
    governingModules: ['M34'],
    prerequisiteGateIds: ['API_RUNTIME_DEPENDENCY_POLICY', 'REQUEST_VALIDATION_POLICY', 'RESPONSE_ENVELOPE_POLICY', 'AUTH_AUDIT_IDEMPOTENCY_POLICY'],
    forbiddenUntilActivated: ['start API servers', 'register endpoint handlers', 'validate live requests', 'serialize runtime responses', 'call databases']
  },
  {
    trancheId: 'EXECUTABLE_API_CLIENT',
    status: 'blocked_until_dedicated_spec_gap_decision',
    governingModules: ['M34'],
    prerequisiteGateIds: ['API_CLIENT_TRANSPORT_POLICY', 'AUTH_INJECTION_POLICY', 'RETRY_IDEMPOTENCY_POLICY', 'ENVELOPE_PARSING_POLICY'],
    forbiddenUntilActivated: ['create executable clients', 'send HTTP requests', 'inject auth headers', 'retry requests', 'parse live responses']
  },
  {
    trancheId: 'SYNTHETIC_FIXTURE_EXPANSION',
    status: 'blocked_until_source_backed_scenario_fields',
    governingModules: ['M07', 'M08', 'M11', 'M13', 'M15', 'M16', 'M34'],
    prerequisiteGateIds: ['SOURCE_BACKED_SCENARIO_FIELDS', 'SYNTHETIC_DATA_PRIVACY_POLICY', 'FIXTURE_TRACEABILITY_TESTS'],
    forbiddenUntilActivated: ['generate patient-like identifiers', 'create unsourced fixture scenarios', 'seed databases', 'persist fixtures']
  },
  {
    trancheId: 'AZURE_SCAFFOLD',
    status: 'blocked_until_deployment_identity_boundary_decision',
    governingModules: ['M00', 'M01', 'M25', 'M26', 'M35'],
    prerequisiteGateIds: ['AZURE_IDENTITY_BOUNDARY_POLICY', 'DEPLOYMENT_ENVIRONMENT_POLICY', 'SECRET_MANAGEMENT_POLICY'],
    forbiddenUntilActivated: ['provision Azure resources', 'create Entra applications', 'create deployment pipelines', 'store secrets']
  },
  {
    trancheId: 'BROADER_STATIC_SHELL_EXPANSION',
    status: 'available_only_after_explicit_module_tranche_selection',
    governingModules: ['M05', 'M06', 'M09', 'M10', 'M12', 'M17', 'M18', 'M19', 'M20', 'M21', 'M22', 'M24', 'M25', 'M26', 'M27', 'M28', 'M29', 'M30', 'M31', 'M32', 'M33', 'M35'],
    prerequisiteGateIds: ['MODULE_TRANCHE_SELECTION', 'SOURCE_TRACE_ROUTE_SCREEN_CONFIRMATION', 'STATIC_SHELL_SAFETY_TESTS'],
    forbiddenUntilActivated: ['implement product behavior', 'call APIs', 'persist data', 'enforce RBAC', 'route workflows']
  }
]);

export const runtimeGovernanceReadinessGates = deepFreeze([
  {
    gateId: 'SOURCE_INDEX_ZERO_GAPS',
    status: contracts.sourceHealth.generatedSpecGaps === 0 ? 'passing_current_metadata' : 'blocked',
    evidence: 'contracts.sourceHealth.generatedSpecGaps',
    currentValue: contracts.sourceHealth.generatedSpecGaps,
    requiredValue: 0
  },
  {
    gateId: 'CONTRACTS_PRODUCT_BEHAVIOR_DISABLED',
    status: contracts.safety.productBehaviorImplemented === false ? 'passing_current_metadata' : 'blocked',
    evidence: 'contracts.safety.productBehaviorImplemented',
    currentValue: contracts.safety.productBehaviorImplemented,
    requiredValue: false
  },
  {
    gateId: 'EVENT_RUNTIME_METADATA_ONLY',
    status: eventRuntimeCurrentPhase === 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING' ? 'passing_current_metadata' : 'blocked',
    evidence: 'eventRuntimeCurrentPhase',
    currentValue: eventRuntimeCurrentPhase,
    requiredValue: 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING'
  },
  {
    gateId: 'EVENT_RUNTIME_SIDE_EFFECTS_DISABLED',
    status: eventRuntimePlanningContract.productBehaviorImplemented === false && eventContractSafety.emitsEvents === false ? 'passing_current_metadata' : 'blocked',
    evidence: 'eventRuntimePlanningContract.productBehaviorImplemented and eventContractSafety.emitsEvents',
    currentValue: {
      productBehaviorImplemented: eventRuntimePlanningContract.productBehaviorImplemented,
      emitsEvents: eventContractSafety.emitsEvents
    },
    requiredValue: {
      productBehaviorImplemented: false,
      emitsEvents: false
    }
  },
  {
    gateId: 'DENIED_ACTION_AUDIT_POLICY',
    status: deniedActionAuditPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0043-denied-action-audit-policy.md',
    currentValue: deniedActionAuditPolicy.implementation,
    requiredValue: 'metadata-only denied-action audit policy before future RBAC enforcement'
  },
  {
    gateId: 'AUDIT_STORAGE_ENVELOPE_POLICY',
    status: auditStorageEnvelopePolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0044-audit-storage-envelope-policy.md',
    currentValue: auditStorageEnvelopePolicy.implementation,
    requiredValue: 'metadata-only audit storage/envelope policy before future audit persistence'
  },
  {
    gateId: 'AUDIT_RETENTION_POLICY',
    status: auditRetentionRedactionPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0045-audit-retention-redaction-policy.md',
    currentValue: auditRetentionRedactionPolicy.implementation,
    requiredValue: 'metadata-only audit retention policy before future audit persistence'
  },
  {
    gateId: 'SENSITIVE_PAYLOAD_REDACTION_POLICY',
    status: auditRetentionRedactionPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0045-audit-retention-redaction-policy.md',
    currentValue: auditRetentionRedactionPolicy.implementation,
    requiredValue: 'metadata-only sensitive payload redaction policy before future audit persistence'
  },
  {
    gateId: 'AUDIT_TENANT_ISOLATION_POLICY',
    status: auditTenantIsolationIdempotencyPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0046-audit-tenant-isolation-idempotency-policy.md',
    currentValue: auditTenantIsolationIdempotencyPolicy.implementation,
    requiredValue: 'metadata-only tenant isolation policy before future audit persistence'
  },
  {
    gateId: 'AUDIT_IDEMPOTENCY_POLICY',
    status: auditTenantIsolationIdempotencyPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0046-audit-tenant-isolation-idempotency-policy.md',
    currentValue: auditTenantIsolationIdempotencyPolicy.implementation,
    requiredValue: 'metadata-only audit idempotency policy before future audit persistence'
  },
  {
    gateId: 'AUDIT_REPLAY_POLICY',
    status: auditReplayDeadLetterPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0047-audit-replay-dead-letter-policy.md',
    currentValue: auditReplayDeadLetterPolicy.implementation,
    requiredValue: 'metadata-only replay audit policy before future replay behavior'
  },
  {
    gateId: 'AUDIT_DEAD_LETTER_POLICY',
    status: auditReplayDeadLetterPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0047-audit-replay-dead-letter-policy.md',
    currentValue: auditReplayDeadLetterPolicy.implementation,
    requiredValue: 'metadata-only dead-letter audit policy before future dead-letter behavior'
  },
  {
    gateId: 'BREAK_GLASS_AUDIT_POLICY',
    status: breakGlassAuditPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0048-break-glass-audit-policy.md',
    currentValue: breakGlassAuditPolicy.implementation,
    requiredValue: 'metadata-only break-glass audit policy before future RBAC/ABAC enforcement'
  },
  {
    gateId: 'CONSENT_DECISION_POLICY',
    status: consentDecisionPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0049-consent-decision-policy.md',
    currentValue: consentDecisionPolicy.implementation,
    requiredValue: 'metadata-only consent decision policy before future RBAC/ABAC enforcement'
  },
  {
    gateId: 'HEALTHCARE_SAFETY_TESTS',
    status: rbacAuditHealthcareSafetyTestPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0050-rbac-audit-healthcare-safety-test-policy.md',
    currentValue: rbacAuditHealthcareSafetyTestPolicy.implementation,
    requiredValue: 'metadata-only healthcare safety test policy before future RBAC/audit runtime activation'
  },
  {
    gateId: 'RBAC_ABAC_EVALUATION_CONTRACT',
    status: rbacAbacEvaluationContract.status === 'resolved' ? 'passing_side_effect_free_contract' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0051-rbac-abac-side-effect-free-evaluation-contract.md',
    currentValue: rbacAbacEvaluationContract.implementation,
    requiredValue: 'side-effect-free non-authoritative RBAC/ABAC decision preview contract'
  },
  {
    gateId: 'AUDIT_ENVELOPE_PREVIEW_CONTRACT',
    status: auditEnvelopePreviewContract.status === 'resolved' ? 'passing_side_effect_free_contract' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0052-audit-envelope-side-effect-free-preview-contract.md',
    currentValue: auditEnvelopePreviewContract.implementation,
    requiredValue: 'side-effect-free non-persistent audit envelope preview contract'
  },
  {
    gateId: 'AUDIT_PERSISTENCE_ACTIVATION_PLAN',
    status: auditPersistenceActivationPlan.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0053-audit-persistence-activation-plan.md',
    currentValue: auditPersistenceActivationPlan.implementation,
    requiredValue: 'metadata-only audit persistence activation plan before future persistence implementation'
  },
  {
    gateId: 'API_RUNTIME_DEPENDENCY_POLICY',
    status: apiRuntimeBoundaryPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0054-api-runtime-dependency-request-boundary-policy.md',
    currentValue: apiRuntimeBoundaryPolicy.runtimeDependencyPolicy,
    requiredValue: 'metadata-only runtime dependency policy proving no product handlers are active'
  },
  {
    gateId: 'REQUEST_VALIDATION_POLICY',
    status: apiRuntimeBoundaryPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0054-api-runtime-dependency-request-boundary-policy.md',
    currentValue: apiRuntimeBoundaryPolicy.requestValidationPolicy,
    requiredValue: 'metadata-only request validation policy before future runtime validators'
  },
  {
    gateId: 'RESPONSE_ENVELOPE_POLICY',
    status: apiRuntimeBoundaryPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0054-api-runtime-dependency-request-boundary-policy.md',
    currentValue: apiRuntimeBoundaryPolicy.responseEnvelopePolicy,
    requiredValue: 'metadata-only response envelope policy before future runtime serializers'
  },
  {
    gateId: 'AUTH_AUDIT_IDEMPOTENCY_POLICY',
    status: apiRuntimeBoundaryPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0054-api-runtime-dependency-request-boundary-policy.md',
    currentValue: apiRuntimeBoundaryPolicy.authAuditIdempotencyPolicy,
    requiredValue: 'metadata-only auth/audit/idempotency policy before future API runtime'
  },
  {
    gateId: 'API_CLIENT_TRANSPORT_POLICY',
    status: apiClientTransportPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0062-api-client-transport-policy.md',
    currentValue: apiClientTransportPolicy.implementation,
    requiredValue: 'explicit request transport, auth injection, retry, idempotency, and envelope parsing policy'
  },
  {
    gateId: 'AUTH_INJECTION_POLICY',
    status: apiClientTransportPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0062-api-client-transport-policy.md',
    currentValue: apiClientTransportPolicy.authInjectionImplemented,
    requiredValue: 'auth injection remains policy-only and unimplemented'
  },
  {
    gateId: 'RETRY_IDEMPOTENCY_POLICY',
    status: apiClientTransportPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0062-api-client-transport-policy.md',
    currentValue: apiClientTransportPolicy.retryRuntimeImplemented,
    requiredValue: 'retry and idempotency runtime remain disabled'
  },
  {
    gateId: 'ENVELOPE_PARSING_POLICY',
    status: apiClientTransportPolicy.status === 'resolved' ? 'passing_side_effect_free_contract' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0064-api-client-envelope-parser-preview.md',
    currentValue: apiClientTransportPolicy.envelopeParsingPolicyDefined,
    requiredValue: 'side-effect-free synthetic envelope parsing preview only'
  },
  {
    gateId: 'SOURCE_BACKED_SCENARIO_FIELDS',
    status: referenceClinicFixtureFieldAllowlist.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0069-reference-clinic-fixture-field-allowlist.md',
    currentValue: referenceClinicFixtureFieldAllowlist.implementation,
    requiredValue: 'source-backed synthetic scenario fields before fixture expansion'
  },
  {
    gateId: 'SYNTHETIC_DATA_PRIVACY_POLICY',
    status: syntheticFixturePrivacyHygieneGate.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0071-synthetic-fixture-privacy-hygiene-gate.md',
    currentValue: syntheticFixturePrivacyHygieneGate.implementation,
    requiredValue: 'fixture privacy hygiene gate before generated synthetic records'
  },
  {
    gateId: 'FIXTURE_TRACEABILITY_TESTS',
    status: syntheticFixturePrivacyHygieneGate.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'packages/test-fixtures/src/fixtures-smoke.mjs',
    currentValue: syntheticFixturePrivacyHygieneGate.generatedSpecGapsRequired,
    requiredValue: 0
  },
  {
    gateId: 'AZURE_IDENTITY_BOUNDARY_POLICY',
    status: azureDeploymentIdentityBoundaryPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0072-azure-deployment-identity-boundary-policy.md',
    currentValue: azureDeploymentIdentityBoundaryPolicy.implementation,
    requiredValue: 'deployment and identity boundaries before Azure scaffold'
  },
  {
    gateId: 'DEPLOYMENT_ENVIRONMENT_POLICY',
    status: azureScaffoldSkeletonValidation.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0073-azure-scaffold-skeleton-validation.md',
    currentValue: azureScaffoldSkeletonValidation.implementation,
    requiredValue: 'validation-only Azure scaffold skeleton without provisioning'
  },
  {
    gateId: 'SECRET_MANAGEMENT_POLICY',
    status: azureDeploymentIdentityBoundaryPolicy.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0072-azure-deployment-identity-boundary-policy.md',
    currentValue: azureDeploymentIdentityBoundaryPolicy.storesSecrets,
    requiredValue: false
  },
  {
    gateId: 'MODULE_TRANCHE_SELECTION',
    status: nextStaticShellExpansionReadiness.status === 'resolved' ? 'passing_current_metadata' : 'blocked',
    evidence: 'docs/spec-gaps/SPEC_GAP-0074-next-static-shell-expansion-readiness.md',
    currentValue: nextStaticShellExpansionReadiness.selectedFutureModuleTranche,
    requiredValue: 'metadata-only next static shell tranche selection'
  }
]);

export const runtimeGovernanceForbiddenExports = Object.freeze([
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
  'advanceWorkflowFromEvent',
  'applyRetentionPolicy',
  'redactAuditPayload',
  'createTenantPartition',
  'deduplicateAuditEvent',
  'createReplayJob',
  'openBreakGlassSession',
  'closeBreakGlassSession',
  'evaluateConsent',
  'grantCaregiverAccess',
  'runHealthcareSafetyTest',
  'evaluateRbac',
  'evaluateAbac',
  'evaluateAuthorization',
  'buildAuditEnvelope',
  'persistAuditEnvelope',
  'createAuditEnvelopeRecord',
  'enforceRbac',
  'authorizeAction',
  'denyAction',
  'persistAuditLog',
  'createAuditRecord',
  'startApiServer',
  'registerEndpointHandler',
  'createApiClient',
  'sendApiRequest',
  'seedFixturePatient',
  'provisionAzureResources',
  'routeWorkflow',
  'submitClaim',
  'placeOrder',
  'sendPatientMessage',
  'executeAiTool'
]);

export const runtimeGovernanceContract = deepFreeze({
  specGapId: runtimeGovernanceDecision.specGapId,
  status: runtimeGovernanceDecision.status,
  selectedTranche: runtimeGovernanceDecision.selectedTranche,
  candidateTrancheCount: runtimeGovernanceCandidateTranches.length,
  readinessGateCount: runtimeGovernanceReadinessGates.length,
  passingMetadataGateCount: runtimeGovernanceReadinessGates.filter((gate) => gate.status === 'passing_current_metadata').length,
  passingSideEffectFreeContractGateCount: runtimeGovernanceReadinessGates.filter((gate) => gate.status === 'passing_side_effect_free_contract').length,
  futureDecisionGateCount: runtimeGovernanceReadinessGates.filter((gate) => gate.status === 'requires_future_spec_gap_decision').length,
  forbiddenExports: runtimeGovernanceForbiddenExports,
  deniedActionAuditPolicy,
  auditStorageEnvelopePolicy,
  auditRetentionRedactionPolicy,
  auditTenantIsolationIdempotencyPolicy,
  auditReplayDeadLetterPolicy,
  breakGlassAuditPolicy,
  consentDecisionPolicy,
  rbacAuditHealthcareSafetyTestPolicy,
  rbacAbacEvaluationContract,
  auditEnvelopePreviewContract,
  auditPersistenceActivationPlan,
  apiRuntimeBoundaryPolicy,
  apiClientTransportPolicy,
  referenceClinicFixtureFieldAllowlist,
  syntheticFixturePrivacyHygieneGate,
  azureDeploymentIdentityBoundaryPolicy,
  azureScaffoldSkeletonValidation,
  nextStaticShellExpansionReadiness,
  eventRuntimeCurrentPhase,
  staticMetadataOnly: true,
  productBehaviorImplemented: false,
  safety: runtimeGovernanceSafety
});

export function buildRuntimeGovernanceReport() {
  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    },
    decision: runtimeGovernanceDecision,
    deniedActionAuditPolicy,
    auditStorageEnvelopePolicy,
    auditRetentionRedactionPolicy,
    auditTenantIsolationIdempotencyPolicy,
    auditReplayDeadLetterPolicy,
    breakGlassAuditPolicy,
    consentDecisionPolicy,
    rbacAuditHealthcareSafetyTestPolicy,
    rbacAbacEvaluationContract,
    auditEnvelopePreviewContract,
    auditPersistenceActivationPlan,
    apiRuntimeBoundaryPolicy,
    apiClientTransportPolicy,
    referenceClinicFixtureFieldAllowlist,
    syntheticFixturePrivacyHygieneGate,
    azureDeploymentIdentityBoundaryPolicy,
    azureScaffoldSkeletonValidation,
    nextStaticShellExpansionReadiness,
    contract: runtimeGovernanceContract,
    candidateTranches: runtimeGovernanceCandidateTranches,
    readinessGates: runtimeGovernanceReadinessGates,
    eventRuntimePlanning: {
      currentPhase: eventRuntimeCurrentPhase,
      allowedSideEffectClasses: eventRuntimePlanningContract.allowedSideEffectClasses,
      productBehaviorImplemented: eventRuntimePlanningContract.productBehaviorImplemented,
      executableEventRuntimeRequiresFutureSpecGapDecision:
        eventRuntimePlanningContract.executableEventRuntimeRequiresFutureSpecGapDecision
    },
    safety: runtimeGovernanceSafety
  });
}

export function validateRuntimeGovernanceReadiness() {
  const report = buildRuntimeGovernanceReport();
  const errors = [];

  if (report.sourceHealth.generatedSpecGaps !== 0) {
    errors.push('generated spec gaps must remain zero');
  }

  if (report.sourceHealth.productBehaviorImplemented !== false) {
    errors.push('contracts must keep product behavior disabled');
  }

  if (report.decision.specGapId !== 'SPEC_GAP-0042' || report.decision.status !== 'resolved') {
    errors.push('SPEC_GAP-0042 tranche decision must be resolved');
  }

  if (report.contract.staticMetadataOnly !== true || report.contract.productBehaviorImplemented !== false) {
    errors.push('runtime governance contract must remain metadata-only with product behavior disabled');
  }

  if (report.deniedActionAuditPolicy.status !== 'resolved' || report.deniedActionAuditPolicy.metadataOnly !== true) {
    errors.push('denied-action audit policy must be resolved as metadata-only');
  }

  if (
    report.deniedActionAuditPolicy.authorizationEvaluatorImplemented !== false ||
    report.deniedActionAuditPolicy.deniedActionRuntimeImplemented !== false ||
    report.deniedActionAuditPolicy.deniedActionAuditPersistenceImplemented !== false
  ) {
    errors.push('denied-action policy must not implement authorization, runtime denial, or audit persistence');
  }

  if (report.auditStorageEnvelopePolicy.status !== 'resolved' || report.auditStorageEnvelopePolicy.metadataOnly !== true) {
    errors.push('audit storage/envelope policy must be resolved as metadata-only');
  }

  if (
    report.auditStorageEnvelopePolicy.auditPersistenceImplemented !== false ||
    report.auditStorageEnvelopePolicy.createsAuditRecords !== false ||
    report.auditStorageEnvelopePolicy.writesAuditStorage !== false ||
    report.auditStorageEnvelopePolicy.performsDatabaseAccess !== false
  ) {
    errors.push('audit storage/envelope policy must not implement persistence, records, storage writes, or database access');
  }

  if (report.auditRetentionRedactionPolicy.status !== 'resolved' || report.auditRetentionRedactionPolicy.metadataOnly !== true) {
    errors.push('audit retention/redaction policy must be resolved as metadata-only');
  }

  if (
    report.auditRetentionRedactionPolicy.retentionRuntimeImplemented !== false ||
    report.auditRetentionRedactionPolicy.redactsLiveData !== false ||
    report.auditRetentionRedactionPolicy.persistsAuditRecords !== false ||
    report.auditRetentionRedactionPolicy.performsDatabaseAccess !== false
  ) {
    errors.push('audit retention/redaction policy must not implement runtime retention, live redaction, persistence, or database access');
  }

  if (
    report.auditTenantIsolationIdempotencyPolicy.status !== 'resolved' ||
    report.auditTenantIsolationIdempotencyPolicy.metadataOnly !== true
  ) {
    errors.push('audit tenant isolation/idempotency policy must be resolved as metadata-only');
  }

  if (
    report.auditTenantIsolationIdempotencyPolicy.createsTenantPartitions !== false ||
    report.auditTenantIsolationIdempotencyPolicy.createsIdempotencyStores !== false ||
    report.auditTenantIsolationIdempotencyPolicy.deduplicatesRuntimeRequests !== false ||
    report.auditTenantIsolationIdempotencyPolicy.performsDatabaseAccess !== false
  ) {
    errors.push('audit tenant isolation/idempotency policy must not implement partitions, stores, runtime deduplication, or database access');
  }

  if (report.auditReplayDeadLetterPolicy.status !== 'resolved' || report.auditReplayDeadLetterPolicy.metadataOnly !== true) {
    errors.push('audit replay/dead-letter policy must be resolved as metadata-only');
  }

  if (
    report.auditReplayDeadLetterPolicy.createsDeadLetterRecords !== false ||
    report.auditReplayDeadLetterPolicy.createsReplayJobs !== false ||
    report.auditReplayDeadLetterPolicy.replaysEvents !== false ||
    report.auditReplayDeadLetterPolicy.handlesEvents !== false
  ) {
    errors.push('audit replay/dead-letter policy must not implement dead letters, replay jobs, replay execution, or event handlers');
  }

  if (report.breakGlassAuditPolicy.status !== 'resolved' || report.breakGlassAuditPolicy.metadataOnly !== true) {
    errors.push('break-glass audit policy must be resolved as metadata-only');
  }

  if (
    report.breakGlassAuditPolicy.opensBreakGlassSessions !== false ||
    report.breakGlassAuditPolicy.closesBreakGlassSessions !== false ||
    report.breakGlassAuditPolicy.evaluatesAccess !== false ||
    report.breakGlassAuditPolicy.authorizesActions !== false
  ) {
    errors.push('break-glass audit policy must not implement sessions, access evaluation, or authorization');
  }

  if (report.consentDecisionPolicy.status !== 'resolved' || report.consentDecisionPolicy.metadataOnly !== true) {
    errors.push('consent decision policy must be resolved as metadata-only');
  }

  if (
    report.consentDecisionPolicy.evaluatesConsent !== false ||
    report.consentDecisionPolicy.grantsCaregiverAccess !== false ||
    report.consentDecisionPolicy.blocksCare !== false ||
    report.consentDecisionPolicy.enforcesAuthorization !== false
  ) {
    errors.push('consent decision policy must not evaluate consent, grant caregiver access, block care, or enforce authorization');
  }

  if (
    report.rbacAuditHealthcareSafetyTestPolicy.status !== 'resolved' ||
    report.rbacAuditHealthcareSafetyTestPolicy.metadataOnly !== true
  ) {
    errors.push('RBAC/audit healthcare safety test policy must be resolved as metadata-only');
  }

  if (
    report.rbacAuditHealthcareSafetyTestPolicy.executesHealthcareSafetyTests !== false ||
    report.rbacAuditHealthcareSafetyTestPolicy.implementsRuntimeBehavior !== false ||
    report.rbacAuditHealthcareSafetyTestPolicy.implementsRbacAbacEnforcement !== false ||
    report.rbacAuditHealthcareSafetyTestPolicy.persistsAuditRecords !== false
  ) {
    errors.push('RBAC/audit healthcare safety test policy must not execute runtime safety tests or implement runtime behavior');
  }

  if (
    report.rbacAbacEvaluationContract.status !== 'resolved' ||
    report.rbacAbacEvaluationContract.sideEffectFree !== true ||
    report.rbacAbacEvaluationContract.nonAuthoritative !== true
  ) {
    errors.push('RBAC/ABAC evaluation contract must be resolved, side-effect-free, and non-authoritative');
  }

  if (
    report.rbacAbacEvaluationContract.enforcesRbacAbac !== false ||
    report.rbacAbacEvaluationContract.authorizesActions !== false ||
    report.rbacAbacEvaluationContract.deniesRealActions !== false ||
    report.rbacAbacEvaluationContract.persistsAuditRecords !== false ||
    report.rbacAbacEvaluationContract.performsDatabaseAccess !== false ||
    report.rbacAbacEvaluationContract.callsApis !== false ||
    report.rbacAbacEvaluationContract.productBehaviorImplemented !== false
  ) {
    errors.push('RBAC/ABAC evaluation contract must not enforce authorization, persist audit records, access databases, call APIs, or implement product behavior');
  }

  if (
    report.auditEnvelopePreviewContract.status !== 'resolved' ||
    report.auditEnvelopePreviewContract.sideEffectFree !== true ||
    report.auditEnvelopePreviewContract.nonPersistent !== true
  ) {
    errors.push('audit envelope preview contract must be resolved, side-effect-free, and non-persistent');
  }

  if (
    report.auditEnvelopePreviewContract.createsAuditRecords !== false ||
    report.auditEnvelopePreviewContract.persistsAuditRecords !== false ||
    report.auditEnvelopePreviewContract.writesAuditStorage !== false ||
    report.auditEnvelopePreviewContract.performsDatabaseAccess !== false ||
    report.auditEnvelopePreviewContract.productBehaviorImplemented !== false
  ) {
    errors.push('audit envelope preview contract must not create records, persist, write storage, access databases, or implement product behavior');
  }

  if (
    report.auditPersistenceActivationPlan.status !== 'resolved' ||
    report.auditPersistenceActivationPlan.metadataOnly !== true ||
    report.auditPersistenceActivationPlan.persistsAuditRecords !== false ||
    report.auditPersistenceActivationPlan.createsDatabaseMigrations !== false
  ) {
    errors.push('audit persistence activation plan must remain metadata-only without persistence or migrations');
  }

  if (
    report.apiRuntimeBoundaryPolicy.status !== 'resolved' ||
    report.apiRuntimeBoundaryPolicy.metadataOnly !== true ||
    report.apiRuntimeBoundaryPolicy.startsApiServers !== false ||
    report.apiRuntimeBoundaryPolicy.registersEndpointHandlers !== false ||
    report.apiRuntimeBoundaryPolicy.validatesLiveRequests !== false ||
    report.apiRuntimeBoundaryPolicy.productBehaviorImplemented !== false
  ) {
    errors.push('API runtime boundary policy must remain metadata-only without servers, handlers, live validation, or product behavior');
  }

  if (
    report.apiClientTransportPolicy.status !== 'resolved' ||
    report.apiClientTransportPolicy.transportRuntimeImplemented !== false ||
    report.apiClientTransportPolicy.performsHttpRequests !== false ||
    report.apiClientTransportPolicy.productBehaviorImplemented !== false
  ) {
    errors.push('API client transport policy must remain metadata-only without runtime transport or HTTP requests');
  }

  if (
    report.syntheticFixturePrivacyHygieneGate.status !== 'resolved' ||
    report.syntheticFixturePrivacyHygieneGate.createsPatientFixtures !== false ||
    report.syntheticFixturePrivacyHygieneGate.persistsFixtures !== false
  ) {
    errors.push('synthetic fixture privacy gate must not create patient fixtures or persist fixture records');
  }

  if (
    report.azureDeploymentIdentityBoundaryPolicy.status !== 'resolved' ||
    report.azureDeploymentIdentityBoundaryPolicy.provisionsAzureResources !== false ||
    report.azureDeploymentIdentityBoundaryPolicy.storesSecrets !== false
  ) {
    errors.push('Azure boundary policy must remain metadata-only without resource provisioning or secrets');
  }

  if (
    report.nextStaticShellExpansionReadiness.status !== 'resolved' ||
    report.nextStaticShellExpansionReadiness.implementsRoutes !== false ||
    report.nextStaticShellExpansionReadiness.productBehaviorImplemented !== false
  ) {
    errors.push('static shell expansion readiness must not implement routes, screens, or product behavior');
  }

  if (report.eventRuntimePlanning.currentPhase !== 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING') {
    errors.push('event runtime must remain in metadata-only planning phase');
  }

  if (report.eventRuntimePlanning.productBehaviorImplemented !== false) {
    errors.push('event runtime planning must not implement product behavior');
  }

  for (const [key, value] of Object.entries(report.safety)) {
    if (key === 'syntheticDataOnly') {
      if (value !== true) errors.push('syntheticDataOnly must remain true');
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

export {
  apiClientTransportPolicy,
  azureDeploymentIdentityBoundaryPolicy,
  azureScaffoldSkeletonValidation,
  referenceClinicFixtureFieldAllowlist,
  syntheticFixturePrivacyHygieneGate
};

export default Object.freeze({
  auditReplayDeadLetterPolicy,
  auditRetentionRedactionPolicy,
  auditStorageEnvelopePolicy,
  auditTenantIsolationIdempotencyPolicy,
  apiRuntimeBoundaryPolicy,
  apiClientTransportPolicy,
  auditEnvelopePreviewContract,
  auditPersistenceActivationPlan,
  breakGlassAuditPolicy,
  buildAuditEnvelopePreview,
  buildRuntimeGovernanceReport,
  consentDecisionPolicy,
  deniedActionAuditPolicy,
  previewRbacAbacEvaluation,
  referenceClinicFixtureFieldAllowlist,
  rbacAbacEvaluationContract,
  rbacAuditHealthcareSafetyTestPolicy,
  runtimeGovernanceCandidateTranches,
  runtimeGovernanceContract,
  runtimeGovernanceDecision,
  runtimeGovernanceForbiddenExports,
  runtimeGovernanceReadinessGates,
  runtimeGovernanceSafety,
  syntheticFixturePrivacyHygieneGate,
  azureDeploymentIdentityBoundaryPolicy,
  azureScaffoldSkeletonValidation,
  nextStaticShellExpansionReadiness,
  validateRuntimeGovernanceReadiness
});
