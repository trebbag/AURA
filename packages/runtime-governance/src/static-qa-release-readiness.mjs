import { contracts } from '../../contracts/src/index.mjs';
import {
  buildStaticShellQaEvidenceReport,
  validateStaticShellQaEvidence
} from '../../test-harness/src/index.mjs';
import {
  auditEvidencePreviewValidatorContract,
  crossRuntimeForbiddenExportScan,
  databaseObjectCoverageMatrix,
  deniedActionAuditPreviewCompositionContract,
  eventContractCoverageMatrix,
  openApiOperationCoverageMatrix,
  rbacContractCoverageMatrix,
  testReferenceCoverageMatrix
} from './runtime-activation-prerequisites.mjs';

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

const disabledSafety = Object.freeze({
  stagesCommitsOrPushes: false,
  mutatesGitHubSettings: false,
  upgradesDependencies: false,
  destructiveResetUsed: false,
  enforcesRbacAbac: false,
  authorizesActions: false,
  deniesRealActions: false,
  createsDeniedActionAuditRecords: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  startsApiServers: false,
  registersEndpointHandlers: false,
  performsHttpRequests: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
  consumesEvents: false,
  replaysEvents: false,
  createsDeadLetters: false,
  implementsWorkflowRouting: false,
  performsWriteback: false,
  provisionsAzureResources: false,
  createsSyntheticPatientRecords: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productBehaviorImplemented: false
});

const allowedPhiSafeEvidenceLabels = Object.freeze([
  'review batch label',
  'source artifact reference',
  'SPEC_GAP ID',
  'route path',
  'screen ID',
  'module ID',
  'operation ID',
  'event name',
  'database object name',
  'RBAC permission label',
  'test reference ID',
  'readiness gate ID',
  'disabled behavior flag',
  'command label',
  'advisory severity label'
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

const categoryPrerequisites = Object.freeze({
  review_packaging: Object.freeze([
    'preserve accepted dirty worktree artifacts',
    'stage, commit, push, and PR creation require a separate explicit request'
  ]),
  static_shell_qa: Object.freeze([
    'static shell routes remain disabled source-detail surfaces',
    'unknown routes must not infer new screens',
    'no interactive workflow execution'
  ]),
  contract_integrity_evidence: Object.freeze([
    'generated source index remains zero-gap',
    'contract counts remain source-backed',
    'metadata consumers must not treat contracts as runtime behavior'
  ]),
  governance_preview_hardening: Object.freeze([
    'preview helpers remain non-authoritative',
    'raw unknown values are never echoed',
    'no enforcement or audit persistence'
  ]),
  runtime_decision_checklists: Object.freeze([
    'future runtime activation requires explicit SPEC_GAP decision',
    'future implementation must define tests and safety controls',
    'human review required before activation'
  ]),
  commercial_release_review: Object.freeze([
    'commercial demo language must identify static scaffold boundaries',
    'moderate advisory follow-up does not authorize dependency changes',
    'human review required before next tranche'
  ])
});

const trancheDefinitions = Object.freeze([
  ['SPEC_GAP-0236', 228, 'review-batch-file-manifest', 'Review batch file manifest', 'review_packaging'],
  ['SPEC_GAP-0237', 229, 'pr-description-evidence-template', 'PR evidence template', 'review_packaging'],
  ['SPEC_GAP-0238', 230, 'accepted-untracked-artifact-review-policy', 'Accepted untracked artifact review', 'review_packaging'],
  ['SPEC_GAP-0239', 231, 'generated-artifact-review-diff-policy', 'Generated artifact review diff policy', 'review_packaging'],
  ['SPEC_GAP-0240', 232, 'review-package-idempotence-checkpoint', 'Review package idempotence checkpoint', 'review_packaging'],
  ['SPEC_GAP-0241', 233, 'static-shell-route-reachability-matrix', 'Static shell route reachability matrix', 'static_shell_qa'],
  ['SPEC_GAP-0242', 234, 'static-shell-source-id-coverage-matrix', 'Static shell source ID coverage matrix', 'static_shell_qa'],
  ['SPEC_GAP-0243', 235, 'static-shell-disabled-control-coverage', 'Static shell disabled control coverage', 'static_shell_qa'],
  ['SPEC_GAP-0244', 236, 'static-shell-boundary-banner-consistency', 'Static shell boundary banner consistency', 'static_shell_qa'],
  ['SPEC_GAP-0245', 237, 'static-shell-crosslink-count-reconciliation', 'Static shell crosslink count reconciliation', 'static_shell_qa'],
  ['SPEC_GAP-0246', 238, 'static-shell-accessibility-label-matrix', 'Static shell accessibility label matrix', 'static_shell_qa'],
  ['SPEC_GAP-0247', 239, 'static-shell-keyboard-navigation-policy', 'Static shell keyboard navigation policy', 'static_shell_qa'],
  ['SPEC_GAP-0248', 240, 'static-shell-responsive-layout-evidence', 'Static shell responsive layout evidence', 'static_shell_qa'],
  ['SPEC_GAP-0249', 241, 'static-shell-unknown-route-safety', 'Static shell unknown route safety', 'static_shell_qa'],
  ['SPEC_GAP-0250', 242, 'static-shell-qa-checkpoint', 'Static shell QA checkpoint', 'static_shell_qa'],
  ['SPEC_GAP-0251', 243, 'generated-contract-consumer-import-matrix', 'Generated contract consumer import matrix', 'contract_integrity_evidence'],
  ['SPEC_GAP-0252', 244, 'generated-contract-count-lock-policy', 'Generated contract count lock policy', 'contract_integrity_evidence'],
  ['SPEC_GAP-0253', 245, 'openapi-disabled-operation-evidence', 'OpenAPI disabled operation evidence', 'contract_integrity_evidence'],
  ['SPEC_GAP-0254', 246, 'database-object-no-migration-evidence', 'Database object no-migration evidence', 'contract_integrity_evidence'],
  ['SPEC_GAP-0255', 247, 'event-catalog-no-runtime-evidence', 'Event catalog no-runtime evidence', 'contract_integrity_evidence'],
  ['SPEC_GAP-0256', 248, 'rbac-contract-no-enforcement-evidence', 'RBAC contract no-enforcement evidence', 'contract_integrity_evidence'],
  ['SPEC_GAP-0257', 249, 'test-reference-coverage-evidence', 'Test reference coverage evidence', 'contract_integrity_evidence'],
  ['SPEC_GAP-0258', 250, 'contract-integrity-review-checkpoint', 'Contract integrity review checkpoint', 'contract_integrity_evidence'],
  ['SPEC_GAP-0259', 251, 'governance-preview-output-redaction-hardening', 'Governance preview output redaction hardening', 'governance_preview_hardening'],
  ['SPEC_GAP-0260', 252, 'governance-preview-error-code-catalog', 'Governance preview error code catalog', 'governance_preview_hardening'],
  ['SPEC_GAP-0261', 253, 'denied-action-preview-review-evidence', 'Denied-action preview review evidence', 'governance_preview_hardening'],
  ['SPEC_GAP-0262', 254, 'break-glass-preview-review-evidence', 'Break-glass preview review evidence', 'governance_preview_hardening'],
  ['SPEC_GAP-0263', 255, 'consent-preview-review-evidence', 'Consent preview review evidence', 'governance_preview_hardening'],
  ['SPEC_GAP-0264', 256, 'audit-evidence-preview-review-evidence', 'Audit evidence preview review evidence', 'governance_preview_hardening'],
  ['SPEC_GAP-0265', 257, 'cross-runtime-forbidden-export-deep-scan', 'Cross-runtime forbidden export deep scan', 'governance_preview_hardening'],
  ['SPEC_GAP-0266', 258, 'governance-preview-checkpoint', 'Governance preview checkpoint', 'governance_preview_hardening'],
  ['SPEC_GAP-0267', 259, 'api-runtime-decision-input-checklist', 'API runtime decision input checklist', 'runtime_decision_checklists'],
  ['SPEC_GAP-0268', 260, 'api-client-transport-decision-input-checklist', 'API client transport decision input checklist', 'runtime_decision_checklists'],
  ['SPEC_GAP-0269', 261, 'event-runtime-decision-input-checklist', 'Event runtime decision input checklist', 'runtime_decision_checklists'],
  ['SPEC_GAP-0270', 262, 'workflow-routing-decision-input-checklist', 'Workflow routing decision input checklist', 'runtime_decision_checklists'],
  ['SPEC_GAP-0271', 263, 'audit-persistence-decision-input-checklist', 'Audit persistence decision input checklist', 'runtime_decision_checklists'],
  ['SPEC_GAP-0272', 264, 'rbac-enforcement-decision-input-checklist', 'RBAC enforcement decision input checklist', 'runtime_decision_checklists'],
  ['SPEC_GAP-0273', 265, 'synthetic-record-generation-decision-input-checklist', 'Synthetic record generation decision input checklist', 'runtime_decision_checklists'],
  ['SPEC_GAP-0274', 266, 'azure-provisioning-decision-input-checklist', 'Azure provisioning decision input checklist', 'runtime_decision_checklists'],
  ['SPEC_GAP-0275', 267, 'runtime-decision-packet-checkpoint', 'Runtime decision packet checkpoint', 'runtime_decision_checklists'],
  ['SPEC_GAP-0276', 268, 'commercial-demo-script-boundary', 'Commercial demo script boundary', 'commercial_release_review'],
  ['SPEC_GAP-0277', 269, 'commercial-readiness-claim-control', 'Commercial readiness claim control', 'commercial_release_review'],
  ['SPEC_GAP-0278', 270, 'reviewer-hand-off-index', 'Reviewer handoff index', 'commercial_release_review'],
  ['SPEC_GAP-0279', 271, 'risk-register-static-update', 'Risk register static update', 'commercial_release_review'],
  ['SPEC_GAP-0280', 272, 'release-notes-static-draft', 'Release notes static draft', 'commercial_release_review'],
  ['SPEC_GAP-0281', 273, 'staged-review-command-pack', 'Staged review command pack', 'commercial_release_review'],
  ['SPEC_GAP-0282', 274, 'moderate-advisory-follow-up-policy', 'Moderate advisory follow-up policy', 'commercial_release_review'],
  ['SPEC_GAP-0283', 275, 'final-static-readiness-evidence-pack', 'Final static readiness evidence pack', 'commercial_release_review'],
  ['SPEC_GAP-0284', 276, 'next-tranche-selection-options', 'Next tranche selection options', 'commercial_release_review'],
  ['SPEC_GAP-0285', 277, 'static-qa-release-review-checkpoint', 'Static QA release review checkpoint', 'commercial_release_review']
]);

function createStaticQaReleasePolicy([specGapId, spree, slug, target, category]) {
  return deepFreeze({
    specGapId,
    spree,
    status: 'resolved',
    selectedOption: 'option-1',
    implementation: 'metadata_only_static_qa_release_readiness_policy',
    target,
    category,
    sourceArtifacts: [
      'AGENTS.md',
      'docs/generated/build-ledger.md',
      'docs/generated/spec-index.md',
      'docs/generated/SPEC_GAPS.md',
      'packages/test-harness/src/index.mjs',
      `docs/spec-gaps/${specGapId}-${slug}.md`
    ],
    allowedPhiSafeEvidenceLabels,
    forbiddenSensitiveValues,
    activationPrerequisites: categoryPrerequisites[category],
    metadataOnly: true,
    sideEffectFree: true,
    nonAuthoritative: true,
    currentPhase: 'static_qa_release_readiness_metadata_only',
    ...disabledSafety
  });
}

export const staticQaReleaseReadinessPolicies = deepFreeze(trancheDefinitions.map(createStaticQaReleasePolicy));

export const staticQaReleaseReadinessPoliciesBySpecGapId = deepFreeze(
  Object.fromEntries(staticQaReleaseReadinessPolicies.map((policy) => [policy.specGapId, policy]))
);

export const staticQaReleaseReadinessPoliciesByCategory = deepFreeze(
  staticQaReleaseReadinessPolicies.reduce((accumulator, policy) => {
    accumulator[policy.category] ??= [];
    accumulator[policy.category].push(policy);
    return accumulator;
  }, {})
);

export const reviewBatchFileManifest = deepFreeze({
  specGapIds: staticQaReleaseReadinessPoliciesByCategory.review_packaging.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_review_batch_manifest',
  reviewBatches: [
    'runtime-governance metadata',
    'static shell coverage',
    'test harness evidence',
    'generated control artifacts',
    'CI/security scaffolding',
    'SPEC_GAP documents'
  ],
  stagesCommitsOrPushes: false,
  productBehaviorImplemented: false
});

export const staticShellQaEvidence = deepFreeze({
  ...buildStaticShellQaEvidenceReport(),
  validation: validateStaticShellQaEvidence()
});

export const generatedContractIntegrityReviewEvidence = deepFreeze({
  specGapIds: staticQaReleaseReadinessPoliciesByCategory.contract_integrity_evidence.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_generated_contract_integrity_review',
  counts: {
    modules: contracts.modules.length,
    screens: contracts.screens.length,
    routes: contracts.routes.length,
    openapiOperations: contracts.openapiOperations.length,
    databaseTables: contracts.database.tables.length,
    events: contracts.events.length,
    rbacPermissionRows: contracts.rbacPermissions.length,
    testReferences: contracts.testReferences.length,
    backlogItems: contracts.backlogItems.length
  },
  openApiDisabledOperationEvidence: openApiOperationCoverageMatrix.allRuntimeHandlersDisabled,
  databaseMigrationsCreated: databaseObjectCoverageMatrix.createsMigrations,
  eventRuntimeImplemented: eventContractCoverageMatrix.emitsEvents,
  rbacEnforcementImplemented: rbacContractCoverageMatrix.enforcesRbac,
  testReferencesAreMetadataOnly: testReferenceCoverageMatrix.productBehaviorImplemented === false,
  productBehaviorImplemented: false
});

export const governancePreviewHardeningEvidence = deepFreeze({
  specGapIds: staticQaReleaseReadinessPoliciesByCategory.governance_preview_hardening.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_governance_preview_hardening',
  previewOutputRedactionRequired: true,
  rawUnknownValueEchoAllowed: false,
  phiSafeErrorCodesOnly: true,
  auditEvidencePreviewCreatesRecords: auditEvidencePreviewValidatorContract.createsAuditRecords,
  deniedActionPreviewCreatesRecords: deniedActionAuditPreviewCompositionContract.createsDeniedActionAuditRecords,
  forbiddenExportsDetected: crossRuntimeForbiddenExportScan.forbiddenExportsDetected,
  enforcesRbacAbac: false,
  persistsAuditRecords: false,
  productBehaviorImplemented: false
});

export const runtimeDecisionInputChecklistIndex = deepFreeze({
  specGapIds: staticQaReleaseReadinessPoliciesByCategory.runtime_decision_checklists.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_runtime_decision_input_checklists',
  decisionAreas: [
    'API runtime',
    'API client transport',
    'event runtime',
    'workflow routing',
    'audit persistence',
    'RBAC enforcement',
    'synthetic record generation',
    'Azure provisioning'
  ],
  futureSpecGapDecisionRequired: true,
  executableRuntimeActivated: false,
  productBehaviorImplemented: false
});

export const commercialStaticReadinessEvidencePack = deepFreeze({
  specGapIds: staticQaReleaseReadinessPoliciesByCategory.commercial_release_review.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_static_readiness_evidence_pack',
  safeDemoBoundary: 'static scaffold, source-trace metadata, disabled shells, and readiness evidence only',
  readinessClaimControl: 'do not describe static scaffold as MVP, pilot, or production runtime readiness',
  moderateAdvisoryTrackedAsFollowUp: true,
  dependencyUpgradePerformed: false,
  prCreated: false,
  humanReviewRequired: true,
  productBehaviorImplemented: false
});

export function buildStaticQaReleaseReadinessReport() {
  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    },
    policyCount: staticQaReleaseReadinessPolicies.length,
    categoryCounts: Object.fromEntries(
      Object.entries(staticQaReleaseReadinessPoliciesByCategory).map(([category, policies]) => [category, policies.length])
    ),
    policies: staticQaReleaseReadinessPolicies,
    reviewBatchFileManifest,
    staticShellQaEvidence,
    generatedContractIntegrityReviewEvidence,
    governancePreviewHardeningEvidence,
    runtimeDecisionInputChecklistIndex,
    commercialStaticReadinessEvidencePack,
    safety: disabledSafety
  });
}

export function validateStaticQaReleaseReadiness() {
  const report = buildStaticQaReleaseReadinessReport();
  const errors = [];

  if (report.sourceHealth.generatedSpecGaps !== 0) errors.push('generated spec gaps must remain zero');
  if (report.sourceHealth.productBehaviorImplemented !== false) errors.push('product behavior must remain disabled');
  if (report.policyCount !== 50) errors.push('exactly fifty static QA release readiness policies are required');
  if (report.categoryCounts.review_packaging !== 5) errors.push('review packaging policy count must be 5');
  if (report.categoryCounts.static_shell_qa !== 10) errors.push('static shell QA policy count must be 10');
  if (report.categoryCounts.contract_integrity_evidence !== 8) errors.push('contract integrity policy count must be 8');
  if (report.categoryCounts.governance_preview_hardening !== 8) errors.push('governance preview hardening policy count must be 8');
  if (report.categoryCounts.runtime_decision_checklists !== 9) errors.push('runtime decision checklist policy count must be 9');
  if (report.categoryCounts.commercial_release_review !== 10) errors.push('commercial release review policy count must be 10');
  if (report.staticShellQaEvidence.validation.ok !== true) errors.push('static shell QA evidence validation must pass');
  if (report.generatedContractIntegrityReviewEvidence.counts.modules !== 36) errors.push('module count must remain 36');
  if (report.generatedContractIntegrityReviewEvidence.counts.routes !== 180) errors.push('route count must remain 180');
  if (report.generatedContractIntegrityReviewEvidence.counts.openapiOperations !== 1278) errors.push('OpenAPI operation count must remain 1278');
  if (report.governancePreviewHardeningEvidence.rawUnknownValueEchoAllowed !== false) errors.push('governance previews must not echo raw values');
  if (report.runtimeDecisionInputChecklistIndex.executableRuntimeActivated !== false) errors.push('runtime decision checklists must not activate runtime');
  if (report.commercialStaticReadinessEvidencePack.humanReviewRequired !== true) errors.push('commercial static readiness pack must require human review');

  for (const policy of report.policies) {
    if (policy.status !== 'resolved' || policy.selectedOption !== 'option-1') {
      errors.push(`${policy.specGapId} must be resolved with option 1`);
    }

    if (
      policy.productBehaviorImplemented !== false ||
      policy.enforcesRbacAbac !== false ||
      policy.persistsAuditRecords !== false ||
      policy.startsApiServers !== false ||
      policy.registersEndpointHandlers !== false ||
      policy.performsHttpRequests !== false ||
      policy.emitsEvents !== false ||
      policy.replaysEvents !== false ||
      policy.implementsWorkflowRouting !== false ||
      policy.provisionsAzureResources !== false ||
      policy.createsSyntheticPatientRecords !== false ||
      policy.upgradesDependencies !== false ||
      policy.stagesCommitsOrPushes !== false
    ) {
      errors.push(`${policy.specGapId} must remain metadata-only with runtime, dependency, and git side effects disabled`);
    }
  }

  return deepFreeze({
    ok: errors.length === 0,
    errors,
    report
  });
}
