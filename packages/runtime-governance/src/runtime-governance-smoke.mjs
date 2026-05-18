import assert from 'node:assert/strict';

import * as runtimeGovernanceExports from './index.mjs';
import {
  auditReplayDeadLetterPolicy,
  auditEnvelopePreviewContract,
  auditPersistenceActivationPlan,
  auditRetentionRedactionPolicy,
  auditStorageEnvelopePolicy,
  auditTenantIsolationIdempotencyPolicy,
  apiClientTransportPolicy,
  apiRuntimeBoundaryPolicy,
  azureDeploymentIdentityBoundaryPolicy,
  azureScaffoldSkeletonValidation,
  breakGlassAuditPolicy,
  buildAuditEnvelopePreview,
  buildRuntimeGovernanceReport,
  consentDecisionPolicy,
  deniedActionAuditPolicy,
  nextStaticShellExpansionReadiness,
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
  validateRuntimeGovernanceReadiness
} from './index.mjs';

assert.equal(runtimeGovernanceDecision.specGapId, 'SPEC_GAP-0042');
assert.equal(runtimeGovernanceDecision.status, 'resolved');
assert.equal(runtimeGovernanceDecision.selectedOption, 'option-1');
assert.equal(runtimeGovernanceDecision.selectedTranche, 'METADATA_TEST_FIRST_RUNTIME_GOVERNANCE');
assert.equal(runtimeGovernanceDecision.productBehaviorImplemented, false);
assert(runtimeGovernanceDecision.sourceArtifacts.includes('docs/spec-gaps/SPEC_GAP-0042-next-build-tranche-metadata-test-first.md'));

assert.equal(deniedActionAuditPolicy.specGapId, 'SPEC_GAP-0043');
assert.equal(deniedActionAuditPolicy.status, 'resolved');
assert.equal(deniedActionAuditPolicy.selectedOption, 'option-1');
assert.equal(deniedActionAuditPolicy.implementation, 'metadata_only_policy');
assert.equal(deniedActionAuditPolicy.governingModule, 'M01');
assert.equal(deniedActionAuditPolicy.denyByDefault, true);
assert.equal(deniedActionAuditPolicy.uiVisibilityIsAuthorization, false);
assert.equal(deniedActionAuditPolicy.explicitPermissionRequiredForHighRiskActions, true);
assert.equal(deniedActionAuditPolicy.auditReasonRequiredForHighRiskActions, true);
assert.equal(deniedActionAuditPolicy.metadataOnly, true);
assert(deniedActionAuditPolicy.sourceArtifacts.includes('docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv'));
assert(deniedActionAuditPolicy.sourceRule.includes('deny-by-default'));
assert(deniedActionAuditPolicy.allowedPhiSafeEvidence.includes('field paths'));
assert(deniedActionAuditPolicy.forbiddenEvidenceValues.includes('raw patient identifiers'));
assert(deniedActionAuditPolicy.forbiddenEvidenceValues.includes('clinical text'));
assert(deniedActionAuditPolicy.forbiddenEvidenceValues.includes('AI output'));
assert(deniedActionAuditPolicy.forbiddenEvidenceValues.includes('RTLS coordinates'));
assert(deniedActionAuditPolicy.activationPrerequisites.includes('future audit storage and envelope policy'));
assert.equal(deniedActionAuditPolicy.authorizationEvaluatorImplemented, false);
assert.equal(deniedActionAuditPolicy.deniedActionRuntimeImplemented, false);
assert.equal(deniedActionAuditPolicy.deniedActionAuditPersistenceImplemented, false);
assert.equal(deniedActionAuditPolicy.createsAuditRecords, false);
assert.equal(deniedActionAuditPolicy.writesAuditStorage, false);
assert.equal(deniedActionAuditPolicy.callsExternalSystems, false);
assert.equal(deniedActionAuditPolicy.productBehaviorImplemented, false);

assert.equal(auditStorageEnvelopePolicy.specGapId, 'SPEC_GAP-0044');
assert.equal(auditStorageEnvelopePolicy.status, 'resolved');
assert.equal(auditStorageEnvelopePolicy.selectedOption, 'option-1');
assert.equal(auditStorageEnvelopePolicy.implementation, 'metadata_only_policy');
assert.deepEqual(auditStorageEnvelopePolicy.governingModules, ['M01', 'M04', 'M24', 'M26']);
assert.equal(auditStorageEnvelopePolicy.ownershipMetadata.length, 4);
assert.equal(auditStorageEnvelopePolicy.metadataOnly, true);
assert.equal(auditStorageEnvelopePolicy.auditPersistenceImplemented, false);
assert.equal(auditStorageEnvelopePolicy.createsAuditRecords, false);
assert.equal(auditStorageEnvelopePolicy.writesAuditStorage, false);
assert.equal(auditStorageEnvelopePolicy.projectsAuditEvents, false);
assert.equal(auditStorageEnvelopePolicy.createsEventEnvelopes, false);
assert.equal(auditStorageEnvelopePolicy.createsDeadLetters, false);
assert.equal(auditStorageEnvelopePolicy.performsDatabaseAccess, false);
assert(auditStorageEnvelopePolicy.sourceArtifacts.includes('docs/spec-gaps/SPEC_GAP-0044-audit-storage-envelope-policy.md'));
assert(auditStorageEnvelopePolicy.allowedEnvelopeFieldNames.includes('audit_event_type'));
assert(auditStorageEnvelopePolicy.allowedEnvelopeFieldNames.includes('tenant_scope_label'));
assert(auditStorageEnvelopePolicy.allowedPhiSafeEvidence.includes('policy gate IDs'));
assert(auditStorageEnvelopePolicy.forbiddenEnvelopeValues.includes('raw patient identifiers'));
assert(auditStorageEnvelopePolicy.forbiddenEnvelopeValues.includes('clinical text'));
assert(auditStorageEnvelopePolicy.forbiddenEnvelopeValues.includes('billing text'));
assert(auditStorageEnvelopePolicy.forbiddenEnvelopeValues.includes('AI output'));
assert(auditStorageEnvelopePolicy.forbiddenEnvelopeValues.includes('access tokens'));
assert(auditStorageEnvelopePolicy.forbiddenEnvelopeValues.includes('free-text notes'));
assert(auditStorageEnvelopePolicy.activationPrerequisites.includes('future audit retention and redaction policy'));
assert(auditStorageEnvelopePolicy.activationPrerequisites.includes('future healthcare safety tests'));
assert.equal(auditStorageEnvelopePolicy.productBehaviorImplemented, false);

assert.equal(auditRetentionRedactionPolicy.specGapId, 'SPEC_GAP-0045');
assert.equal(auditRetentionRedactionPolicy.status, 'resolved');
assert.equal(auditRetentionRedactionPolicy.selectedOption, 'option-1');
assert.equal(auditRetentionRedactionPolicy.implementation, 'metadata_only_policy');
assert.equal(auditRetentionRedactionPolicy.metadataOnly, true);
assert(auditRetentionRedactionPolicy.allowedPhiSafeEvidenceLabels.includes('retention class label'));
assert(auditRetentionRedactionPolicy.allowedPhiSafeEvidenceLabels.includes('redaction policy label'));
assert(auditRetentionRedactionPolicy.forbiddenSensitiveValues.includes('raw PHI'));
assert(auditRetentionRedactionPolicy.forbiddenSensitiveValues.includes('clinical text'));
assert(auditRetentionRedactionPolicy.forbiddenSensitiveValues.includes('billing text'));
assert(auditRetentionRedactionPolicy.forbiddenSensitiveValues.includes('AI output'));
assert(auditRetentionRedactionPolicy.forbiddenSensitiveValues.includes('external IDs'));
assert(auditRetentionRedactionPolicy.forbiddenSensitiveValues.includes('tokens'));
assert(auditRetentionRedactionPolicy.forbiddenSensitiveValues.includes('payload snippets'));
assert.equal(auditRetentionRedactionPolicy.retentionRuntimeImplemented, false);
assert.equal(auditRetentionRedactionPolicy.redactsLiveData, false);
assert.equal(auditRetentionRedactionPolicy.persistsAuditRecords, false);
assert.equal(auditRetentionRedactionPolicy.createsAuditRecords, false);
assert.equal(auditRetentionRedactionPolicy.performsDatabaseAccess, false);
assert.equal(auditRetentionRedactionPolicy.productBehaviorImplemented, false);

assert.equal(auditTenantIsolationIdempotencyPolicy.specGapId, 'SPEC_GAP-0046');
assert.equal(auditTenantIsolationIdempotencyPolicy.status, 'resolved');
assert.equal(auditTenantIsolationIdempotencyPolicy.selectedOption, 'option-1');
assert.equal(auditTenantIsolationIdempotencyPolicy.implementation, 'metadata_only_policy');
assert.equal(auditTenantIsolationIdempotencyPolicy.metadataOnly, true);
assert(auditTenantIsolationIdempotencyPolicy.allowedPhiSafeEvidenceLabels.includes('tenant scope label'));
assert(auditTenantIsolationIdempotencyPolicy.allowedPhiSafeEvidenceLabels.includes('idempotency key label'));
assert(auditTenantIsolationIdempotencyPolicy.allowedPhiSafeEvidenceLabels.includes('duplicate-prevention label'));
assert(auditTenantIsolationIdempotencyPolicy.forbiddenSensitiveValues.includes('tenant secrets'));
assert(auditTenantIsolationIdempotencyPolicy.forbiddenSensitiveValues.includes('raw patient identifiers'));
assert(auditTenantIsolationIdempotencyPolicy.forbiddenSensitiveValues.includes('tokens'));
assert.equal(auditTenantIsolationIdempotencyPolicy.createsTenantPartitions, false);
assert.equal(auditTenantIsolationIdempotencyPolicy.createsIdempotencyStores, false);
assert.equal(auditTenantIsolationIdempotencyPolicy.deduplicatesRuntimeRequests, false);
assert.equal(auditTenantIsolationIdempotencyPolicy.writesAuditStorage, false);
assert.equal(auditTenantIsolationIdempotencyPolicy.performsDatabaseAccess, false);
assert.equal(auditTenantIsolationIdempotencyPolicy.productBehaviorImplemented, false);

assert.equal(auditReplayDeadLetterPolicy.specGapId, 'SPEC_GAP-0047');
assert.equal(auditReplayDeadLetterPolicy.status, 'resolved');
assert.equal(auditReplayDeadLetterPolicy.selectedOption, 'option-1');
assert.equal(auditReplayDeadLetterPolicy.implementation, 'metadata_only_policy');
assert.equal(auditReplayDeadLetterPolicy.metadataOnly, true);
assert(auditReplayDeadLetterPolicy.allowedPhiSafeEvidenceLabels.includes('replay intent label'));
assert(auditReplayDeadLetterPolicy.allowedPhiSafeEvidenceLabels.includes('dead-letter reason label'));
assert(auditReplayDeadLetterPolicy.allowedPhiSafeEvidenceLabels.includes('validation failure category'));
assert(auditReplayDeadLetterPolicy.forbiddenSensitiveValues.includes('raw payloads'));
assert(auditReplayDeadLetterPolicy.forbiddenSensitiveValues.includes('payload snippets'));
assert(auditReplayDeadLetterPolicy.forbiddenSensitiveValues.includes('RTLS coordinates'));
assert.equal(auditReplayDeadLetterPolicy.createsDeadLetterRecords, false);
assert.equal(auditReplayDeadLetterPolicy.createsReplayJobs, false);
assert.equal(auditReplayDeadLetterPolicy.replaysEvents, false);
assert.equal(auditReplayDeadLetterPolicy.createsEventEnvelopes, false);
assert.equal(auditReplayDeadLetterPolicy.projectsAuditEvents, false);
assert.equal(auditReplayDeadLetterPolicy.runsMigrationAdapters, false);
assert.equal(auditReplayDeadLetterPolicy.handlesEvents, false);
assert.equal(auditReplayDeadLetterPolicy.productBehaviorImplemented, false);

assert.equal(breakGlassAuditPolicy.specGapId, 'SPEC_GAP-0048');
assert.equal(breakGlassAuditPolicy.status, 'resolved');
assert.equal(breakGlassAuditPolicy.selectedOption, 'option-1');
assert.equal(breakGlassAuditPolicy.implementation, 'metadata_only_policy');
assert.equal(breakGlassAuditPolicy.metadataOnly, true);
assert(breakGlassAuditPolicy.allowedPhiSafeEvidenceLabels.includes('role label'));
assert(breakGlassAuditPolicy.allowedPhiSafeEvidenceLabels.includes('reason-code label'));
assert(breakGlassAuditPolicy.allowedPhiSafeEvidenceLabels.includes('closure requirement label'));
assert(breakGlassAuditPolicy.forbiddenSensitiveValues.includes('free-text reason details'));
assert.equal(breakGlassAuditPolicy.opensBreakGlassSessions, false);
assert.equal(breakGlassAuditPolicy.closesBreakGlassSessions, false);
assert.equal(breakGlassAuditPolicy.evaluatesAccess, false);
assert.equal(breakGlassAuditPolicy.authorizesActions, false);
assert.equal(breakGlassAuditPolicy.persistsAuditRecords, false);
assert.equal(breakGlassAuditPolicy.callsIdentitySystems, false);
assert.equal(breakGlassAuditPolicy.productBehaviorImplemented, false);

assert.equal(consentDecisionPolicy.specGapId, 'SPEC_GAP-0049');
assert.equal(consentDecisionPolicy.status, 'resolved');
assert.equal(consentDecisionPolicy.selectedOption, 'option-1');
assert.equal(consentDecisionPolicy.implementation, 'metadata_only_policy');
assert.equal(consentDecisionPolicy.metadataOnly, true);
assert(consentDecisionPolicy.allowedPhiSafeEvidenceLabels.includes('consent source label'));
assert(consentDecisionPolicy.allowedPhiSafeEvidenceLabels.includes('consent state label'));
assert(consentDecisionPolicy.allowedPhiSafeEvidenceLabels.includes('privacy workflow label'));
assert(consentDecisionPolicy.forbiddenSensitiveValues.includes('caregiver identifiers'));
assert(consentDecisionPolicy.forbiddenSensitiveValues.includes('free-text consent notes'));
assert.equal(consentDecisionPolicy.evaluatesConsent, false);
assert.equal(consentDecisionPolicy.grantsCaregiverAccess, false);
assert.equal(consentDecisionPolicy.blocksCare, false);
assert.equal(consentDecisionPolicy.persistsConsentRecords, false);
assert.equal(consentDecisionPolicy.callsApis, false);
assert.equal(consentDecisionPolicy.enforcesAuthorization, false);
assert.equal(consentDecisionPolicy.productBehaviorImplemented, false);

assert.equal(rbacAuditHealthcareSafetyTestPolicy.specGapId, 'SPEC_GAP-0050');
assert.equal(rbacAuditHealthcareSafetyTestPolicy.status, 'resolved');
assert.equal(rbacAuditHealthcareSafetyTestPolicy.selectedOption, 'option-1');
assert.equal(rbacAuditHealthcareSafetyTestPolicy.implementation, 'metadata_only_policy');
assert.equal(rbacAuditHealthcareSafetyTestPolicy.metadataOnly, true);
assert(rbacAuditHealthcareSafetyTestPolicy.requiredAcceptanceCategories.includes('clinical safety'));
assert(rbacAuditHealthcareSafetyTestPolicy.requiredAcceptanceCategories.includes('billing safety'));
assert(rbacAuditHealthcareSafetyTestPolicy.requiredAcceptanceCategories.includes('infection-control safety'));
assert(rbacAuditHealthcareSafetyTestPolicy.requiredAcceptanceCategories.includes('AI safety'));
assert(rbacAuditHealthcareSafetyTestPolicy.requiredAcceptanceCategories.includes('privacy'));
assert(rbacAuditHealthcareSafetyTestPolicy.requiredAcceptanceCategories.includes('writeback'));
assert(rbacAuditHealthcareSafetyTestPolicy.requiredAcceptanceCategories.includes('break-glass'));
assert(rbacAuditHealthcareSafetyTestPolicy.requiredAcceptanceCategories.includes('consent'));
assert(rbacAuditHealthcareSafetyTestPolicy.requiredAcceptanceCategories.includes('denied-action'));
assert(rbacAuditHealthcareSafetyTestPolicy.requiredAcceptanceCategories.includes('audit-retention'));
assert.equal(rbacAuditHealthcareSafetyTestPolicy.executesHealthcareSafetyTests, false);
assert.equal(rbacAuditHealthcareSafetyTestPolicy.implementsRuntimeBehavior, false);
assert.equal(rbacAuditHealthcareSafetyTestPolicy.implementsRbacAbacEnforcement, false);
assert.equal(rbacAuditHealthcareSafetyTestPolicy.persistsAuditRecords, false);
assert.equal(rbacAuditHealthcareSafetyTestPolicy.productBehaviorImplemented, false);

assert.equal(rbacAbacEvaluationContract.specGapId, 'SPEC_GAP-0051');
assert.equal(rbacAbacEvaluationContract.status, 'resolved');
assert.equal(rbacAbacEvaluationContract.selectedOption, 'option-1');
assert.equal(rbacAbacEvaluationContract.implementation, 'side_effect_free_contract_helper');
assert.equal(rbacAbacEvaluationContract.helperName, 'previewRbacAbacEvaluation');
assert.equal(rbacAbacEvaluationContract.sideEffectFree, true);
assert.equal(rbacAbacEvaluationContract.nonAuthoritative, true);
assert.equal(rbacAbacEvaluationContract.metadataOnlyOutput, true);
assert(rbacAbacEvaluationContract.allowedDecisionPreviews.includes('allowed'));
assert(rbacAbacEvaluationContract.allowedDecisionPreviews.includes('denied'));
assert(rbacAbacEvaluationContract.allowedDecisionPreviews.includes('missing_permission'));
assert(rbacAbacEvaluationContract.allowedDecisionPreviews.includes('missing_context'));
assert(rbacAbacEvaluationContract.allowedDecisionPreviews.includes('break_glass_required'));
assert(rbacAbacEvaluationContract.allowedDecisionPreviews.includes('consent_required'));
assert(rbacAbacEvaluationContract.allowedDecisionPreviews.includes('future_policy_required'));
assert(rbacAbacEvaluationContract.allowedContextLabels.includes('tenant_scope_label'));
assert(rbacAbacEvaluationContract.forbiddenSensitiveValues.includes('raw PHI'));
assert(rbacAbacEvaluationContract.forbiddenSensitiveValues.includes('clinical text'));
assert(rbacAbacEvaluationContract.forbiddenSensitiveValues.includes('billing text'));
assert(rbacAbacEvaluationContract.forbiddenSensitiveValues.includes('AI output'));
assert(rbacAbacEvaluationContract.forbiddenSensitiveValues.includes('external IDs'));
assert(rbacAbacEvaluationContract.forbiddenSensitiveValues.includes('tokens'));
assert(rbacAbacEvaluationContract.forbiddenSensitiveValues.includes('payload snippets'));
assert.equal(rbacAbacEvaluationContract.enforcesRbacAbac, false);
assert.equal(rbacAbacEvaluationContract.authorizesActions, false);
assert.equal(rbacAbacEvaluationContract.deniesRealActions, false);
assert.equal(rbacAbacEvaluationContract.opensBreakGlassSessions, false);
assert.equal(rbacAbacEvaluationContract.evaluatesRealConsent, false);
assert.equal(rbacAbacEvaluationContract.persistsAuditRecords, false);
assert.equal(rbacAbacEvaluationContract.createsDeniedActionAuditRecords, false);
assert.equal(rbacAbacEvaluationContract.performsDatabaseAccess, false);
assert.equal(rbacAbacEvaluationContract.callsIdentitySystems, false);
assert.equal(rbacAbacEvaluationContract.callsApis, false);
assert.equal(rbacAbacEvaluationContract.implementsWorkflowRouting, false);
assert.equal(rbacAbacEvaluationContract.performsWriteback, false);
assert.equal(rbacAbacEvaluationContract.productBehaviorImplemented, false);

const allowedPreview = previewRbacAbacEvaluation({
  role: 'Owner Autonomous NP',
  moduleId: 'M07',
  permission: 'read',
  contextLabels: ['tenant_scope_label']
});
assert.equal(allowedPreview.decisionPreview, 'allowed');
assert.equal(allowedPreview.nonAuthoritative, true);
assert.equal(allowedPreview.sideEffectFree, true);
assert.equal(allowedPreview.metadataOnlyOutput, true);
assert.equal(allowedPreview.evidence.roleLabel, 'Owner Autonomous NP');
assert.equal(allowedPreview.evidence.moduleId, 'M07');
assert.equal(allowedPreview.evidence.permissionLabel, 'read');
assert.deepEqual(allowedPreview.evidence.missingContextLabels, []);
assert(allowedPreview.reasonCodes.includes('STATIC_PERMISSION_PRESENT'));

const deniedPreview = previewRbacAbacEvaluation({
  role: 'MA',
  moduleId: 'M07',
  permission: 'configure',
  contextLabels: ['tenant_scope_label']
});
assert.equal(deniedPreview.decisionPreview, 'denied');
assert(deniedPreview.reasonCodes.includes('STATIC_PERMISSION_NOT_GRANTED'));
assert.equal(deniedPreview.safety.deniesRealActions, false);

const unknownPermissionPreview = previewRbacAbacEvaluation({
  role: 'Owner Autonomous NP',
  moduleId: 'M07',
  permission: 'patient-name-12345',
  contextLabels: ['tenant_scope_label']
});
assert.equal(unknownPermissionPreview.decisionPreview, 'missing_permission');
assert.equal(unknownPermissionPreview.evidence.permissionLabel, 'unknown_permission');
assert(JSON.stringify(unknownPermissionPreview).includes('patient-name-12345') === false);

const unknownRolePreview = previewRbacAbacEvaluation({
  role: 'Jane Doe MRN 12345',
  moduleId: 'M07',
  permission: 'read',
  contextLabels: ['tenant_scope_label']
});
assert.equal(unknownRolePreview.decisionPreview, 'future_policy_required');
assert.equal(unknownRolePreview.evidence.roleLabel, 'unknown_role');
assert(JSON.stringify(unknownRolePreview).includes('Jane Doe') === false);
assert(JSON.stringify(unknownRolePreview).includes('12345') === false);

const missingModulePreview = previewRbacAbacEvaluation({
  role: 'Owner Autonomous NP',
  permission: 'read',
  contextLabels: ['tenant_scope_label']
});
assert.equal(missingModulePreview.decisionPreview, 'missing_context');
assert.equal(missingModulePreview.evidence.moduleId, 'missing_module_id');
assert(missingModulePreview.reasonCodes.includes('MODULE_ID_MISSING'));

const missingContextPreview = previewRbacAbacEvaluation({
  role: 'Owner Autonomous NP',
  moduleId: 'M07',
  permission: 'writeback',
  contextLabels: ['tenant_scope_label']
});
assert.equal(missingContextPreview.decisionPreview, 'missing_context');
assert(missingContextPreview.evidence.missingContextLabels.includes('policy_gate_id'));
assert(missingContextPreview.evidence.missingContextLabels.includes('safety_classification_label'));
assert(JSON.stringify(missingContextPreview).includes('clinical note') === false);

const breakGlassPreview = previewRbacAbacEvaluation({
  role: 'Owner Autonomous NP',
  moduleId: 'M01',
  permission: 'read',
  contextLabels: ['tenant_scope_label'],
  breakGlassRequired: true
});
assert.equal(breakGlassPreview.decisionPreview, 'break_glass_required');
assert(breakGlassPreview.reasonCodes.includes('BREAK_GLASS_REQUIRED'));
assert.equal(breakGlassPreview.safety.opensBreakGlassSessions, false);

const consentPreview = previewRbacAbacEvaluation({
  role: 'Owner Autonomous NP',
  moduleId: 'M01',
  permission: 'read',
  contextLabels: ['tenant_scope_label'],
  consentRequired: true
});
assert.equal(consentPreview.decisionPreview, 'consent_required');
assert(consentPreview.reasonCodes.includes('CONSENT_REQUIRED'));
assert.equal(consentPreview.safety.evaluatesRealConsent, false);

const noisyPreview = previewRbacAbacEvaluation({
  role: 'Owner Autonomous NP',
  moduleId: 'M07',
  permission: 'read',
  contextLabels: ['tenant_scope_label', 'clinical note with patient identifier', 'access_token_secret']
});
assert.equal(noisyPreview.decisionPreview, 'allowed');
assert.deepEqual(noisyPreview.evidence.acceptedContextLabels, ['tenant_scope_label']);
assert(JSON.stringify(noisyPreview).includes('clinical note') === false);
assert(JSON.stringify(noisyPreview).includes('access_token_secret') === false);

assert.equal(auditEnvelopePreviewContract.specGapId, 'SPEC_GAP-0052');
assert.equal(auditEnvelopePreviewContract.status, 'resolved');
assert.equal(auditEnvelopePreviewContract.selectedOption, 'option-1');
assert.equal(auditEnvelopePreviewContract.implementation, 'side_effect_free_contract_helper');
assert.equal(auditEnvelopePreviewContract.helperName, 'buildAuditEnvelopePreview');
assert.equal(auditEnvelopePreviewContract.sideEffectFree, true);
assert.equal(auditEnvelopePreviewContract.nonPersistent, true);
assert(auditEnvelopePreviewContract.allowedAuditEventTypeLabels.includes('authorization.preview'));
assert(auditEnvelopePreviewContract.allowedDecisionCodeLabels.includes('denied'));
assert(auditEnvelopePreviewContract.forbiddenSensitiveValues.includes('raw PHI'));
assert(auditEnvelopePreviewContract.forbiddenSensitiveValues.includes('payload snippets'));
assert.equal(auditEnvelopePreviewContract.createsAuditRecords, false);
assert.equal(auditEnvelopePreviewContract.persistsAuditRecords, false);
assert.equal(auditEnvelopePreviewContract.writesAuditStorage, false);
assert.equal(auditEnvelopePreviewContract.performsDatabaseAccess, false);
assert.equal(auditEnvelopePreviewContract.productBehaviorImplemented, false);

const auditEnvelopePreview = buildAuditEnvelopePreview({
  auditEventType: 'authorization.preview',
  moduleId: 'M01',
  sourceArtifact: 'docs/spec-gaps/SPEC_GAP-0052-audit-envelope-side-effect-free-preview-contract.md',
  policyGateId: 'AUDIT_ENVELOPE_PREVIEW_CONTRACT',
  actorRole: 'Owner Autonomous NP',
  permissionName: 'read',
  actionCategory: 'read',
  decisionCode: 'allowed',
  reasonCode: 'STATIC_PERMISSION_PRESENT',
  correlationLabel: 'correlation-label-only',
  tenantScopeLabel: 'tenant-label-only',
  safetyClassification: 'privacy_sensitive'
});
assert.equal(auditEnvelopePreview.specGapId, 'SPEC_GAP-0052');
assert.equal(auditEnvelopePreview.sideEffectFree, true);
assert.equal(auditEnvelopePreview.nonPersistent, true);
assert.equal(auditEnvelopePreview.envelopePreview.auditEventType, 'authorization.preview');
assert.equal(auditEnvelopePreview.envelopePreview.moduleId, 'M01');
assert.equal(auditEnvelopePreview.envelopePreview.actorRole, 'Owner Autonomous NP');
assert.equal(auditEnvelopePreview.envelopePreview.permissionName, 'read');
assert.deepEqual(auditEnvelopePreview.missingRequiredFieldLabels, []);
assert.equal(auditEnvelopePreview.safety.createsAuditRecords, false);
assert.equal(auditEnvelopePreview.safety.persistsAuditRecords, false);

const noisyAuditEnvelopePreview = buildAuditEnvelopePreview({
  auditEventType: 'clinical note about patient Jane Doe',
  moduleId: 'MRN-12345',
  sourceArtifact: 'secret/path/with/token',
  policyGateId: 'tokenized-policy',
  actorRole: 'Jane Doe',
  permissionName: 'authorization number 123',
  actionCategory: 'billing narrative',
  decisionCode: 'diagnosis text',
  reasonCode: 'free text reason',
  correlationLabel: 'contains raw patient id',
  tenantScopeLabel: 'contains external id',
  safetyClassification: 'clinical note'
});
assert.equal(noisyAuditEnvelopePreview.envelopePreview.auditEventType, 'unknown_audit_event_type');
assert.equal(noisyAuditEnvelopePreview.envelopePreview.moduleId, 'unknown_module');
assert.equal(noisyAuditEnvelopePreview.envelopePreview.sourceArtifact, 'unknown_source_artifact');
assert.equal(noisyAuditEnvelopePreview.envelopePreview.policyGateId, 'unknown_policy_gate');
assert.equal(noisyAuditEnvelopePreview.envelopePreview.actorRole, 'unknown_role');
assert.equal(noisyAuditEnvelopePreview.envelopePreview.permissionName, 'unknown_permission');
assert.equal(noisyAuditEnvelopePreview.envelopePreview.actionCategory, 'unknown_action_category');
assert.equal(noisyAuditEnvelopePreview.envelopePreview.decisionCode, 'unknown_decision_code');
assert(JSON.stringify(noisyAuditEnvelopePreview).includes('Jane Doe') === false);
assert(JSON.stringify(noisyAuditEnvelopePreview).includes('MRN-12345') === false);
assert(JSON.stringify(noisyAuditEnvelopePreview).includes('clinical note about patient') === false);
assert(JSON.stringify(noisyAuditEnvelopePreview).includes('secret/path') === false);

assert.equal(auditPersistenceActivationPlan.specGapId, 'SPEC_GAP-0053');
assert.equal(auditPersistenceActivationPlan.status, 'resolved');
assert.equal(auditPersistenceActivationPlan.selectedOption, 'option-1');
assert.equal(auditPersistenceActivationPlan.implementation, 'metadata_only_activation_plan');
assert.equal(auditPersistenceActivationPlan.metadataOnly, true);
assert(auditPersistenceActivationPlan.requiredFutureDecisions.includes('storage technology selection'));
assert(auditPersistenceActivationPlan.requiredFutureDecisions.includes('healthcare safety test execution'));
assert.equal(auditPersistenceActivationPlan.createsAuditRecords, false);
assert.equal(auditPersistenceActivationPlan.persistsAuditRecords, false);
assert.equal(auditPersistenceActivationPlan.writesAuditStorage, false);
assert.equal(auditPersistenceActivationPlan.createsDatabaseMigrations, false);
assert.equal(auditPersistenceActivationPlan.performsDatabaseAccess, false);
assert.equal(auditPersistenceActivationPlan.productBehaviorImplemented, false);

assert.equal(apiRuntimeBoundaryPolicy.specGapId, 'SPEC_GAP-0054');
assert.equal(apiRuntimeBoundaryPolicy.status, 'resolved');
assert.equal(apiRuntimeBoundaryPolicy.selectedOption, 'option-1');
assert.equal(apiRuntimeBoundaryPolicy.implementation, 'metadata_only_runtime_boundary_policy');
assert.equal(apiRuntimeBoundaryPolicy.metadataOnly, true);
assert.equal(apiRuntimeBoundaryPolicy.runtimeDependencyPolicy, 'no_runtime_dependencies_installed_in_this_tranche');
assert.equal(apiRuntimeBoundaryPolicy.startsApiServers, false);
assert.equal(apiRuntimeBoundaryPolicy.registersEndpointHandlers, false);
assert.equal(apiRuntimeBoundaryPolicy.validatesLiveRequests, false);
assert.equal(apiRuntimeBoundaryPolicy.serializesRuntimeResponses, false);
assert.equal(apiRuntimeBoundaryPolicy.enforcesAuthorization, false);
assert.equal(apiRuntimeBoundaryPolicy.createsAuditRecords, false);
assert.equal(apiRuntimeBoundaryPolicy.performsDatabaseAccess, false);
assert.equal(apiRuntimeBoundaryPolicy.productBehaviorImplemented, false);

assert.equal(apiClientTransportPolicy.specGapId, 'SPEC_GAP-0062');
assert.equal(apiClientTransportPolicy.status, 'resolved');
assert.equal(apiClientTransportPolicy.transportRuntimeImplemented, false);
assert.equal(apiClientTransportPolicy.authInjectionImplemented, false);
assert.equal(apiClientTransportPolicy.retryRuntimeImplemented, false);
assert.equal(apiClientTransportPolicy.idempotencyRuntimeImplemented, false);
assert.equal(apiClientTransportPolicy.performsHttpRequests, false);
assert.equal(apiClientTransportPolicy.productBehaviorImplemented, false);

assert.equal(referenceClinicFixtureFieldAllowlist.specGapId, 'SPEC_GAP-0069');
assert.equal(referenceClinicFixtureFieldAllowlist.status, 'resolved');
assert.equal(referenceClinicFixtureFieldAllowlist.createsPatientFixtures, false);
assert.equal(referenceClinicFixtureFieldAllowlist.persistsFixtures, false);

assert.equal(syntheticFixturePrivacyHygieneGate.specGapId, 'SPEC_GAP-0071');
assert.equal(syntheticFixturePrivacyHygieneGate.status, 'resolved');
assert.equal(syntheticFixturePrivacyHygieneGate.createsPatientFixtures, false);
assert.equal(syntheticFixturePrivacyHygieneGate.persistsFixtures, false);

assert.equal(azureDeploymentIdentityBoundaryPolicy.specGapId, 'SPEC_GAP-0072');
assert.equal(azureDeploymentIdentityBoundaryPolicy.status, 'resolved');
assert.equal(azureDeploymentIdentityBoundaryPolicy.metadataOnly, true);
assert.equal(azureDeploymentIdentityBoundaryPolicy.provisionsAzureResources, false);
assert.equal(azureDeploymentIdentityBoundaryPolicy.storesSecrets, false);

assert.equal(azureScaffoldSkeletonValidation.specGapId, 'SPEC_GAP-0073');
assert.equal(azureScaffoldSkeletonValidation.status, 'resolved');
assert.equal(azureScaffoldSkeletonValidation.provisionsAzureResources, false);
assert.equal(azureScaffoldSkeletonValidation.storesSecrets, false);

assert.equal(nextStaticShellExpansionReadiness.specGapId, 'SPEC_GAP-0074');
assert.equal(nextStaticShellExpansionReadiness.status, 'resolved');
assert.deepEqual(nextStaticShellExpansionReadiness.selectedFutureModuleTranche, ['M05', 'M06', 'M09', 'M10', 'M12']);
assert.equal(nextStaticShellExpansionReadiness.implementsRoutes, false);
assert.equal(nextStaticShellExpansionReadiness.implementsScreens, false);
assert.equal(nextStaticShellExpansionReadiness.productBehaviorImplemented, false);

assert.equal(runtimeGovernanceCandidateTranches.length, 8);
assert(runtimeGovernanceCandidateTranches.some((tranche) => tranche.trancheId === 'EVENT_RUNTIME_POLICY'));
assert(runtimeGovernanceCandidateTranches.some((tranche) => tranche.trancheId === 'RBAC_ABAC_ENFORCEMENT'));
assert(runtimeGovernanceCandidateTranches.some((tranche) => tranche.trancheId === 'AUDIT_PERSISTENCE'));
assert(runtimeGovernanceCandidateTranches.some((tranche) => tranche.trancheId === 'EXECUTABLE_API_RUNTIME_SHELL'));
assert(runtimeGovernanceCandidateTranches.some((tranche) => tranche.trancheId === 'EXECUTABLE_API_CLIENT'));
assert(runtimeGovernanceCandidateTranches.some((tranche) => tranche.trancheId === 'SYNTHETIC_FIXTURE_EXPANSION'));
assert(runtimeGovernanceCandidateTranches.some((tranche) => tranche.trancheId === 'AZURE_SCAFFOLD'));
assert(runtimeGovernanceCandidateTranches.some((tranche) => tranche.trancheId === 'BROADER_STATIC_SHELL_EXPANSION'));

for (const tranche of runtimeGovernanceCandidateTranches) {
  assert(tranche.prerequisiteGateIds.length > 0);
  assert(tranche.forbiddenUntilActivated.length > 0);
}

assert.equal(runtimeGovernanceReadinessGates.length, 33);
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SOURCE_INDEX_ZERO_GAPS')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'CONTRACTS_PRODUCT_BEHAVIOR_DISABLED')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'EVENT_RUNTIME_METADATA_ONLY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'EVENT_RUNTIME_SIDE_EFFECTS_DISABLED')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'DENIED_ACTION_AUDIT_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'AUDIT_STORAGE_ENVELOPE_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'AUDIT_RETENTION_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SENSITIVE_PAYLOAD_REDACTION_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'AUDIT_TENANT_ISOLATION_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'AUDIT_IDEMPOTENCY_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'AUDIT_REPLAY_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'AUDIT_DEAD_LETTER_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'BREAK_GLASS_AUDIT_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'CONSENT_DECISION_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'HEALTHCARE_SAFETY_TESTS')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'RBAC_ABAC_EVALUATION_CONTRACT')?.status, 'passing_side_effect_free_contract');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'AUDIT_ENVELOPE_PREVIEW_CONTRACT')?.status, 'passing_side_effect_free_contract');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'AUDIT_PERSISTENCE_ACTIVATION_PLAN')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'API_RUNTIME_DEPENDENCY_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'REQUEST_VALIDATION_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'RESPONSE_ENVELOPE_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'AUTH_AUDIT_IDEMPOTENCY_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'API_CLIENT_TRANSPORT_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'AUTH_INJECTION_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'RETRY_IDEMPOTENCY_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'ENVELOPE_PARSING_POLICY')?.status, 'passing_side_effect_free_contract');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SOURCE_BACKED_SCENARIO_FIELDS')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SYNTHETIC_DATA_PRIVACY_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'FIXTURE_TRACEABILITY_TESTS')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'AZURE_IDENTITY_BOUNDARY_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'DEPLOYMENT_ENVIRONMENT_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SECRET_MANAGEMENT_POLICY')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'MODULE_TRANCHE_SELECTION')?.status, 'passing_current_metadata');

assert.equal(runtimeGovernanceContract.specGapId, 'SPEC_GAP-0042');
assert.equal(runtimeGovernanceContract.staticMetadataOnly, true);
assert.equal(runtimeGovernanceContract.productBehaviorImplemented, false);
assert.equal(runtimeGovernanceContract.candidateTrancheCount, 8);
assert.equal(runtimeGovernanceContract.readinessGateCount, 33);
assert.equal(runtimeGovernanceContract.passingMetadataGateCount, 30);
assert.equal(runtimeGovernanceContract.passingSideEffectFreeContractGateCount, 3);
assert.equal(runtimeGovernanceContract.futureDecisionGateCount, 0);
assert.equal(runtimeGovernanceContract.eventRuntimeCurrentPhase, 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING');
assert.equal(runtimeGovernanceContract.deniedActionAuditPolicy.specGapId, 'SPEC_GAP-0043');
assert.equal(runtimeGovernanceContract.deniedActionAuditPolicy.metadataOnly, true);
assert.equal(runtimeGovernanceContract.auditStorageEnvelopePolicy.specGapId, 'SPEC_GAP-0044');
assert.equal(runtimeGovernanceContract.auditStorageEnvelopePolicy.metadataOnly, true);
assert.equal(runtimeGovernanceContract.auditRetentionRedactionPolicy.specGapId, 'SPEC_GAP-0045');
assert.equal(runtimeGovernanceContract.auditTenantIsolationIdempotencyPolicy.specGapId, 'SPEC_GAP-0046');
assert.equal(runtimeGovernanceContract.auditReplayDeadLetterPolicy.specGapId, 'SPEC_GAP-0047');
assert.equal(runtimeGovernanceContract.breakGlassAuditPolicy.specGapId, 'SPEC_GAP-0048');
assert.equal(runtimeGovernanceContract.consentDecisionPolicy.specGapId, 'SPEC_GAP-0049');
assert.equal(runtimeGovernanceContract.rbacAuditHealthcareSafetyTestPolicy.specGapId, 'SPEC_GAP-0050');
assert.equal(runtimeGovernanceContract.rbacAbacEvaluationContract.specGapId, 'SPEC_GAP-0051');
assert.equal(runtimeGovernanceContract.auditEnvelopePreviewContract.specGapId, 'SPEC_GAP-0052');
assert.equal(runtimeGovernanceContract.auditPersistenceActivationPlan.specGapId, 'SPEC_GAP-0053');
assert.equal(runtimeGovernanceContract.apiRuntimeBoundaryPolicy.specGapId, 'SPEC_GAP-0054');
assert.equal(runtimeGovernanceContract.apiClientTransportPolicy.specGapId, 'SPEC_GAP-0062');
assert.equal(runtimeGovernanceContract.referenceClinicFixtureFieldAllowlist.specGapId, 'SPEC_GAP-0069');
assert.equal(runtimeGovernanceContract.syntheticFixturePrivacyHygieneGate.specGapId, 'SPEC_GAP-0071');
assert.equal(runtimeGovernanceContract.azureDeploymentIdentityBoundaryPolicy.specGapId, 'SPEC_GAP-0072');
assert.equal(runtimeGovernanceContract.azureScaffoldSkeletonValidation.specGapId, 'SPEC_GAP-0073');
assert.equal(runtimeGovernanceContract.nextStaticShellExpansionReadiness.specGapId, 'SPEC_GAP-0074');

for (const exportName of runtimeGovernanceForbiddenExports) {
  assert.equal(exportName in runtimeGovernanceExports, false, `${exportName} must not be exported by @aura/runtime-governance`);
}

assert.equal(runtimeGovernanceSafety.syntheticDataOnly, true);
for (const [key, value] of Object.entries(runtimeGovernanceSafety)) {
  if (key === 'syntheticDataOnly') continue;
  assert.equal(value, false, `${key} must remain false`);
}

const validation = validateRuntimeGovernanceReadiness();
assert.equal(validation.ok, true);
assert.deepEqual(validation.errors, []);

const report = buildRuntimeGovernanceReport();
assert.equal(report.sourceHealth.generatedSpecGaps, 0);
assert.equal(report.sourceHealth.productBehaviorImplemented, false);
assert.equal(report.decision.specGapId, 'SPEC_GAP-0042');
assert.equal(report.deniedActionAuditPolicy.specGapId, 'SPEC_GAP-0043');
assert.equal(report.deniedActionAuditPolicy.authorizationEvaluatorImplemented, false);
assert.equal(report.auditStorageEnvelopePolicy.specGapId, 'SPEC_GAP-0044');
assert.equal(report.auditStorageEnvelopePolicy.auditPersistenceImplemented, false);
assert.equal(report.auditRetentionRedactionPolicy.specGapId, 'SPEC_GAP-0045');
assert.equal(report.auditRetentionRedactionPolicy.redactsLiveData, false);
assert.equal(report.auditTenantIsolationIdempotencyPolicy.specGapId, 'SPEC_GAP-0046');
assert.equal(report.auditTenantIsolationIdempotencyPolicy.deduplicatesRuntimeRequests, false);
assert.equal(report.auditReplayDeadLetterPolicy.specGapId, 'SPEC_GAP-0047');
assert.equal(report.auditReplayDeadLetterPolicy.createsDeadLetterRecords, false);
assert.equal(report.breakGlassAuditPolicy.specGapId, 'SPEC_GAP-0048');
assert.equal(report.breakGlassAuditPolicy.opensBreakGlassSessions, false);
assert.equal(report.consentDecisionPolicy.specGapId, 'SPEC_GAP-0049');
assert.equal(report.consentDecisionPolicy.evaluatesConsent, false);
assert.equal(report.rbacAuditHealthcareSafetyTestPolicy.specGapId, 'SPEC_GAP-0050');
assert.equal(report.rbacAuditHealthcareSafetyTestPolicy.executesHealthcareSafetyTests, false);
assert.equal(report.rbacAbacEvaluationContract.specGapId, 'SPEC_GAP-0051');
assert.equal(report.rbacAbacEvaluationContract.enforcesRbacAbac, false);
assert.equal(report.rbacAbacEvaluationContract.authorizesActions, false);
assert.equal(report.rbacAbacEvaluationContract.deniesRealActions, false);
assert.equal(report.auditEnvelopePreviewContract.specGapId, 'SPEC_GAP-0052');
assert.equal(report.auditEnvelopePreviewContract.persistsAuditRecords, false);
assert.equal(report.auditPersistenceActivationPlan.specGapId, 'SPEC_GAP-0053');
assert.equal(report.auditPersistenceActivationPlan.createsDatabaseMigrations, false);
assert.equal(report.apiRuntimeBoundaryPolicy.specGapId, 'SPEC_GAP-0054');
assert.equal(report.apiRuntimeBoundaryPolicy.startsApiServers, false);
assert.equal(report.apiClientTransportPolicy.specGapId, 'SPEC_GAP-0062');
assert.equal(report.apiClientTransportPolicy.performsHttpRequests, false);
assert.equal(report.syntheticFixturePrivacyHygieneGate.specGapId, 'SPEC_GAP-0071');
assert.equal(report.syntheticFixturePrivacyHygieneGate.persistsFixtures, false);
assert.equal(report.azureDeploymentIdentityBoundaryPolicy.specGapId, 'SPEC_GAP-0072');
assert.equal(report.azureDeploymentIdentityBoundaryPolicy.provisionsAzureResources, false);
assert.equal(report.nextStaticShellExpansionReadiness.specGapId, 'SPEC_GAP-0074');
assert.equal(report.nextStaticShellExpansionReadiness.implementsRoutes, false);
assert.equal(report.eventRuntimePlanning.currentPhase, 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING');
assert.equal(report.eventRuntimePlanning.productBehaviorImplemented, false);
assert.equal(report.eventRuntimePlanning.executableEventRuntimeRequiresFutureSpecGapDecision, true);

console.log('AURA runtime-governance metadata smoke checks passed');
