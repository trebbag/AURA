import { contracts } from '../../contracts/src/index.mjs';
import {
  buildPostSpree327ReviewPackagingHarnessReport,
  validatePostSpree327ReviewPackagingHarness
} from '../../test-harness/src/index.mjs';
import {
  buildPostSpree277ReadinessReport,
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

const disabledSafety = Object.freeze({
  stagesCommitsOrPushes: false,
  opensPullRequests: false,
  mutatesGitHubSettings: false,
  upgradesDependencies: false,
  splitsBranches: false,
  destructiveResetUsed: false,
  deletesAcceptedArtifacts: false,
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
  'file path',
  'review batch label',
  'source artifact reference',
  'SPEC_GAP ID',
  'package name',
  'route path',
  'screen ID',
  'module ID',
  'operation ID',
  'event name',
  'database object name',
  'RBAC permission label',
  'test reference ID',
  'count',
  'command label',
  'advisory severity label',
  'disabled behavior flag',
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

const categoryPrerequisites = Object.freeze({
  review_packaging_setup: Object.freeze([
    'Spree 327 checkpoint accepted',
    'dirty worktree is preserved as accepted review material',
    'review packaging does not stage, commit, push, or open PRs'
  ]),
  subsystem_review_packs: Object.freeze([
    'subsystem summaries remain review evidence only',
    'generated controls remain operational controls',
    'static shells remain disabled source-detail surfaces'
  ]),
  guardrails_and_freshness: Object.freeze([
    'generated controls remain zero-gap',
    'security scan evidence remains PHI-safe',
    'cache handling is limited to ignored build artifacts'
  ]),
  human_review_handoff: Object.freeze([
    'release notes remain scaffold-only',
    'runtime activation requires a future explicit SPEC_GAP decision',
    'staging requires a separate explicit user request'
  ])
});

const trancheDefinitions = Object.freeze([
  ['SPEC_GAP-0336', 328, 'review-packaging-lane-selection', 'Review packaging lane selection', 'review_packaging_setup'],
  ['SPEC_GAP-0337', 329, 'dirty-worktree-manifest-v3', 'Dirty worktree manifest v3', 'review_packaging_setup'],
  ['SPEC_GAP-0338', 330, 'accepted-untracked-staging-map-v2', 'Accepted untracked staging map v2', 'review_packaging_setup'],
  ['SPEC_GAP-0339', 331, 'review-batch-boundary-v2', 'Review batch boundary v2', 'review_packaging_setup'],
  ['SPEC_GAP-0340', 332, 'large-diff-review-risk-index', 'Large diff review risk index', 'review_packaging_setup'],
  ['SPEC_GAP-0341', 333, 'review-order-playbook-v2', 'Review order playbook v2', 'review_packaging_setup'],
  ['SPEC_GAP-0342', 334, 'pr-description-final-template', 'PR description final template', 'review_packaging_setup'],
  ['SPEC_GAP-0343', 335, 'review-command-pack-v2', 'Review command pack v2', 'review_packaging_setup'],
  ['SPEC_GAP-0344', 336, 'generated-doc-review-pack-v2', 'Generated doc review pack v2', 'subsystem_review_packs'],
  ['SPEC_GAP-0345', 337, 'spec-gap-review-pack-v2', 'SPEC_GAP review pack v2', 'subsystem_review_packs'],
  ['SPEC_GAP-0346', 338, 'static-shell-review-pack-v2', 'Static shell review pack v2', 'subsystem_review_packs'],
  ['SPEC_GAP-0347', 339, 'test-harness-review-pack-v2', 'Test harness review pack v2', 'subsystem_review_packs'],
  ['SPEC_GAP-0348', 340, 'runtime-governance-review-pack-v2', 'Runtime governance review pack v2', 'subsystem_review_packs'],
  ['SPEC_GAP-0349', 341, 'api-client-event-review-pack-v2', 'API, client, and event review pack v2', 'subsystem_review_packs'],
  ['SPEC_GAP-0350', 342, 'ci-security-review-pack-v2', 'CI/security review pack v2', 'subsystem_review_packs'],
  ['SPEC_GAP-0351', 343, 'contract-integrity-review-pack-v2', 'Contract integrity review pack v2', 'subsystem_review_packs'],
  ['SPEC_GAP-0352', 344, 'no-staging-no-pr-guardrail', 'No staging and no PR guardrail', 'guardrails_and_freshness'],
  ['SPEC_GAP-0353', 345, 'no-destructive-cleanup-guardrail', 'No destructive cleanup guardrail', 'guardrails_and_freshness'],
  ['SPEC_GAP-0354', 346, 'review-package-sensitive-content-scan', 'Review package sensitive content scan', 'guardrails_and_freshness'],
  ['SPEC_GAP-0355', 347, 'review-package-generated-freshness-check', 'Review package generated freshness check', 'guardrails_and_freshness'],
  ['SPEC_GAP-0356', 348, 'review-package-build-cache-policy', 'Review package build cache policy', 'guardrails_and_freshness'],
  ['SPEC_GAP-0357', 349, 'review-package-ci-parity-policy', 'Review package CI parity policy', 'guardrails_and_freshness'],
  ['SPEC_GAP-0358', 350, 'review-package-qa-healthcare-safety-index', 'Review package QA healthcare-safety index', 'guardrails_and_freshness'],
  ['SPEC_GAP-0359', 351, 'review-package-runtime-blocker-index', 'Review package runtime blocker index', 'guardrails_and_freshness'],
  ['SPEC_GAP-0360', 352, 'review-package-release-note-boundary', 'Review package release note boundary', 'human_review_handoff'],
  ['SPEC_GAP-0361', 353, 'review-package-adr-index-v2', 'Review package ADR index v2', 'human_review_handoff'],
  ['SPEC_GAP-0362', 354, 'review-package-reviewer-checklist', 'Review package reviewer checklist', 'human_review_handoff'],
  ['SPEC_GAP-0363', 355, 'review-package-staging-readiness-checklist', 'Review package staging readiness checklist', 'human_review_handoff'],
  ['SPEC_GAP-0364', 356, 'review-package-final-evidence-index', 'Review package final evidence index', 'human_review_handoff'],
  ['SPEC_GAP-0365', 357, 'review-packaging-human-checkpoint', 'Review packaging human checkpoint', 'human_review_handoff']
]);

function createPostSpree327ReviewPackagingPolicy([specGapId, spree, slug, target, category]) {
  return deepFreeze({
    specGapId,
    spree,
    status: 'resolved',
    selectedOption: 'option-1',
    implementation: 'metadata_only_post_spree_327_review_packaging_policy',
    target,
    category,
    sourceArtifacts: [
      'AGENTS.md',
      'docs/generated/build-ledger.md',
      'docs/generated/spec-index.md',
      'docs/generated/SPEC_GAPS.md',
      'packages/runtime-governance/src/post-spree327-review-packaging.mjs',
      'packages/test-harness/src/index.mjs',
      `docs/spec-gaps/${specGapId}-${slug}.md`
    ],
    allowedPhiSafeEvidenceLabels,
    forbiddenSensitiveValues,
    activationPrerequisites: categoryPrerequisites[category],
    metadataOnly: true,
    sideEffectFree: true,
    nonAuthoritative: true,
    currentPhase: 'post_spree_327_review_packaging_metadata_only',
    ...disabledSafety
  });
}

export const postSpree327ReviewPackagingPolicies = deepFreeze(
  trancheDefinitions.map(createPostSpree327ReviewPackagingPolicy)
);

export const postSpree327ReviewPackagingPoliciesBySpecGapId = deepFreeze(
  Object.fromEntries(postSpree327ReviewPackagingPolicies.map((policy) => [policy.specGapId, policy]))
);

export const postSpree327ReviewPackagingPoliciesByCategory = deepFreeze(
  postSpree327ReviewPackagingPolicies.reduce((accumulator, policy) => {
    accumulator[policy.category] ??= [];
    accumulator[policy.category].push(policy);
    return accumulator;
  }, {})
);

export const reviewPackagingSetupPolicies = postSpree327ReviewPackagingPoliciesByCategory.review_packaging_setup;
export const subsystemReviewPackPolicies = postSpree327ReviewPackagingPoliciesByCategory.subsystem_review_packs;
export const reviewPackagingGuardrailPolicies = postSpree327ReviewPackagingPoliciesByCategory.guardrails_and_freshness;
export const humanReviewHandoffPolicies = postSpree327ReviewPackagingPoliciesByCategory.human_review_handoff;

export const reviewPackagingEvidencePacks = deepFreeze({
  specGapIds: subsystemReviewPackPolicies.map((policy) => policy.specGapId),
  generatedDocs: {
    reviewedAsOperationalControls: true,
    productAuthority: false
  },
  specGaps: {
    resolvedRange: ['SPEC_GAP-0336', 'SPEC_GAP-0365'],
    selectedOption: 'option-1',
    runtimeActivationAuthorized: false
  },
  staticShells: {
    modules: contracts.modules.length,
    screens: contracts.screens.length,
    routes: contracts.routes.length,
    disabledStaticShellsOnly: true
  },
  governance: {
    readinessGatesReviewed: true,
    forbiddenRuntimeExportsRemainForbidden: true,
    previewHelpersRemainNonAuthoritative: true
  },
  ciSecurity: {
    githubSettingsMutated: false,
    dependencyUpgradePerformed: false,
    moderateAdvisoryFollowUpOnly: true
  },
  productBehaviorImplemented: false
});

export const reviewPackagingGuardrails = deepFreeze({
  specGapIds: reviewPackagingGuardrailPolicies.map((policy) => policy.specGapId),
  noStagingNoPr: true,
  noDestructiveCleanup: true,
  noDependencyUpgrade: true,
  noGithubSettingsMutation: true,
  noRuntimeActivation: true,
  noProductBehavior: true,
  generatedFreshnessChecksRequired: true,
  cacheQuarantineLimitedToIgnoredArtifacts: true,
  productBehaviorImplemented: false,
  ...disabledSafety
});

export const reviewPackagingHumanHandoff = deepFreeze({
  specGapIds: humanReviewHandoffPolicies.map((policy) => policy.specGapId),
  releaseNotesBoundary: 'scaffold-only, no MVP, pilot, production, or product-readiness claim',
  reviewerChecklistRequired: true,
  stagingReadinessChecklistOnly: true,
  finalEvidenceIndexRequired: true,
  humanReviewRequiredBeforeStaging: true,
  humanReviewRequiredBeforeRuntimeDecision: true,
  productBehaviorImplemented: false
});

export function buildPostSpree327ReviewPackagingReport() {
  const harnessReport = buildPostSpree327ReviewPackagingHarnessReport();
  const priorReadinessReport = buildPostSpree277ReadinessReport();

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    },
    policyCount: postSpree327ReviewPackagingPolicies.length,
    categoryCounts: Object.fromEntries(
      Object.entries(postSpree327ReviewPackagingPoliciesByCategory).map(([category, policies]) => [category, policies.length])
    ),
    policies: postSpree327ReviewPackagingPolicies,
    reviewPackagingSetup: {
      specGapIds: reviewPackagingSetupPolicies.map((policy) => policy.specGapId),
      selectedLane: 'review_packaging_without_staging',
      dirtyWorktreeAcceptedAsReviewMaterial: true,
      stagingCommitPushPrOutOfScope: true,
      productBehaviorImplemented: false
    },
    reviewPackagingEvidencePacks,
    reviewPackagingGuardrails,
    reviewPackagingHumanHandoff,
    harnessEvidence: harnessReport,
    priorCheckpoint: {
      policyCount: priorReadinessReport.policyCount,
      runtimeActivationBlocked: priorReadinessReport.runtimeActivationPrerequisiteScorecard.readyForExecutableRuntime === false,
      productBehaviorImplemented: priorReadinessReport.sourceHealth.productBehaviorImplemented
    },
    safety: disabledSafety
  });
}

export function validatePostSpree327ReviewPackaging() {
  const report = buildPostSpree327ReviewPackagingReport();
  const harnessValidation = validatePostSpree327ReviewPackagingHarness();
  const priorValidation = validatePostSpree277Readiness();
  const errors = [];

  if (report.sourceHealth.generatedSpecGaps !== 0) errors.push('generated spec gaps must remain zero');
  if (report.sourceHealth.productBehaviorImplemented !== false) errors.push('product behavior must remain disabled');
  if (report.policyCount !== 30) errors.push('exactly thirty post-Spree 327 review-packaging policies are required');
  if (report.categoryCounts.review_packaging_setup !== 8) errors.push('review packaging setup policy count must be 8');
  if (report.categoryCounts.subsystem_review_packs !== 8) errors.push('subsystem review pack policy count must be 8');
  if (report.categoryCounts.guardrails_and_freshness !== 8) errors.push('guardrail and freshness policy count must be 8');
  if (report.categoryCounts.human_review_handoff !== 6) errors.push('human review handoff policy count must be 6');
  if (!harnessValidation.ok) errors.push(...harnessValidation.errors);
  if (!priorValidation.ok) errors.push('Spree 327 review packaging requires Spree 277 readiness validation to remain passing');
  if (report.reviewPackagingEvidencePacks.staticShells.modules !== 36) errors.push('static shell module count must remain 36');
  if (report.reviewPackagingEvidencePacks.staticShells.routes !== 180) errors.push('static shell route count must remain 180');
  if (report.reviewPackagingGuardrails.noStagingNoPr !== true) errors.push('review packaging must not stage, commit, push, or create PRs');
  if (report.reviewPackagingGuardrails.noRuntimeActivation !== true) errors.push('runtime activation must remain blocked');
  if (report.reviewPackagingHumanHandoff.humanReviewRequiredBeforeStaging !== true) {
    errors.push('human review must be required before staging');
  }

  for (const policy of report.policies) {
    if (policy.status !== 'resolved' || policy.selectedOption !== 'option-1') {
      errors.push(`${policy.specGapId} must be resolved with option 1`);
    }

    if (
      policy.productBehaviorImplemented !== false ||
      policy.stagesCommitsOrPushes !== false ||
      policy.opensPullRequests !== false ||
      policy.mutatesGitHubSettings !== false ||
      policy.upgradesDependencies !== false ||
      policy.splitsBranches !== false ||
      policy.destructiveResetUsed !== false ||
      policy.deletesAcceptedArtifacts !== false ||
      policy.enforcesRbacAbac !== false ||
      policy.persistsAuditRecords !== false ||
      policy.startsApiServers !== false ||
      policy.registersEndpointHandlers !== false ||
      policy.performsHttpRequests !== false ||
      policy.emitsEvents !== false ||
      policy.replaysEvents !== false ||
      policy.implementsWorkflowRouting !== false ||
      policy.provisionsAzureResources !== false ||
      policy.createsSyntheticPatientRecords !== false
    ) {
      errors.push(`${policy.specGapId} must remain review-packaging metadata only with runtime, git, cleanup, dependency, and cloud side effects disabled`);
    }
  }

  return deepFreeze({
    ok: errors.length === 0,
    errors,
    report
  });
}
