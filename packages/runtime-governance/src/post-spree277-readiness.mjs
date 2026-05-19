import { contracts } from '../../contracts/src/index.mjs';
import {
  buildPostSpree277StaticShellQaReport,
  validatePostSpree277StaticShellQa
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
  opensPullRequests: false,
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
  'backlog item ID',
  'readiness gate ID',
  'disabled behavior flag',
  'command label',
  'advisory severity label',
  'decision packet label'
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
  review_stabilization: Object.freeze([
    'preserve accepted dirty worktree artifacts',
    'stage, commit, push, and PR creation require a separate explicit request',
    'review order remains advisory metadata only'
  ]),
  static_shell_qa_depth: Object.freeze([
    'static shell routes remain disabled source-detail surfaces',
    'unknown routes must not infer new screens',
    'visual regression baselines require a separate explicit request'
  ]),
  generated_control_integrity: Object.freeze([
    'generated source index remains zero-gap',
    'contract counts remain source-backed',
    'generated docs remain controls and not product authorities'
  ]),
  ci_security_evidence: Object.freeze([
    'GitHub settings are not mutated',
    'moderate advisory follow-up does not authorize dependency changes',
    'high and critical advisory gates remain blocking'
  ]),
  governance_preview_proof: Object.freeze([
    'preview helpers remain non-authoritative',
    'raw unknown values are never echoed',
    'no enforcement or audit persistence'
  ]),
  runtime_activation_decision_packets_v2: Object.freeze([
    'future runtime activation requires explicit SPEC_GAP decision',
    'future implementation must define tests and safety controls',
    'human review required before activation'
  ])
});

const trancheDefinitions = Object.freeze([
  ['SPEC_GAP-0286', 278, 'worktree-review-batch-index-v2', 'Worktree review batch index v2', 'review_stabilization'],
  ['SPEC_GAP-0287', 279, 'accepted-untracked-artifact-staging-readiness', 'Accepted untracked artifact staging readiness', 'review_stabilization'],
  ['SPEC_GAP-0288', 280, 'review-diff-size-risk-policy', 'Review diff size risk policy', 'review_stabilization'],
  ['SPEC_GAP-0289', 281, 'review-order-and-owner-map', 'Review order and owner map', 'review_stabilization'],
  ['SPEC_GAP-0290', 282, 'generated-doc-review-boundary', 'Generated doc review boundary', 'review_stabilization'],
  ['SPEC_GAP-0291', 283, 'pr-summary-traceability-matrix', 'PR summary traceability matrix', 'review_stabilization'],
  ['SPEC_GAP-0292', 284, 'review-command-idempotence-v2', 'Review command idempotence v2', 'review_stabilization'],
  ['SPEC_GAP-0293', 285, 'worktree-review-checkpoint-v2', 'Worktree review checkpoint v2', 'review_stabilization'],
  ['SPEC_GAP-0294', 286, 'static-shell-route-url-inventory', 'Static shell route URL inventory', 'static_shell_qa_depth'],
  ['SPEC_GAP-0295', 287, 'static-shell-route-param-policy', 'Static shell route param policy', 'static_shell_qa_depth'],
  ['SPEC_GAP-0296', 288, 'static-shell-not-found-evidence', 'Static shell not-found evidence', 'static_shell_qa_depth'],
  ['SPEC_GAP-0297', 289, 'static-shell-source-reference-render-policy', 'Static shell source reference render policy', 'static_shell_qa_depth'],
  ['SPEC_GAP-0298', 290, 'static-shell-disabled-action-taxonomy', 'Static shell disabled action taxonomy', 'static_shell_qa_depth'],
  ['SPEC_GAP-0299', 291, 'static-shell-disabled-action-test-matrix', 'Static shell disabled action test matrix', 'static_shell_qa_depth'],
  ['SPEC_GAP-0300', 292, 'static-shell-crosslink-render-contract', 'Static shell crosslink render contract', 'static_shell_qa_depth'],
  ['SPEC_GAP-0301', 293, 'static-shell-accessibility-regression-pack', 'Static shell accessibility regression pack', 'static_shell_qa_depth'],
  ['SPEC_GAP-0302', 294, 'static-shell-visual-regression-readiness-policy', 'Static shell visual regression readiness policy', 'static_shell_qa_depth'],
  ['SPEC_GAP-0303', 295, 'static-shell-qa-checkpoint-v2', 'Static shell QA checkpoint v2', 'static_shell_qa_depth'],
  ['SPEC_GAP-0304', 296, 'contract-count-snapshot-v2', 'Contract count snapshot v2', 'generated_control_integrity'],
  ['SPEC_GAP-0305', 297, 'contract-source-hash-review-policy', 'Contract source hash review policy', 'generated_control_integrity'],
  ['SPEC_GAP-0306', 298, 'openapi-operation-disabled-route-crosscheck', 'OpenAPI operation disabled route crosscheck', 'generated_control_integrity'],
  ['SPEC_GAP-0307', 299, 'database-object-static-boundary-v2', 'Database object static boundary v2', 'generated_control_integrity'],
  ['SPEC_GAP-0308', 300, 'event-catalog-static-boundary-v2', 'Event catalog static boundary v2', 'generated_control_integrity'],
  ['SPEC_GAP-0309', 301, 'rbac-static-boundary-v2', 'RBAC static boundary v2', 'generated_control_integrity'],
  ['SPEC_GAP-0310', 302, 'test-reference-static-boundary-v2', 'Test reference static boundary v2', 'generated_control_integrity'],
  ['SPEC_GAP-0311', 303, 'backlog-static-boundary-v2', 'Backlog static boundary v2', 'generated_control_integrity'],
  ['SPEC_GAP-0312', 304, 'generated-control-integrity-checkpoint-v2', 'Generated control integrity checkpoint v2', 'generated_control_integrity'],
  ['SPEC_GAP-0313', 305, 'ci-required-checks-finalization-pack', 'CI required checks finalization pack', 'ci_security_evidence'],
  ['SPEC_GAP-0314', 306, 'ci-security-advisory-review-pack', 'CI security advisory review pack', 'ci_security_evidence'],
  ['SPEC_GAP-0315', 307, 'sensitive-artifact-scan-evidence-v2', 'Sensitive artifact scan evidence v2', 'ci_security_evidence'],
  ['SPEC_GAP-0316', 308, 'dependabot-review-boundary-v2', 'Dependabot review boundary v2', 'ci_security_evidence'],
  ['SPEC_GAP-0317', 309, 'github-actions-permissions-evidence-v2', 'GitHub Actions permissions evidence v2', 'ci_security_evidence'],
  ['SPEC_GAP-0318', 310, 'ci-idempotence-checkpoint-v2', 'CI idempotence checkpoint v2', 'ci_security_evidence'],
  ['SPEC_GAP-0319', 311, 'governance-preview-redaction-regression-pack', 'Governance preview redaction regression pack', 'governance_preview_proof'],
  ['SPEC_GAP-0320', 312, 'governance-preview-error-shape-stability', 'Governance preview error shape stability', 'governance_preview_proof'],
  ['SPEC_GAP-0321', 313, 'denied-action-preview-non-enforcement-proof', 'Denied-action preview non-enforcement proof', 'governance_preview_proof'],
  ['SPEC_GAP-0322', 314, 'break-glass-preview-non-execution-proof', 'Break-glass preview non-execution proof', 'governance_preview_proof'],
  ['SPEC_GAP-0323', 315, 'consent-preview-non-evaluation-proof', 'Consent preview non-evaluation proof', 'governance_preview_proof'],
  ['SPEC_GAP-0324', 316, 'audit-preview-non-persistence-proof', 'Audit preview non-persistence proof', 'governance_preview_proof'],
  ['SPEC_GAP-0325', 317, 'cross-package-forbidden-export-regression', 'Cross-package forbidden export regression', 'governance_preview_proof'],
  ['SPEC_GAP-0326', 318, 'governance-preview-checkpoint-v2', 'Governance preview checkpoint v2', 'governance_preview_proof'],
  ['SPEC_GAP-0327', 319, 'runtime-activation-prerequisite-scorecard', 'Runtime activation prerequisite scorecard', 'runtime_activation_decision_packets_v2'],
  ['SPEC_GAP-0328', 320, 'api-runtime-human-decision-packet-v2', 'API runtime human decision packet v2', 'runtime_activation_decision_packets_v2'],
  ['SPEC_GAP-0329', 321, 'api-client-human-decision-packet-v2', 'API client human decision packet v2', 'runtime_activation_decision_packets_v2'],
  ['SPEC_GAP-0330', 322, 'event-runtime-human-decision-packet-v2', 'Event runtime human decision packet v2', 'runtime_activation_decision_packets_v2'],
  ['SPEC_GAP-0331', 323, 'audit-persistence-human-decision-packet-v2', 'Audit persistence human decision packet v2', 'runtime_activation_decision_packets_v2'],
  ['SPEC_GAP-0332', 324, 'rbac-enforcement-human-decision-packet-v2', 'RBAC enforcement human decision packet v2', 'runtime_activation_decision_packets_v2'],
  ['SPEC_GAP-0333', 325, 'workflow-routing-human-decision-packet-v2', 'Workflow routing human decision packet v2', 'runtime_activation_decision_packets_v2'],
  ['SPEC_GAP-0334', 326, 'runtime-activation-review-checkpoint-v2', 'Runtime activation review checkpoint v2', 'runtime_activation_decision_packets_v2'],
  ['SPEC_GAP-0335', 327, 'next-safe-lane-selection-checkpoint', 'Next safe lane selection checkpoint', 'runtime_activation_decision_packets_v2']
]);

function createPostSpree277Policy([specGapId, spree, slug, target, category]) {
  return deepFreeze({
    specGapId,
    spree,
    status: 'resolved',
    selectedOption: 'option-1',
    implementation: 'metadata_only_post_spree_277_review_stabilization_policy',
    target,
    category,
    sourceArtifacts: [
      'AGENTS.md',
      'docs/generated/build-ledger.md',
      'docs/generated/spec-index.md',
      'docs/generated/SPEC_GAPS.md',
      'packages/runtime-governance/src/post-spree277-readiness.mjs',
      'packages/test-harness/src/index.mjs',
      `docs/spec-gaps/${specGapId}-${slug}.md`
    ],
    allowedPhiSafeEvidenceLabels,
    forbiddenSensitiveValues,
    activationPrerequisites: categoryPrerequisites[category],
    metadataOnly: true,
    sideEffectFree: true,
    nonAuthoritative: true,
    currentPhase: 'post_spree_277_review_stabilization_metadata_only',
    ...disabledSafety
  });
}

export const postSpree277ReadinessPolicies = deepFreeze(trancheDefinitions.map(createPostSpree277Policy));

export const postSpree277ReadinessPoliciesBySpecGapId = deepFreeze(
  Object.fromEntries(postSpree277ReadinessPolicies.map((policy) => [policy.specGapId, policy]))
);

export const postSpree277ReadinessPoliciesByCategory = deepFreeze(
  postSpree277ReadinessPolicies.reduce((accumulator, policy) => {
    accumulator[policy.category] ??= [];
    accumulator[policy.category].push(policy);
    return accumulator;
  }, {})
);

export const reviewStabilizationPolicies = postSpree277ReadinessPoliciesByCategory.review_stabilization;
export const staticShellQaDepthPolicies = postSpree277ReadinessPoliciesByCategory.static_shell_qa_depth;
export const generatedControlIntegrityPolicies = postSpree277ReadinessPoliciesByCategory.generated_control_integrity;
export const ciSecurityEvidencePolicies = postSpree277ReadinessPoliciesByCategory.ci_security_evidence;
export const governancePreviewProofPolicies = postSpree277ReadinessPoliciesByCategory.governance_preview_proof;
export const runtimeActivationDecisionPacketsV2 = deepFreeze(
  postSpree277ReadinessPoliciesByCategory.runtime_activation_decision_packets_v2.map((policy) =>
    Object.freeze({
      specGapId: policy.specGapId,
      target: policy.target,
      status: policy.status,
      selectedOption: policy.selectedOption,
      futureSpecGapDecisionRequired: true,
      humanReviewRequired: true,
      executableRuntimeActivated: false,
      productBehaviorImplemented: false
    })
  )
);

export const reviewStabilizationEvidence = deepFreeze({
  specGapIds: reviewStabilizationPolicies.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_review_stabilization',
  reviewBatches: [
    'accepted untracked artifacts',
    'generated controls',
    'runtime-governance metadata',
    'test-harness evidence',
    'static shell coverage',
    'CI/security scaffolding',
    'SPEC_GAP documents'
  ],
  generatedDocsAreProductAuthority: false,
  stagesCommitsOrPushes: false,
  opensPullRequests: false,
  productBehaviorImplemented: false
});

export const staticShellQaDepthEvidence = deepFreeze({
  ...buildPostSpree277StaticShellQaReport(),
  validation: validatePostSpree277StaticShellQa()
});

export const generatedControlIntegrityEvidenceV2 = deepFreeze({
  specGapIds: generatedControlIntegrityPolicies.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_generated_control_integrity_v2',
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
  openApiHandlersImplemented: !openApiOperationCoverageMatrix.allRuntimeHandlersDisabled,
  databaseMigrationsCreated: databaseObjectCoverageMatrix.createsMigrations,
  eventRuntimeImplemented: eventContractCoverageMatrix.emitsEvents,
  rbacEnforcementImplemented: rbacContractCoverageMatrix.enforcesRbac,
  testReferencesAreImplementationClaims: testReferenceCoverageMatrix.productBehaviorImplemented !== false,
  productBehaviorImplemented: false
});

export const ciSecurityEvidencePackV2 = deepFreeze({
  specGapIds: ciSecurityEvidencePolicies.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_ci_security_evidence_v2',
  recommendedRequiredChecks: [
    'pnpm spec:index --check',
    'pnpm contracts:check',
    'pnpm lint',
    'pnpm typecheck',
    'pnpm test',
    'pnpm ci:security',
    'NEXT_TELEMETRY_DISABLED=1 pnpm build',
    'git diff --check'
  ],
  highCriticalAdvisoryGate: 'blocking',
  moderateAdvisoryTrackedAsFollowUp: true,
  dependencyUpgradePerformed: false,
  githubSettingsMutated: false,
  productBehaviorImplemented: false
});

export const governancePreviewProofEvidence = deepFreeze({
  specGapIds: governancePreviewProofPolicies.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_governance_preview_proof',
  rawUnknownValueEchoAllowed: false,
  phiSafeErrorShapeOnly: true,
  deniedActionPreviewDeniesRealActions: false,
  deniedActionPreviewCreatesAuditRecords: deniedActionAuditPreviewCompositionContract.createsDeniedActionAuditRecords,
  auditPreviewCreatesRecords: auditEvidencePreviewValidatorContract.createsAuditRecords,
  auditPreviewPersistsRecords: auditEvidencePreviewValidatorContract.persistsAuditRecords,
  breakGlassPreviewExecutesSessions: false,
  consentPreviewEvaluatesConsent: false,
  forbiddenExportsDetected: crossRuntimeForbiddenExportScan.forbiddenExportsDetected,
  productBehaviorImplemented: false
});

export const runtimeActivationPrerequisiteScorecard = deepFreeze({
  specGapId: 'SPEC_GAP-0327',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_runtime_activation_scorecard',
  areas: [
    'API runtime',
    'API client transport',
    'event runtime',
    'workflow routing',
    'audit persistence',
    'RBAC enforcement',
    'Azure provisioning',
    'synthetic fixtures'
  ],
  readyForExecutableRuntime: false,
  futureSpecGapDecisionRequired: true,
  productBehaviorImplemented: false
});

export function buildPostSpree277ReadinessReport() {
  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    },
    policyCount: postSpree277ReadinessPolicies.length,
    categoryCounts: Object.fromEntries(
      Object.entries(postSpree277ReadinessPoliciesByCategory).map(([category, policies]) => [category, policies.length])
    ),
    policies: postSpree277ReadinessPolicies,
    reviewStabilizationEvidence,
    staticShellQaDepthEvidence,
    generatedControlIntegrityEvidenceV2,
    ciSecurityEvidencePackV2,
    governancePreviewProofEvidence,
    runtimeActivationPrerequisiteScorecard,
    runtimeActivationDecisionPacketsV2,
    safety: disabledSafety
  });
}

export function validatePostSpree277Readiness() {
  const report = buildPostSpree277ReadinessReport();
  const errors = [];

  if (report.sourceHealth.generatedSpecGaps !== 0) errors.push('generated spec gaps must remain zero');
  if (report.sourceHealth.productBehaviorImplemented !== false) errors.push('product behavior must remain disabled');
  if (report.policyCount !== 50) errors.push('exactly fifty post-Spree 277 policies are required');
  if (report.categoryCounts.review_stabilization !== 8) errors.push('review stabilization policy count must be 8');
  if (report.categoryCounts.static_shell_qa_depth !== 10) errors.push('static shell QA depth policy count must be 10');
  if (report.categoryCounts.generated_control_integrity !== 9) errors.push('generated control integrity policy count must be 9');
  if (report.categoryCounts.ci_security_evidence !== 6) errors.push('CI/security evidence policy count must be 6');
  if (report.categoryCounts.governance_preview_proof !== 8) errors.push('governance preview proof policy count must be 8');
  if (report.categoryCounts.runtime_activation_decision_packets_v2 !== 9) errors.push('runtime activation decision packet count must be 9');
  if (report.staticShellQaDepthEvidence.validation.ok !== true) errors.push('post-Spree 277 static shell QA validation must pass');
  if (report.generatedControlIntegrityEvidenceV2.counts.modules !== 36) errors.push('module count must remain 36');
  if (report.generatedControlIntegrityEvidenceV2.counts.routes !== 180) errors.push('route count must remain 180');
  if (report.generatedControlIntegrityEvidenceV2.counts.openapiOperations !== 1278) errors.push('OpenAPI operation count must remain 1278');
  if (report.ciSecurityEvidencePackV2.githubSettingsMutated !== false) errors.push('GitHub settings must not be mutated');
  if (report.ciSecurityEvidencePackV2.dependencyUpgradePerformed !== false) errors.push('dependency upgrades must remain out of scope');
  if (report.governancePreviewProofEvidence.rawUnknownValueEchoAllowed !== false) errors.push('governance previews must not echo raw values');
  if (report.governancePreviewProofEvidence.forbiddenExportsDetected.length !== 0) errors.push('forbidden runtime exports must remain absent');
  if (report.runtimeActivationPrerequisiteScorecard.readyForExecutableRuntime !== false) errors.push('runtime scorecard must not mark executable runtime ready');
  if (report.runtimeActivationDecisionPacketsV2.length !== 9) errors.push('nine runtime activation decision packets are required');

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
      policy.stagesCommitsOrPushes !== false ||
      policy.opensPullRequests !== false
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
