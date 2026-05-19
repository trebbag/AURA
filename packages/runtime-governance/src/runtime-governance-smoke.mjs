import assert from 'node:assert/strict';

import * as runtimeGovernanceExports from './index.mjs';
import {
  auditReplayDeadLetterPolicy,
  auditEvidencePreviewValidatorContract,
  auditEnvelopePreviewContract,
  auditPersistenceActivationPlan,
  auditRetentionRedactionPolicy,
  auditStorageEnvelopePolicy,
  auditTenantIsolationIdempotencyPolicy,
  apiRuntimeActivationBlockerPolicy,
  apiClientTransportPolicy,
  apiRuntimeBoundaryPolicy,
  azureDeploymentIdentityBoundaryPolicy,
  azureScaffoldSkeletonValidation,
  backlogTraceabilityCoverageMatrix,
  auditEvidenceLabelCoverageMatrix,
  breakGlassAuditPolicy,
  breakGlassDeniedActionReviewConsistency,
  buildCrossRuntimeDecisionDossierReport,
  buildReviewReadinessReport,
  buildRuntimeActivationPrerequisiteReport,
  buildAuditEnvelopePreview,
  buildRuntimeGovernanceReport,
  buildPostSpree277ReadinessReport,
  buildPostSpree327ReviewPackagingReport,
  buildStaticQaReleaseReadinessReport,
  ciSecurityEvidencePackV2,
  ciSecurityEvidencePolicies,
  ciSecurityReadinessEvidence,
  ciReleaseSecurityReadinessMatrix,
  commercialStaticReadinessEvidencePack,
  commercialReviewCheckpointPackage,
  consentDecisionPolicy,
  consentDeniedActionTraceConsistency,
  contractProvenanceManifest,
  crossRuntimeActivationDecisionDossier,
  crossRuntimeDecisionDossierPolicies,
  crossRuntimeDecisionDossierPoliciesByCategory,
  crossRuntimeDecisionDossierPoliciesBySpecGapId,
  crossRuntimeForbiddenExportScan,
  databaseObjectCoverageMatrix,
  deniedActionAuditPolicy,
  deniedActionAuditPreviewCompositionContract,
  deniedActionReasonCodeCatalog,
  deniedActionRoleScreenCoverageMatrix,
  deniedActionTraceConsistencyContract,
  eventContractCoverageMatrix,
  eventWorkflowActivationBlockerPolicy,
  fixtureAzureReleaseBlockerPolicy,
  generatedControlIntegrityEvidenceV2,
  generatedControlIntegrityPolicies,
  forbiddenRuntimeExportAuditHardening,
  generatedContractIntegrityReviewEvidence,
  governancePreviewHardeningEvidence,
  governancePreviewProofEvidence,
  governancePreviewProofPolicies,
  highRiskPermissionClassificationPolicy,
  humanReviewHandoffPolicies,
  nextStaticShellExpansionReadiness,
  openApiOperationCoverageMatrix,
  permissionRiskTierMatrix,
  postSpree327ReviewPackagingPolicies,
  postSpree327ReviewPackagingPoliciesByCategory,
  postSpree327ReviewPackagingPoliciesBySpecGapId,
  postSpree277ReadinessPolicies,
  postSpree277ReadinessPoliciesByCategory,
  postSpree277ReadinessPoliciesBySpecGapId,
  recommendedFirstExecutableLane,
  previewDeniedActionAuditComposition,
  previewDeniedActionTraceConsistency,
  previewRbacAuditDenialGovernanceCoverage,
  previewRbacAbacEvaluation,
  permissionDeniedShellStatePolicy,
  referenceClinicFixtureFieldAllowlist,
  reviewPackagingEvidencePacks,
  reviewPackagingGuardrails,
  reviewPackagingGuardrailPolicies,
  reviewPackagingHumanHandoff,
  reviewPackagingSetupPolicies,
  reviewStabilizationEvidence,
  reviewStabilizationPolicies,
  reviewBatchFileManifest,
  reviewReadinessPolicies,
  reviewReadinessPoliciesByCategory,
  reviewReadinessPoliciesBySpecGapId,
  rbacAbacEvaluationContract,
  rbacAuditDenialGovernanceCheckpoint,
  rbacAuditDenialGovernancePolicies,
  rbacAuditHealthcareSafetyTestPolicy,
  rbacContractCoverageMatrix,
  rbacTestReferenceDeniedActionCrosslinks,
  runtimeActivationDecisionPacketIndex,
  runtimeActivationAreaReadinessMatrix,
  runtimeActivationBlockerRegister,
  runtimeActivationDependencyGraph,
  runtimeActivationPrerequisitePolicies,
  runtimeActivationPrerequisitePoliciesByCategory,
  runtimeActivationPrerequisitePoliciesBySpecGapId,
  runtimeActivationDecisionPacketsV2,
  runtimeActivationPrerequisiteScorecard,
  runtimeDecisionInputChecklistIndex,
  runtimeGovernanceCandidateTranches,
  runtimeGovernanceContract,
  runtimeGovernanceDecision,
  runtimeGovernanceForbiddenExports,
  runtimeGovernanceReadinessGates,
  runtimeGovernanceSafety,
  staticShellQaDepthEvidence,
  staticShellQaDepthPolicies,
  subsystemReviewPackPolicies,
  staticQaReleaseReadinessPolicies,
  staticQaReleaseReadinessPoliciesByCategory,
  staticQaReleaseReadinessPoliciesBySpecGapId,
  staticShellQaEvidence,
  staticShellReviewEvidenceIndex,
  syntheticFixturePrivacyHygieneGate,
  testReferenceCoverageMatrix,
  validateAuditEvidencePreview,
  validateCrossRuntimeDecisionDossier,
  validatePostSpree277Readiness,
  validatePostSpree327ReviewPackaging,
  validateReviewReadinessPolicies,
  validateRuntimeActivationPrerequisites,
  validateStaticQaReleaseReadiness,
  validateRuntimeGovernanceReadiness,
  worktreeCleanupReviewEvidence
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

assert.equal(deniedActionTraceConsistencyContract.specGapId, 'SPEC_GAP-0115');
assert.equal(deniedActionTraceConsistencyContract.status, 'resolved');
assert.equal(deniedActionTraceConsistencyContract.selectedOption, 'option-1');
assert.equal(deniedActionTraceConsistencyContract.implementation, 'side_effect_free_contract_helper');
assert.equal(deniedActionTraceConsistencyContract.helperName, 'previewDeniedActionTraceConsistency');
assert.equal(deniedActionTraceConsistencyContract.sideEffectFree, true);
assert.equal(deniedActionTraceConsistencyContract.nonAuthoritative, true);
assert.equal(deniedActionTraceConsistencyContract.metadataOnlyOutput, true);
assert(deniedActionTraceConsistencyContract.allowedConsistencyPreviews.includes('trace_consistent'));
assert(deniedActionTraceConsistencyContract.allowedConsistencyPreviews.includes('trace_incomplete'));
assert(deniedActionTraceConsistencyContract.allowedConsistencyPreviews.includes('trace_unknown_reference'));
assert(deniedActionTraceConsistencyContract.requiredTraceLabels.includes('screen ID'));
assert(deniedActionTraceConsistencyContract.requiredTraceLabels.includes('route path'));
assert(deniedActionTraceConsistencyContract.allowedPhiSafeEvidenceLabels.includes('RBAC grant count'));
assert(deniedActionTraceConsistencyContract.forbiddenSensitiveValues.includes('raw PHI'));
assert(deniedActionTraceConsistencyContract.forbiddenSensitiveValues.includes('billing text'));
assert(deniedActionTraceConsistencyContract.forbiddenSensitiveValues.includes('payload snippets'));
assert.equal(deniedActionTraceConsistencyContract.enforcesRbacAbac, false);
assert.equal(deniedActionTraceConsistencyContract.authorizesActions, false);
assert.equal(deniedActionTraceConsistencyContract.deniesRealActions, false);
assert.equal(deniedActionTraceConsistencyContract.createsDeniedActionAuditRecords, false);
assert.equal(deniedActionTraceConsistencyContract.createsAuditRecords, false);
assert.equal(deniedActionTraceConsistencyContract.persistsAuditRecords, false);
assert.equal(deniedActionTraceConsistencyContract.performsDatabaseAccess, false);
assert.equal(deniedActionTraceConsistencyContract.callsApis, false);
assert.equal(deniedActionTraceConsistencyContract.productBehaviorImplemented, false);

const deniedTracePreview = previewDeniedActionTraceConsistency({
  role: 'MA',
  moduleId: 'M21',
  screenId: 'M21-S01',
  routePath: '/app/m21/claimguard-prebill-board',
  permission: 'configure',
  contextLabels: ['tenant_scope_label'],
  actionCategory: 'configure',
  safetyClassification: 'billing_safety'
});
assert.equal(deniedTracePreview.specGapId, 'SPEC_GAP-0115');
assert.equal(deniedTracePreview.consistencyPreview, 'trace_consistent');
assert.equal(deniedTracePreview.nonAuthoritative, true);
assert.equal(deniedTracePreview.sideEffectFree, true);
assert.equal(deniedTracePreview.metadataOnlyOutput, true);
assert.equal(deniedTracePreview.evidence.moduleId, 'M21');
assert.equal(deniedTracePreview.evidence.screenId, 'M21-S01');
assert.equal(deniedTracePreview.evidence.routePath, '/app/m21/claimguard-prebill-board');
assert.equal(deniedTracePreview.evidence.routeScreenModuleAlignment, 'aligned');
assert.equal(deniedTracePreview.evidence.roleLabel, 'MA');
assert.equal(deniedTracePreview.evidence.permissionLabel, 'configure');
assert.equal(deniedTracePreview.evidence.decisionPreview, 'denied');
assert.equal(deniedTracePreview.evidence.auditEventTypeLabel, 'denied_action.preview');
assert.equal(deniedTracePreview.evidence.policyGateId, 'DENIED_ACTION_TRACE_CONSISTENCY_CONTRACT');
assert.equal(deniedTracePreview.evidence.rbacGrantCountForModule, 19);
assert.deepEqual(deniedTracePreview.evidence.missingTraceLabels, []);
assert(deniedTracePreview.reasonCodes.includes('STATIC_PERMISSION_NOT_GRANTED'));
assert.equal(deniedTracePreview.auditEnvelopePreview.sideEffectFree, true);
assert.equal(deniedTracePreview.auditEnvelopePreview.nonPersistent, true);
assert.equal(deniedTracePreview.safety.deniesRealActions, false);
assert.equal(deniedTracePreview.safety.createsDeniedActionAuditRecords, false);
assert.equal(deniedTracePreview.safety.persistsAuditRecords, false);
assert.equal(deniedTracePreview.safety.productBehaviorImplemented, false);

const noisyDeniedTracePreview = previewDeniedActionTraceConsistency({
  role: 'Jane Doe MRN 12345',
  moduleId: 'MRN-12345',
  screenId: 'clinical note for patient',
  routePath: '/app/m21/patient-jane-doe',
  permission: 'authorization number 123',
  contextLabels: ['tenant_scope_label', 'secret token payload'],
  actionCategory: 'billing narrative',
  safetyClassification: 'clinical note'
});
assert.equal(noisyDeniedTracePreview.consistencyPreview, 'trace_unknown_reference');
assert.equal(noisyDeniedTracePreview.evidence.moduleId, 'unknown_module');
assert.equal(noisyDeniedTracePreview.evidence.screenId, 'unknown_screen');
assert.equal(noisyDeniedTracePreview.evidence.routePath, 'unknown_route');
assert.equal(noisyDeniedTracePreview.evidence.roleLabel, 'unknown_role');
assert.equal(noisyDeniedTracePreview.evidence.permissionLabel, 'unknown_permission');
assert(JSON.stringify(noisyDeniedTracePreview).includes('Jane Doe') === false);
assert(JSON.stringify(noisyDeniedTracePreview).includes('MRN-12345') === false);
assert(JSON.stringify(noisyDeniedTracePreview).includes('clinical note for patient') === false);
assert(JSON.stringify(noisyDeniedTracePreview).includes('secret token payload') === false);

assert.equal(rbacAuditDenialGovernancePolicies.length, 10);
assert.equal(deniedActionRoleScreenCoverageMatrix.specGapId, 'SPEC_GAP-0116');
assert.equal(permissionDeniedShellStatePolicy.specGapId, 'SPEC_GAP-0117');
assert.equal(deniedActionReasonCodeCatalog.specGapId, 'SPEC_GAP-0118');
assert.equal(highRiskPermissionClassificationPolicy.specGapId, 'SPEC_GAP-0119');
assert.equal(breakGlassDeniedActionReviewConsistency.specGapId, 'SPEC_GAP-0120');
assert.equal(consentDeniedActionTraceConsistency.specGapId, 'SPEC_GAP-0121');
assert.equal(auditEvidenceLabelCoverageMatrix.specGapId, 'SPEC_GAP-0122');
assert.equal(rbacTestReferenceDeniedActionCrosslinks.specGapId, 'SPEC_GAP-0123');
assert.equal(forbiddenRuntimeExportAuditHardening.specGapId, 'SPEC_GAP-0124');
assert.equal(rbacAuditDenialGovernanceCheckpoint.specGapId, 'SPEC_GAP-0125');

for (const policy of rbacAuditDenialGovernancePolicies) {
  assert.equal(policy.status, 'resolved');
  assert.equal(policy.selectedOption, 'option-1');
  assert.equal(policy.metadataOnly, true);
  assert.equal(policy.nonAuthoritative, true);
  assert(policy.allowedPhiSafeEvidenceLabels.includes('policy gate ID'));
  assert(policy.forbiddenSensitiveValues.includes('raw PHI'));
  assert(policy.forbiddenSensitiveValues.includes('clinical text'));
  assert(policy.forbiddenSensitiveValues.includes('billing text'));
  assert(policy.forbiddenSensitiveValues.includes('AI output'));
  assert(policy.forbiddenSensitiveValues.includes('tokens'));
  assert.equal(policy.enforcesRbacAbac, false);
  assert.equal(policy.authorizesActions, false);
  assert.equal(policy.deniesRealActions, false);
  assert.equal(policy.createsDeniedActionAuditRecords, false);
  assert.equal(policy.persistsAuditRecords, false);
  assert.equal(policy.performsDatabaseAccess, false);
  assert.equal(policy.callsApis, false);
  assert.equal(policy.implementsWorkflowRouting, false);
  assert.equal(policy.performsWriteback, false);
  assert.equal(policy.productBehaviorImplemented, false);
}

const governanceCoverage = previewRbacAuditDenialGovernanceCoverage({ moduleId: 'M21' });
assert.equal(governanceCoverage.coveragePreview, 'source_trace_available');
assert.equal(governanceCoverage.sideEffectFree, true);
assert.equal(governanceCoverage.metadataOnlyOutput, true);
assert.equal(governanceCoverage.evidence.moduleId, 'M21');
assert.equal(governanceCoverage.evidence.screenCount, 5);
assert.equal(governanceCoverage.evidence.routeCount, 5);
assert.equal(governanceCoverage.evidence.rbacGrantCount, 19);
assert.equal(governanceCoverage.evidence.testReferenceCount, 10);
assert.equal(governanceCoverage.safety.deniesRealActions, false);
assert.equal(governanceCoverage.safety.persistsAuditRecords, false);
assert.equal(governanceCoverage.safety.productBehaviorImplemented, false);

const unknownGovernanceCoverage = previewRbacAuditDenialGovernanceCoverage({ moduleId: 'patient identifier in free text' });
assert.equal(unknownGovernanceCoverage.coveragePreview, 'unknown_module');
assert.equal(unknownGovernanceCoverage.evidence.moduleId, 'unknown_module');
assert(JSON.stringify(unknownGovernanceCoverage).includes('patient identifier') === false);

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

assert.equal(runtimeActivationPrerequisitePolicies.length, 50);
assert.equal(runtimeActivationPrerequisitePoliciesByCategory.ci_security.length, 8);
assert.equal(runtimeActivationPrerequisitePoliciesByCategory.contract_integrity.length, 10);
assert.equal(runtimeActivationPrerequisitePoliciesByCategory.rbac_audit_preview.length, 12);
assert.equal(runtimeActivationPrerequisitePoliciesByCategory.api_client_runtime.length, 8);
assert.equal(runtimeActivationPrerequisitePoliciesByCategory.event_workflow.length, 8);
assert.equal(runtimeActivationPrerequisitePoliciesByCategory.fixture_azure_release.length, 4);
assert.equal(runtimeActivationPrerequisitePoliciesBySpecGapId['SPEC_GAP-0156'].status, 'resolved');
assert.equal(runtimeActivationPrerequisitePoliciesBySpecGapId['SPEC_GAP-0205'].selectedOption, 'option-1');

assert.equal(ciSecurityReadinessEvidence.productBehaviorImplemented, false);
assert.equal(contractProvenanceManifest.generatedSpecGaps, 0);
assert.equal(contractProvenanceManifest.counts.modules, 36);
assert.equal(contractProvenanceManifest.counts.screens, 180);
assert.equal(contractProvenanceManifest.counts.routes, 180);
assert.equal(contractProvenanceManifest.counts.openapiOperations, 1278);
assert.equal(contractProvenanceManifest.counts.databaseTables, 262);
assert.equal(contractProvenanceManifest.counts.events, 211);
assert.equal(contractProvenanceManifest.counts.rbacPermissionRows, 570);
assert.equal(openApiOperationCoverageMatrix.operationCount, 1278);
assert.equal(openApiOperationCoverageMatrix.allRuntimeHandlersDisabled, true);
assert.equal(databaseObjectCoverageMatrix.performsDatabaseAccess, false);
assert.equal(eventContractCoverageMatrix.emitsEvents, false);
assert.equal(rbacContractCoverageMatrix.enforcesRbac, false);
assert.equal(testReferenceCoverageMatrix.generatedSpecGaps, 0);
assert.equal(backlogTraceabilityCoverageMatrix.backlogItemCount, 180);
assert.equal(permissionRiskTierMatrix.enforcesPermissions, false);
assert.equal(auditEvidencePreviewValidatorContract.createsAuditRecords, false);
assert.equal(deniedActionAuditPreviewCompositionContract.createsDeniedActionAuditRecords, false);
assert.equal(apiRuntimeActivationBlockerPolicy.startsApiServers, false);
assert.equal(apiRuntimeActivationBlockerPolicy.registersEndpointHandlers, false);
assert.equal(eventWorkflowActivationBlockerPolicy.emitsEvents, false);
assert.equal(eventWorkflowActivationBlockerPolicy.implementsWorkflowRouting, false);
assert.equal(fixtureAzureReleaseBlockerPolicy.createsSyntheticPatientRecords, false);
assert.equal(fixtureAzureReleaseBlockerPolicy.provisionsAzureResources, false);
assert.deepEqual(crossRuntimeForbiddenExportScan.forbiddenExportsDetected, []);

const acceptedAuditEvidence = validateAuditEvidencePreview({ label: 'module_id' });
assert.equal(acceptedAuditEvidence.ok, true);
assert.equal(acceptedAuditEvidence.evidenceLabel, 'module_id');
const rejectedAuditEvidence = validateAuditEvidencePreview({ label: 'raw-patient-name-value' });
assert.equal(rejectedAuditEvidence.ok, false);
assert.equal(rejectedAuditEvidence.evidenceLabel, 'unknown_label');
assert.equal(JSON.stringify(rejectedAuditEvidence).includes('raw-patient-name-value'), false);
const deniedActionAuditPreview = previewDeniedActionAuditComposition({
  evidenceLabel: 'permission_label',
  reasonCode: 'STATIC_PERMISSION_NOT_GRANTED'
});
assert.equal(deniedActionAuditPreview.sideEffectFree, true);
assert.equal(deniedActionAuditPreview.createsDeniedActionAuditRecords, false);
assert.equal(deniedActionAuditPreview.persistsAuditRecords, false);

const runtimeActivationValidation = validateRuntimeActivationPrerequisites();
assert.equal(runtimeActivationValidation.ok, true);
assert.deepEqual(runtimeActivationValidation.errors, []);
const runtimeActivationReport = buildRuntimeActivationPrerequisiteReport();
assert.equal(runtimeActivationReport.policyCount, 50);
assert.equal(runtimeActivationReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(runtimeActivationReport.sourceHealth.productBehaviorImplemented, false);

assert.equal(reviewReadinessPolicies.length, 30);
assert.equal(reviewReadinessPoliciesByCategory.worktree_cleanup.length, 6);
assert.equal(reviewReadinessPoliciesByCategory.ci_release_security.length, 5);
assert.equal(reviewReadinessPoliciesByCategory.runtime_decision_packets.length, 9);
assert.equal(reviewReadinessPoliciesByCategory.static_shell_review_evidence.length, 6);
assert.equal(reviewReadinessPoliciesByCategory.commercial_review_checkpoint.length, 4);
assert.equal(reviewReadinessPoliciesBySpecGapId['SPEC_GAP-0206'].status, 'resolved');
assert.equal(reviewReadinessPoliciesBySpecGapId['SPEC_GAP-0235'].selectedOption, 'option-1');
assert.equal(worktreeCleanupReviewEvidence.acceptedArtifactsPreserved, true);
assert.equal(worktreeCleanupReviewEvidence.destructiveResetUsed, false);
assert.equal(worktreeCleanupReviewEvidence.stagesCommitsOrPushes, false);
assert.equal(ciReleaseSecurityReadinessMatrix.githubSettingsMutated, false);
assert.equal(ciReleaseSecurityReadinessMatrix.dependencyUpgradesPerformed, false);
assert.equal(runtimeActivationDecisionPacketIndex.futureSpecGapDecisionRequired, true);
assert.equal(runtimeActivationDecisionPacketIndex.executableRuntimeActivated, false);
assert.equal(staticShellReviewEvidenceIndex.moduleCount, 36);
assert.equal(staticShellReviewEvidenceIndex.screenCount, 180);
assert.equal(staticShellReviewEvidenceIndex.routeCount, 180);
assert.equal(staticShellReviewEvidenceIndex.telemetryImplemented, false);
assert.equal(staticShellReviewEvidenceIndex.permissionAwareNavigationImplemented, false);
assert.equal(commercialReviewCheckpointPackage.architectureMigrationPerformed, false);
assert.equal(commercialReviewCheckpointPackage.prCreated, false);
assert.equal(commercialReviewCheckpointPackage.humanReviewRequiredBeforeNextRuntimeSelection, true);
const reviewReadinessValidation = validateReviewReadinessPolicies();
assert.equal(reviewReadinessValidation.ok, true);
assert.deepEqual(reviewReadinessValidation.errors, []);
const reviewReadinessReport = buildReviewReadinessReport();
assert.equal(reviewReadinessReport.policyCount, 30);
assert.equal(reviewReadinessReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(reviewReadinessReport.sourceHealth.productBehaviorImplemented, false);

assert.equal(staticQaReleaseReadinessPolicies.length, 50);
assert.equal(staticQaReleaseReadinessPoliciesByCategory.review_packaging.length, 5);
assert.equal(staticQaReleaseReadinessPoliciesByCategory.static_shell_qa.length, 10);
assert.equal(staticQaReleaseReadinessPoliciesByCategory.contract_integrity_evidence.length, 8);
assert.equal(staticQaReleaseReadinessPoliciesByCategory.governance_preview_hardening.length, 8);
assert.equal(staticQaReleaseReadinessPoliciesByCategory.runtime_decision_checklists.length, 9);
assert.equal(staticQaReleaseReadinessPoliciesByCategory.commercial_release_review.length, 10);
assert.equal(staticQaReleaseReadinessPoliciesBySpecGapId['SPEC_GAP-0236'].status, 'resolved');
assert.equal(staticQaReleaseReadinessPoliciesBySpecGapId['SPEC_GAP-0285'].selectedOption, 'option-1');
assert.equal(reviewBatchFileManifest.stagesCommitsOrPushes, false);
assert.equal(reviewBatchFileManifest.productBehaviorImplemented, false);
assert.equal(staticShellQaEvidence.moduleCount, 36);
assert.equal(staticShellQaEvidence.screenCount, 180);
assert.equal(staticShellQaEvidence.routeCount, 180);
assert.equal(staticShellQaEvidence.validation.ok, true);
assert.equal(generatedContractIntegrityReviewEvidence.counts.modules, 36);
assert.equal(generatedContractIntegrityReviewEvidence.counts.routes, 180);
assert.equal(generatedContractIntegrityReviewEvidence.counts.openapiOperations, 1278);
assert.equal(generatedContractIntegrityReviewEvidence.openApiDisabledOperationEvidence, true);
assert.equal(generatedContractIntegrityReviewEvidence.databaseMigrationsCreated, false);
assert.equal(generatedContractIntegrityReviewEvidence.eventRuntimeImplemented, false);
assert.equal(generatedContractIntegrityReviewEvidence.rbacEnforcementImplemented, false);
assert.equal(governancePreviewHardeningEvidence.rawUnknownValueEchoAllowed, false);
assert.equal(governancePreviewHardeningEvidence.auditEvidencePreviewCreatesRecords, false);
assert.equal(governancePreviewHardeningEvidence.deniedActionPreviewCreatesRecords, false);
assert.equal(governancePreviewHardeningEvidence.forbiddenExportsDetected.length, 0);
assert.equal(runtimeDecisionInputChecklistIndex.futureSpecGapDecisionRequired, true);
assert.equal(runtimeDecisionInputChecklistIndex.executableRuntimeActivated, false);
assert.equal(commercialStaticReadinessEvidencePack.humanReviewRequired, true);
assert.equal(commercialStaticReadinessEvidencePack.dependencyUpgradePerformed, false);
assert.equal(commercialStaticReadinessEvidencePack.prCreated, false);
const staticQaReleaseValidation = validateStaticQaReleaseReadiness();
assert.equal(staticQaReleaseValidation.ok, true);
assert.deepEqual(staticQaReleaseValidation.errors, []);
const staticQaReleaseReport = buildStaticQaReleaseReadinessReport();
assert.equal(staticQaReleaseReport.policyCount, 50);
assert.equal(staticQaReleaseReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(staticQaReleaseReport.sourceHealth.productBehaviorImplemented, false);

assert.equal(postSpree277ReadinessPolicies.length, 50);
assert.equal(postSpree277ReadinessPoliciesByCategory.review_stabilization.length, 8);
assert.equal(postSpree277ReadinessPoliciesByCategory.static_shell_qa_depth.length, 10);
assert.equal(postSpree277ReadinessPoliciesByCategory.generated_control_integrity.length, 9);
assert.equal(postSpree277ReadinessPoliciesByCategory.ci_security_evidence.length, 6);
assert.equal(postSpree277ReadinessPoliciesByCategory.governance_preview_proof.length, 8);
assert.equal(postSpree277ReadinessPoliciesByCategory.runtime_activation_decision_packets_v2.length, 9);
assert.equal(postSpree277ReadinessPoliciesBySpecGapId['SPEC_GAP-0286'].status, 'resolved');
assert.equal(postSpree277ReadinessPoliciesBySpecGapId['SPEC_GAP-0335'].selectedOption, 'option-1');
assert.equal(reviewStabilizationPolicies.length, 8);
assert.equal(staticShellQaDepthPolicies.length, 10);
assert.equal(generatedControlIntegrityPolicies.length, 9);
assert.equal(ciSecurityEvidencePolicies.length, 6);
assert.equal(governancePreviewProofPolicies.length, 8);
assert.equal(runtimeActivationDecisionPacketsV2.length, 9);
assert.equal(reviewStabilizationEvidence.stagesCommitsOrPushes, false);
assert.equal(reviewStabilizationEvidence.opensPullRequests, false);
assert.equal(reviewStabilizationEvidence.generatedDocsAreProductAuthority, false);
assert.equal(staticShellQaDepthEvidence.validation.ok, true);
assert.equal(staticShellQaDepthEvidence.routeUrlInventory.routeCount, 180);
assert.equal(staticShellQaDepthEvidence.routeParamPolicy.infersUnknownScreens, false);
assert.equal(staticShellQaDepthEvidence.notFoundEvidence.unknownRouteInferenceEnabled, false);
assert.equal(staticShellQaDepthEvidence.sourceReferenceRenderPolicy.exposesPhiOrProductData, false);
assert.equal(staticShellQaDepthEvidence.disabledActionTestMatrix.allDisabledActionsNonExecutable, true);
assert.equal(staticShellQaDepthEvidence.visualRegressionReadinessPolicy.screenshotBaselinesGenerated, false);
assert.equal(generatedControlIntegrityEvidenceV2.counts.modules, 36);
assert.equal(generatedControlIntegrityEvidenceV2.counts.routes, 180);
assert.equal(generatedControlIntegrityEvidenceV2.counts.openapiOperations, 1278);
assert.equal(generatedControlIntegrityEvidenceV2.openApiHandlersImplemented, false);
assert.equal(generatedControlIntegrityEvidenceV2.databaseMigrationsCreated, false);
assert.equal(generatedControlIntegrityEvidenceV2.eventRuntimeImplemented, false);
assert.equal(generatedControlIntegrityEvidenceV2.rbacEnforcementImplemented, false);
assert.equal(ciSecurityEvidencePackV2.githubSettingsMutated, false);
assert.equal(ciSecurityEvidencePackV2.dependencyUpgradePerformed, false);
assert.equal(ciSecurityEvidencePackV2.moderateAdvisoryTrackedAsFollowUp, true);
assert.equal(governancePreviewProofEvidence.rawUnknownValueEchoAllowed, false);
assert.equal(governancePreviewProofEvidence.deniedActionPreviewDeniesRealActions, false);
assert.equal(governancePreviewProofEvidence.auditPreviewCreatesRecords, false);
assert.equal(governancePreviewProofEvidence.auditPreviewPersistsRecords, false);
assert.equal(governancePreviewProofEvidence.breakGlassPreviewExecutesSessions, false);
assert.equal(governancePreviewProofEvidence.consentPreviewEvaluatesConsent, false);
assert.equal(governancePreviewProofEvidence.forbiddenExportsDetected.length, 0);
assert.equal(runtimeActivationPrerequisiteScorecard.readyForExecutableRuntime, false);
assert.equal(runtimeActivationPrerequisiteScorecard.futureSpecGapDecisionRequired, true);
assert(runtimeActivationDecisionPacketsV2.every((packet) => packet.executableRuntimeActivated === false));
const postSpree277Validation = validatePostSpree277Readiness();
assert.equal(postSpree277Validation.ok, true);
assert.deepEqual(postSpree277Validation.errors, []);
const postSpree277Report = buildPostSpree277ReadinessReport();
assert.equal(postSpree277Report.policyCount, 50);
assert.equal(postSpree277Report.sourceHealth.generatedSpecGaps, 0);
assert.equal(postSpree277Report.sourceHealth.productBehaviorImplemented, false);

assert.equal(postSpree327ReviewPackagingPolicies.length, 30);
assert.equal(postSpree327ReviewPackagingPoliciesByCategory.review_packaging_setup.length, 8);
assert.equal(postSpree327ReviewPackagingPoliciesByCategory.subsystem_review_packs.length, 8);
assert.equal(postSpree327ReviewPackagingPoliciesByCategory.guardrails_and_freshness.length, 8);
assert.equal(postSpree327ReviewPackagingPoliciesByCategory.human_review_handoff.length, 6);
assert.equal(postSpree327ReviewPackagingPoliciesBySpecGapId['SPEC_GAP-0336'].status, 'resolved');
assert.equal(postSpree327ReviewPackagingPoliciesBySpecGapId['SPEC_GAP-0365'].selectedOption, 'option-1');
assert.equal(reviewPackagingSetupPolicies.length, 8);
assert.equal(subsystemReviewPackPolicies.length, 8);
assert.equal(reviewPackagingGuardrailPolicies.length, 8);
assert.equal(humanReviewHandoffPolicies.length, 6);
assert.equal(reviewPackagingEvidencePacks.generatedDocs.productAuthority, false);
assert.equal(reviewPackagingEvidencePacks.staticShells.modules, 36);
assert.equal(reviewPackagingEvidencePacks.staticShells.routes, 180);
assert.equal(reviewPackagingEvidencePacks.staticShells.disabledStaticShellsOnly, true);
assert.equal(reviewPackagingEvidencePacks.ciSecurity.githubSettingsMutated, false);
assert.equal(reviewPackagingEvidencePacks.ciSecurity.dependencyUpgradePerformed, false);
assert.equal(reviewPackagingGuardrails.noStagingNoPr, true);
assert.equal(reviewPackagingGuardrails.noDestructiveCleanup, true);
assert.equal(reviewPackagingGuardrails.noRuntimeActivation, true);
assert.equal(reviewPackagingGuardrails.noProductBehavior, true);
assert.equal(reviewPackagingGuardrails.stagesCommitsOrPushes, false);
assert.equal(reviewPackagingGuardrails.opensPullRequests, false);
assert.equal(reviewPackagingGuardrails.upgradesDependencies, false);
assert.equal(reviewPackagingHumanHandoff.humanReviewRequiredBeforeStaging, true);
assert.equal(reviewPackagingHumanHandoff.humanReviewRequiredBeforeRuntimeDecision, true);
const postSpree327Validation = validatePostSpree327ReviewPackaging();
assert.equal(postSpree327Validation.ok, true);
assert.deepEqual(postSpree327Validation.errors, []);
const postSpree327Report = buildPostSpree327ReviewPackagingReport();
assert.equal(postSpree327Report.policyCount, 30);
assert.equal(postSpree327Report.sourceHealth.generatedSpecGaps, 0);
assert.equal(postSpree327Report.sourceHealth.productBehaviorImplemented, false);
assert.equal(postSpree327Report.harnessEvidence.reviewBatchManifest.length, 7);
assert.equal(postSpree327Report.harnessEvidence.acceptedUntrackedStagingMap.stagesFilesNow, false);
assert.equal(postSpree327Report.harnessEvidence.staticShellReviewPack.moduleCount, 36);
assert.equal(postSpree327Report.harnessEvidence.staticShellReviewPack.routeCount, 180);
assert.equal(postSpree327Report.priorCheckpoint.runtimeActivationBlocked, true);

assert.equal(crossRuntimeDecisionDossierPolicies.length, 50);
assert.equal(crossRuntimeDecisionDossierPoliciesByCategory.cross_runtime_inventory.length, 8);
assert.equal(crossRuntimeDecisionDossierPoliciesByCategory.rbac_enforcement_decision_depth.length, 8);
assert.equal(crossRuntimeDecisionDossierPoliciesByCategory.audit_persistence_decision_depth.length, 8);
assert.equal(crossRuntimeDecisionDossierPoliciesByCategory.api_client_activation_decision_depth.length, 7);
assert.equal(crossRuntimeDecisionDossierPoliciesByCategory.event_workflow_activation_decision_depth.length, 7);
assert.equal(crossRuntimeDecisionDossierPoliciesByCategory.azure_fixture_activation_decision_depth.length, 5);
assert.equal(crossRuntimeDecisionDossierPoliciesByCategory.sequencing_recommendation_checkpoint.length, 7);
assert.equal(crossRuntimeDecisionDossierPoliciesBySpecGapId['SPEC_GAP-0366'].status, 'resolved');
assert.equal(crossRuntimeDecisionDossierPoliciesBySpecGapId['SPEC_GAP-0415'].selectedOption, 'option-1');
assert.equal(crossRuntimeActivationDecisionDossier.policyCount, 50);
assert.equal(crossRuntimeActivationDecisionDossier.noRuntimeActivation, true);
assert.equal(runtimeActivationAreaReadinessMatrix.areas.length, 8);
assert.equal(runtimeActivationAreaReadinessMatrix.sourceCounts.modules, 36);
assert.equal(runtimeActivationAreaReadinessMatrix.sourceCounts.routes, 180);
assert.equal(runtimeActivationAreaReadinessMatrix.sourceCounts.openapiOperations, 1278);
assert.equal(runtimeActivationAreaReadinessMatrix.areas.filter((area) => area.recommendedFirstLaneCandidate).length, 1);
assert(runtimeActivationAreaReadinessMatrix.areas.every((area) => area.readyForExecutableRuntime === false));
assert.equal(runtimeActivationDependencyGraph.executableGraphRuntimeImplemented, false);
assert.equal(runtimeActivationBlockerRegister.blockers.length > 30, true);
assert.equal(recommendedFirstExecutableLane.laneId, 'API_DISABLED_RUNTIME_VALIDATION_SHELL');
assert.equal(recommendedFirstExecutableLane.nonExecutableRecommendationOnly, true);
assert.equal(recommendedFirstExecutableLane.executableRuntimeActivated, false);
assert.equal(recommendedFirstExecutableLane.startsApiServers, false);
assert.equal(recommendedFirstExecutableLane.registersEndpointHandlers, false);
assert.equal(recommendedFirstExecutableLane.performsHttpRequests, false);
const crossRuntimeValidation = validateCrossRuntimeDecisionDossier();
assert.equal(crossRuntimeValidation.ok, true);
assert.deepEqual(crossRuntimeValidation.errors, []);
const unknownCrossRuntimeValidation = validateCrossRuntimeDecisionDossier({ areaId: 'UNSOURCED_RUNTIME_AREA' });
assert.equal(unknownCrossRuntimeValidation.requestedAreaStatus.status, 'unknown_runtime_area');
assert.equal(unknownCrossRuntimeValidation.requestedAreaStatus.rawInputEchoed, false);
const crossRuntimeReport = buildCrossRuntimeDecisionDossierReport();
assert.equal(crossRuntimeReport.policyCount, 50);
assert.equal(crossRuntimeReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(crossRuntimeReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(crossRuntimeReport.recommendedFirstExecutableLane.laneId, 'API_DISABLED_RUNTIME_VALIDATION_SHELL');
assert.equal(crossRuntimeReport.recommendedFirstExecutableLane.executableRuntimeActivated, false);
assert.equal(crossRuntimeReport.forbiddenExportScan.forbiddenExportsDetected.length, 0);

assert.equal(runtimeGovernanceReadinessGates.length, 304);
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
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'DENIED_ACTION_TRACE_CONSISTENCY_CONTRACT')?.status, 'passing_side_effect_free_contract');
for (const policy of rbacAuditDenialGovernancePolicies) {
  assert.equal(
    runtimeGovernanceReadinessGates.find((gate) => gate.gateId === policy.policyName.toUpperCase())?.status,
    policy.sideEffectFree ? 'passing_side_effect_free_contract' : 'passing_current_metadata'
  );
}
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
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SPEC_GAP-0156')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SPEC_GAP-0205')?.status, 'passing_side_effect_free_contract');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SPEC_GAP-0206')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SPEC_GAP-0235')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SPEC_GAP-0236')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SPEC_GAP-0285')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SPEC_GAP-0286')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SPEC_GAP-0335')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SPEC_GAP-0336')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SPEC_GAP-0365')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SPEC_GAP-0366')?.status, 'passing_current_metadata');
assert.equal(runtimeGovernanceReadinessGates.find((gate) => gate.gateId === 'SPEC_GAP-0415')?.status, 'passing_current_metadata');

assert.equal(runtimeGovernanceContract.specGapId, 'SPEC_GAP-0042');
assert.equal(runtimeGovernanceContract.staticMetadataOnly, true);
assert.equal(runtimeGovernanceContract.productBehaviorImplemented, false);
assert.equal(runtimeGovernanceContract.candidateTrancheCount, 8);
assert.equal(runtimeGovernanceContract.runtimeActivationPrerequisitePolicyCount, 50);
assert.equal(runtimeGovernanceContract.reviewReadinessPolicyCount, 30);
assert.equal(runtimeGovernanceContract.staticQaReleaseReadinessPolicyCount, 50);
assert.equal(runtimeGovernanceContract.postSpree277ReadinessPolicyCount, 50);
assert.equal(runtimeGovernanceContract.postSpree327ReviewPackagingPolicyCount, 30);
assert.equal(runtimeGovernanceContract.crossRuntimeDecisionDossierPolicyCount, 50);
assert.equal(runtimeGovernanceContract.readinessGateCount, 304);
assert.equal(runtimeGovernanceContract.passingMetadataGateCount, 266);
assert.equal(runtimeGovernanceContract.passingSideEffectFreeContractGateCount, 38);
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
assert.equal(runtimeGovernanceContract.deniedActionTraceConsistencyContract.specGapId, 'SPEC_GAP-0115');
assert.equal(runtimeGovernanceContract.rbacAuditDenialGovernancePolicies.length, 10);
assert.equal(runtimeGovernanceContract.auditEnvelopePreviewContract.specGapId, 'SPEC_GAP-0052');
assert.equal(runtimeGovernanceContract.auditPersistenceActivationPlan.specGapId, 'SPEC_GAP-0053');
assert.equal(runtimeGovernanceContract.apiRuntimeBoundaryPolicy.specGapId, 'SPEC_GAP-0054');
assert.equal(runtimeGovernanceContract.apiClientTransportPolicy.specGapId, 'SPEC_GAP-0062');
assert.equal(runtimeGovernanceContract.referenceClinicFixtureFieldAllowlist.specGapId, 'SPEC_GAP-0069');
assert.equal(runtimeGovernanceContract.syntheticFixturePrivacyHygieneGate.specGapId, 'SPEC_GAP-0071');
assert.equal(runtimeGovernanceContract.azureDeploymentIdentityBoundaryPolicy.specGapId, 'SPEC_GAP-0072');
assert.equal(runtimeGovernanceContract.azureScaffoldSkeletonValidation.specGapId, 'SPEC_GAP-0073');
assert.equal(runtimeGovernanceContract.nextStaticShellExpansionReadiness.specGapId, 'SPEC_GAP-0074');
assert.equal(runtimeGovernanceContract.runtimeActivationPrerequisites.policyCount, 50);
assert.equal(runtimeGovernanceContract.reviewReadiness.policyCount, 30);
assert.equal(runtimeGovernanceContract.staticQaReleaseReadiness.policyCount, 50);
assert.equal(runtimeGovernanceContract.postSpree277Readiness.policyCount, 50);
assert.equal(runtimeGovernanceContract.postSpree327ReviewPackaging.policyCount, 30);
assert.equal(runtimeGovernanceContract.postSpree327ReviewPackaging.reviewPackagingGuardrails.noStagingNoPr, true);
assert.equal(runtimeGovernanceContract.postSpree327ReviewPackaging.reviewPackagingGuardrails.noRuntimeActivation, true);
assert.equal(runtimeGovernanceContract.crossRuntimeDecisionDossier.policyCount, 50);
assert.equal(runtimeGovernanceContract.crossRuntimeDecisionDossier.recommendedFirstExecutableLane.laneId, 'API_DISABLED_RUNTIME_VALIDATION_SHELL');
assert.equal(runtimeGovernanceContract.crossRuntimeDecisionDossier.recommendedFirstExecutableLane.executableRuntimeActivated, false);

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
assert.equal(report.deniedActionTraceConsistencyContract.specGapId, 'SPEC_GAP-0115');
assert.equal(report.deniedActionTraceConsistencyContract.enforcesRbacAbac, false);
assert.equal(report.deniedActionTraceConsistencyContract.deniesRealActions, false);
assert.equal(report.deniedActionTraceConsistencyContract.createsDeniedActionAuditRecords, false);
assert.equal(report.rbacAuditDenialGovernancePolicies.length, 10);
assert(report.rbacAuditDenialGovernancePolicies.every((policy) => policy.productBehaviorImplemented === false));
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
assert.equal(report.runtimeActivationPrerequisites.policyCount, 50);
assert.equal(report.reviewReadiness.policyCount, 30);
assert.equal(report.staticQaReleaseReadiness.policyCount, 50);
assert.equal(report.postSpree277Readiness.policyCount, 50);
assert.equal(report.postSpree277Readiness.staticShellQaDepthEvidence.validation.ok, true);
assert.equal(report.postSpree277Readiness.generatedControlIntegrityEvidenceV2.counts.openapiOperations, 1278);
assert.equal(report.postSpree277Readiness.ciSecurityEvidencePackV2.githubSettingsMutated, false);
assert.equal(report.postSpree277Readiness.governancePreviewProofEvidence.rawUnknownValueEchoAllowed, false);
assert.equal(report.postSpree277Readiness.runtimeActivationPrerequisiteScorecard.readyForExecutableRuntime, false);
assert.equal(report.postSpree327ReviewPackaging.policyCount, 30);
assert.equal(report.postSpree327ReviewPackaging.harnessEvidence.staticShellReviewPack.moduleCount, 36);
assert.equal(report.postSpree327ReviewPackaging.harnessEvidence.staticShellReviewPack.routeCount, 180);
assert.equal(report.postSpree327ReviewPackaging.reviewPackagingEvidencePacks.generatedDocs.productAuthority, false);
assert.equal(report.postSpree327ReviewPackaging.reviewPackagingGuardrails.noStagingNoPr, true);
assert.equal(report.postSpree327ReviewPackaging.reviewPackagingGuardrails.noRuntimeActivation, true);
assert.equal(report.postSpree327ReviewPackaging.reviewPackagingHumanHandoff.humanReviewRequiredBeforeRuntimeDecision, true);
assert.equal(report.crossRuntimeDecisionDossier.policyCount, 50);
assert.equal(report.crossRuntimeDecisionDossier.readinessMatrix.areas.length, 8);
assert.equal(report.crossRuntimeDecisionDossier.readinessMatrix.areas.every((area) => area.executableRuntimeActivated === false), true);
assert.equal(report.crossRuntimeDecisionDossier.recommendedFirstExecutableLane.laneId, 'API_DISABLED_RUNTIME_VALIDATION_SHELL');
assert.equal(report.crossRuntimeDecisionDossier.recommendedFirstExecutableLane.nonExecutableRecommendationOnly, true);
assert.equal(report.crossRuntimeDecisionDossier.recommendedFirstExecutableLane.executableRuntimeActivated, false);
assert.equal(report.crossRuntimeDecisionDossier.dossier.humanReviewRequiredBeforeImplementingRecommendation, true);
assert.equal(report.staticQaReleaseReadiness.staticShellQaEvidence.validation.ok, true);
assert.equal(report.staticQaReleaseReadiness.runtimeDecisionInputChecklistIndex.executableRuntimeActivated, false);
assert.equal(report.staticQaReleaseReadiness.commercialStaticReadinessEvidencePack.humanReviewRequired, true);
assert.equal(report.reviewReadiness.worktreeCleanupReviewEvidence.destructiveResetUsed, false);
assert.equal(report.reviewReadiness.runtimeActivationDecisionPacketIndex.executableRuntimeActivated, false);
assert.equal(report.reviewReadiness.commercialReviewCheckpointPackage.humanReviewRequiredBeforeNextRuntimeSelection, true);
assert.equal(report.runtimeActivationPrerequisites.crossRuntimeForbiddenExportScan.forbiddenExportsDetected.length, 0);
assert.equal(report.runtimeActivationPrerequisites.apiRuntimeActivationBlockerPolicy.startsApiServers, false);
assert.equal(report.runtimeActivationPrerequisites.eventWorkflowActivationBlockerPolicy.emitsEvents, false);
assert.equal(report.runtimeActivationPrerequisites.fixtureAzureReleaseBlockerPolicy.provisionsAzureResources, false);
assert.equal(report.eventRuntimePlanning.currentPhase, 'PHASE_1_METADATA_ONLY_RUNTIME_PLANNING');
assert.equal(report.eventRuntimePlanning.productBehaviorImplemented, false);
assert.equal(report.eventRuntimePlanning.executableEventRuntimeRequiresFutureSpecGapDecision, true);

console.log('AURA runtime-governance metadata smoke checks passed');
