import { contracts } from '../../contracts/src/index.mjs';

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
  destructiveResetUsed: false,
  acceptedArtifactsDeleted: false,
  stagesCommitsOrPushes: false,
  mutatesGitHubSettings: false,
  enforcesRbacAbac: false,
  authorizesActions: false,
  deniesRealActions: false,
  createsDeniedActionAuditRecords: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  writesAuditStorage: false,
  startsApiServers: false,
  registersEndpointHandlers: false,
  performsHttpRequests: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
  consumesEvents: false,
  routesEvents: false,
  replaysEvents: false,
  createsDeadLetters: false,
  implementsWorkflowRouting: false,
  performsWriteback: false,
  provisionsAzureResources: false,
  storesSecrets: false,
  createsSyntheticPatientRecords: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productBehaviorImplemented: false
});

const allowedPhiSafeEvidenceLabels = Object.freeze([
  'file category label',
  'source artifact reference',
  'SPEC_GAP ID',
  'build ledger section',
  'package name',
  'script name',
  'workflow filename',
  'route count',
  'module count',
  'screen count',
  'generated contract count',
  'readiness gate ID',
  'review status label',
  'disabled behavior flag'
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
  'patient-like records'
]);

const categoryPrerequisites = Object.freeze({
  worktree_cleanup: Object.freeze([
    'preserve accepted untracked source and SPEC_GAP artifacts',
    'do not use destructive git reset or checkout commands',
    'clean or quarantine ignored build/cache output only when verified ignored'
  ]),
  ci_release_security: Object.freeze([
    'GitHub settings changes require human action outside this metadata tranche',
    'dependency upgrades require a separate source-backed task',
    'security scan suppressions require documented false-positive evidence'
  ]),
  runtime_decision_packets: Object.freeze([
    'future explicit runtime activation SPEC_GAP decision',
    'future executable implementation plan with tests',
    'human review before RBAC, audit, API, client, event, workflow, fixture, or Azure runtime behavior'
  ]),
  static_shell_review_evidence: Object.freeze([
    'static shell routes remain disabled source-detail surfaces',
    'no permission-aware navigation or workflow routing',
    'no telemetry, runtime observability, or product error handling activation'
  ]),
  commercial_review_checkpoint: Object.freeze([
    'human review before commercial demo claims',
    'human review before architecture migration',
    'human review before selecting runtime activation or the next static tranche'
  ])
});

const trancheDefinitions = Object.freeze([
  ['SPEC_GAP-0206', 198, 'worktree-inventory-and-cleanup-policy', 'Worktree inventory policy', 'worktree_cleanup'],
  ['SPEC_GAP-0207', 199, 'accepted-artifact-preservation-policy', 'Accepted artifact preservation policy', 'worktree_cleanup'],
  ['SPEC_GAP-0208', 200, 'ignored-build-output-cleanup-policy', 'Ignored build output cleanup policy', 'worktree_cleanup'],
  ['SPEC_GAP-0209', 201, 'generated-control-idempotence-after-cleanup', 'Generated-control idempotence after cleanup', 'worktree_cleanup'],
  ['SPEC_GAP-0210', 202, 'pr-batch-boundary-policy', 'PR batch boundary policy', 'worktree_cleanup'],
  ['SPEC_GAP-0211', 203, 'worktree-cleanup-review-checkpoint', 'Worktree cleanup review checkpoint', 'worktree_cleanup'],
  ['SPEC_GAP-0212', 204, 'ci-required-checks-readiness-matrix', 'CI required checks readiness matrix', 'ci_release_security'],
  ['SPEC_GAP-0213', 205, 'dependabot-advisory-triage-runbook', 'Dependabot advisory triage runbook', 'ci_release_security'],
  ['SPEC_GAP-0214', 206, 'github-actions-permission-hardening-review', 'GitHub Actions permission hardening review', 'ci_release_security'],
  ['SPEC_GAP-0215', 207, 'security-scan-false-positive-policy', 'Security scan false-positive policy', 'ci_release_security'],
  ['SPEC_GAP-0216', 208, 'release-evidence-automation-preview', 'Release evidence automation preview', 'ci_release_security'],
  ['SPEC_GAP-0217', 209, 'runtime-activation-decision-packet-index', 'Runtime activation decision packet index', 'runtime_decision_packets'],
  ['SPEC_GAP-0218', 210, 'rbac-enforcement-activation-decision-packet', 'RBAC enforcement activation decision packet', 'runtime_decision_packets'],
  ['SPEC_GAP-0219', 211, 'audit-persistence-activation-decision-packet', 'Audit persistence activation decision packet', 'runtime_decision_packets'],
  ['SPEC_GAP-0220', 212, 'api-runtime-activation-decision-packet', 'API runtime activation decision packet', 'runtime_decision_packets'],
  ['SPEC_GAP-0221', 213, 'api-client-transport-activation-decision-packet', 'API client transport activation decision packet', 'runtime_decision_packets'],
  ['SPEC_GAP-0222', 214, 'event-runtime-activation-decision-packet', 'Event runtime activation decision packet', 'runtime_decision_packets'],
  ['SPEC_GAP-0223', 215, 'workflow-routing-activation-decision-packet', 'Workflow routing activation decision packet', 'runtime_decision_packets'],
  ['SPEC_GAP-0224', 216, 'synthetic-record-generation-decision-packet', 'Synthetic record generation decision packet', 'runtime_decision_packets'],
  ['SPEC_GAP-0225', 217, 'azure-provisioning-decision-packet', 'Azure provisioning decision packet', 'runtime_decision_packets'],
  ['SPEC_GAP-0226', 218, 'static-shell-accessibility-evidence-index', 'Static shell accessibility evidence index', 'static_shell_review_evidence'],
  ['SPEC_GAP-0227', 219, 'static-shell-performance-budget-policy', 'Static shell performance budget policy', 'static_shell_review_evidence'],
  ['SPEC_GAP-0228', 220, 'static-shell-observability-placeholder-policy', 'Static shell observability placeholder policy', 'static_shell_review_evidence'],
  ['SPEC_GAP-0229', 221, 'static-shell-error-boundary-review', 'Static shell error boundary review', 'static_shell_review_evidence'],
  ['SPEC_GAP-0230', 222, 'static-shell-navigation-review-evidence', 'Static shell navigation review evidence', 'static_shell_review_evidence'],
  ['SPEC_GAP-0231', 223, 'static-shell-security-privacy-content-review', 'Static shell security privacy content review', 'static_shell_review_evidence'],
  ['SPEC_GAP-0232', 224, 'commercial-demo-boundary-pack', 'Commercial demo boundary pack', 'commercial_review_checkpoint'],
  ['SPEC_GAP-0233', 225, 'architecture-decision-record-index', 'Architecture decision record index', 'commercial_review_checkpoint'],
  ['SPEC_GAP-0234', 226, 'human-review-package-checkpoint', 'Human review package checkpoint', 'commercial_review_checkpoint'],
  ['SPEC_GAP-0235', 227, 'next-runtime-or-static-tranche-selection-checkpoint', 'Next runtime or static tranche selection checkpoint', 'commercial_review_checkpoint']
]);

function createReviewReadinessPolicy([specGapId, spree, slug, target, category]) {
  return deepFreeze({
    specGapId,
    spree,
    status: 'resolved',
    selectedOption: 'option-1',
    implementation: 'metadata_only_review_readiness_policy',
    target,
    category,
    sourceArtifacts: [
      'AGENTS.md',
      'docs/generated/build-ledger.md',
      'docs/generated/spec-index.md',
      'docs/generated/SPEC_GAPS.md',
      `docs/spec-gaps/${specGapId}-${slug}.md`
    ],
    allowedPhiSafeEvidenceLabels,
    forbiddenSensitiveValues,
    activationPrerequisites: categoryPrerequisites[category],
    metadataOnly: true,
    sideEffectFree: true,
    nonAuthoritative: true,
    currentPhase: 'human_review_readiness_metadata_only',
    ...disabledSafety
  });
}

export const reviewReadinessPolicies = deepFreeze(trancheDefinitions.map(createReviewReadinessPolicy));

export const reviewReadinessPoliciesBySpecGapId = deepFreeze(
  Object.fromEntries(reviewReadinessPolicies.map((policy) => [policy.specGapId, policy]))
);

export const reviewReadinessPoliciesByCategory = deepFreeze(
  reviewReadinessPolicies.reduce((accumulator, policy) => {
    accumulator[policy.category] ??= [];
    accumulator[policy.category].push(policy);
    return accumulator;
  }, {})
);

export const worktreeCleanupReviewEvidence = deepFreeze({
  specGapIds: reviewReadinessPoliciesByCategory.worktree_cleanup.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_worktree_cleanup_evidence',
  reviewGroups: [
    'CI/security scaffolding',
    'static shell coverage',
    'runtime-governance metadata',
    'test harness updates',
    'generated control artifacts',
    'SPEC_GAP documents',
    'ignored build/cache output'
  ],
  acceptedArtifactsPreserved: true,
  ignoredBuildOutputOnlyCleanupPolicy: true,
  destructiveResetUsed: false,
  stagesCommitsOrPushes: false,
  productBehaviorImplemented: false
});

export const ciReleaseSecurityReadinessMatrix = deepFreeze({
  specGapIds: reviewReadinessPoliciesByCategory.ci_release_security.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_ci_release_security_matrix',
  recommendedRequiredChecks: [
    'pnpm spec:index --check',
    'pnpm contracts:check',
    'pnpm lint',
    'pnpm typecheck',
    'pnpm test',
    'pnpm ci:security',
    'NEXT_TELEMETRY_DISABLED=1 pnpm build',
    'dependency-review'
  ],
  githubSettingsMutated: false,
  dependencyUpgradesPerformed: false,
  scanSuppressionsAdded: false,
  productBehaviorImplemented: false
});

export const runtimeActivationDecisionPacketIndex = deepFreeze({
  specGapIds: reviewReadinessPoliciesByCategory.runtime_decision_packets.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_runtime_activation_decision_packet_index',
  activationAreas: [
    'RBAC/ABAC enforcement',
    'audit persistence',
    'API endpoint runtime',
    'API client transport',
    'event runtime',
    'workflow routing',
    'synthetic record generation',
    'Azure provisioning'
  ],
  futureSpecGapDecisionRequired: true,
  executableRuntimeActivated: false,
  productBehaviorImplemented: false
});

export const staticShellReviewEvidenceIndex = deepFreeze({
  specGapIds: reviewReadinessPoliciesByCategory.static_shell_review_evidence.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_static_shell_review_evidence_index',
  moduleCount: contracts.modules.length,
  screenCount: contracts.screens.length,
  routeCount: contracts.routes.length,
  accessibilityEvidenceOnly: true,
  performancePolicyOnly: true,
  telemetryImplemented: false,
  permissionAwareNavigationImplemented: false,
  productBehaviorImplemented: false
});

export const commercialReviewCheckpointPackage = deepFreeze({
  specGapIds: reviewReadinessPoliciesByCategory.commercial_review_checkpoint.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_commercial_review_checkpoint_package',
  safeDemoBoundary:
    'static source-detail shells, generated contract metadata, disabled runtime boundaries, and source-trace review evidence only',
  architectureMigrationPerformed: false,
  prCreated: false,
  humanReviewRequiredBeforeNextRuntimeSelection: true,
  productBehaviorImplemented: false
});

export function buildReviewReadinessReport() {
  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    },
    policyCount: reviewReadinessPolicies.length,
    categoryCounts: Object.fromEntries(
      Object.entries(reviewReadinessPoliciesByCategory).map(([category, policies]) => [category, policies.length])
    ),
    policies: reviewReadinessPolicies,
    worktreeCleanupReviewEvidence,
    ciReleaseSecurityReadinessMatrix,
    runtimeActivationDecisionPacketIndex,
    staticShellReviewEvidenceIndex,
    commercialReviewCheckpointPackage,
    safety: disabledSafety
  });
}

export function validateReviewReadinessPolicies() {
  const report = buildReviewReadinessReport();
  const errors = [];

  if (report.sourceHealth.generatedSpecGaps !== 0) errors.push('generated spec gaps must remain zero');
  if (report.sourceHealth.productBehaviorImplemented !== false) errors.push('product behavior must remain disabled');
  if (report.policyCount !== 30) errors.push('exactly thirty review readiness policies are required');
  if (report.categoryCounts.worktree_cleanup !== 6) errors.push('worktree cleanup policy count must be 6');
  if (report.categoryCounts.ci_release_security !== 5) errors.push('CI/release security policy count must be 5');
  if (report.categoryCounts.runtime_decision_packets !== 9) errors.push('runtime decision packet policy count must be 9');
  if (report.categoryCounts.static_shell_review_evidence !== 6) errors.push('static shell review evidence policy count must be 6');
  if (report.categoryCounts.commercial_review_checkpoint !== 4) errors.push('commercial review checkpoint policy count must be 4');

  for (const policy of report.policies) {
    if (policy.status !== 'resolved' || policy.selectedOption !== 'option-1') {
      errors.push(`${policy.specGapId} must be resolved with option 1`);
    }

    if (
      policy.destructiveResetUsed !== false ||
      policy.acceptedArtifactsDeleted !== false ||
      policy.stagesCommitsOrPushes !== false ||
      policy.mutatesGitHubSettings !== false ||
      policy.enforcesRbacAbac !== false ||
      policy.persistsAuditRecords !== false ||
      policy.startsApiServers !== false ||
      policy.registersEndpointHandlers !== false ||
      policy.performsHttpRequests !== false ||
      policy.emitsEvents !== false ||
      policy.implementsWorkflowRouting !== false ||
      policy.provisionsAzureResources !== false ||
      policy.createsSyntheticPatientRecords !== false ||
      policy.productBehaviorImplemented !== false
    ) {
      errors.push(`${policy.specGapId} must remain metadata-only with cleanup/runtime side effects disabled`);
    }
  }

  return deepFreeze({
    ok: errors.length === 0,
    errors,
    report
  });
}
