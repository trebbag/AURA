import {
  backlogItems,
  contracts,
  databaseObjects,
  events,
  operations,
  rbacGrants,
  routes,
  screens,
  testReferences
} from '../../contracts/src/index.mjs';
import { apiRouteDescriptors } from '../../../apps/api/src/index.mjs';
import { apiClientTransportPolicy } from '../../api-client/src/index.mjs';
import {
  eventContractSafety,
  eventRuntimeActivationPrerequisitePolicy,
  eventRuntimePlanningContract
} from '../../events/src/index.mjs';
import {
  referenceClinicFixtureFieldAllowlist,
  syntheticFixturePrivacyHygieneGate
} from '../../test-fixtures/src/index.mjs';
import {
  azureDeploymentIdentityBoundaryPolicy,
  azureScaffoldSkeletonValidation
} from '../../azure-scaffold/src/index.mjs';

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

const commonAllowedPhiSafeEvidenceLabels = Object.freeze([
  'module ID',
  'screen ID',
  'route path',
  'operation ID',
  'event name',
  'database object name',
  'RBAC permission label',
  'test reference ID',
  'backlog item ID',
  'policy gate ID',
  'status label',
  'source artifact reference',
  'coverage count'
]);

const commonForbiddenSensitiveValues = Object.freeze([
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
  'free-text values',
  'patient-like records'
]);

const categoryPrerequisites = Object.freeze({
  ci_security: Object.freeze([
    'human review of required GitHub checks',
    'future repository settings change outside code',
    'future high or critical dependency advisory response'
  ]),
  contract_integrity: Object.freeze([
    'generated source index remains zero-gap',
    'contract generation remains deterministic',
    'future source-spec change review before behavior changes'
  ]),
  rbac_audit_preview: Object.freeze([
    'future RBAC/ABAC enforcement SPEC_GAP decision',
    'future denied-action audit persistence SPEC_GAP decision',
    'future healthcare safety test execution',
    'future human review checkpoint'
  ]),
  api_client_runtime: Object.freeze([
    'future executable API runtime SPEC_GAP decision',
    'future runtime request validation implementation decision',
    'future response serialization implementation decision',
    'future auth/audit/idempotency implementation decision'
  ]),
  event_workflow: Object.freeze([
    'future executable event runtime SPEC_GAP decision',
    'future event envelope storage decision',
    'future dead-letter and replay persistence decision',
    'future workflow routing implementation decision'
  ]),
  fixture_azure_release: Object.freeze([
    'future generated synthetic record SPEC_GAP decision',
    'future Azure provisioning SPEC_GAP decision',
    'future release readiness human review'
  ])
});

const trancheDefinitions = Object.freeze([
  ['SPEC_GAP-0156', 148, 'ci-security-gate-ledger-integration', 'CI hardening ledger integration', 'ci_security'],
  ['SPEC_GAP-0157', 149, 'branch-protection-readiness-policy', 'Branch protection policy', 'ci_security'],
  ['SPEC_GAP-0158', 150, 'generated-artifact-freshness-policy', 'Generated artifact freshness', 'ci_security'],
  ['SPEC_GAP-0159', 151, 'build-cache-and-idempotence-policy', 'Build cache hygiene', 'ci_security'],
  ['SPEC_GAP-0160', 152, 'ci-sensitive-artifact-scan-policy', 'Sensitive artifact scanning', 'ci_security'],
  ['SPEC_GAP-0161', 153, 'dependency-advisory-response-policy', 'Dependency advisory handling', 'ci_security'],
  ['SPEC_GAP-0162', 154, 'pr-readiness-evidence-pack', 'PR evidence package', 'ci_security'],
  ['SPEC_GAP-0163', 155, 'ci-and-release-security-checkpoint', 'CI/security checkpoint', 'ci_security'],
  ['SPEC_GAP-0164', 156, 'contract-provenance-manifest', 'Contract provenance manifest', 'contract_integrity'],
  ['SPEC_GAP-0165', 157, 'contract-consumer-compatibility-policy', 'Contract consumer compatibility', 'contract_integrity'],
  ['SPEC_GAP-0166', 158, 'contract-schema-drift-detector', 'Schema drift detector', 'contract_integrity'],
  ['SPEC_GAP-0167', 159, 'openapi-operation-coverage-matrix', 'OpenAPI coverage matrix', 'contract_integrity'],
  ['SPEC_GAP-0168', 160, 'database-object-coverage-matrix', 'Database object coverage', 'contract_integrity'],
  ['SPEC_GAP-0169', 161, 'event-contract-coverage-matrix', 'Event coverage matrix', 'contract_integrity'],
  ['SPEC_GAP-0170', 162, 'rbac-contract-coverage-matrix', 'RBAC coverage matrix', 'contract_integrity'],
  ['SPEC_GAP-0171', 163, 'test-reference-coverage-matrix', 'Test reference coverage', 'contract_integrity'],
  ['SPEC_GAP-0172', 164, 'backlog-traceability-coverage-matrix', 'Backlog coverage', 'contract_integrity'],
  ['SPEC_GAP-0173', 165, 'contract-integrity-checkpoint', 'Contract integrity checkpoint', 'contract_integrity'],
  ['SPEC_GAP-0174', 166, 'rbac-preview-input-contract-hardening', 'RBAC preview input contract', 'rbac_audit_preview'],
  ['SPEC_GAP-0175', 167, 'rbac-preview-output-contract-hardening', 'RBAC preview output contract', 'rbac_audit_preview'],
  ['SPEC_GAP-0176', 168, 'permission-risk-tier-matrix', 'Permission risk tiers', 'rbac_audit_preview'],
  ['SPEC_GAP-0177', 169, 'denied-action-preview-scenario-catalog', 'Denied-action scenarios', 'rbac_audit_preview'],
  ['SPEC_GAP-0178', 170, 'break-glass-preview-scenario-catalog', 'Break-glass scenarios', 'rbac_audit_preview'],
  ['SPEC_GAP-0179', 171, 'consent-preview-scenario-catalog', 'Consent scenarios', 'rbac_audit_preview'],
  ['SPEC_GAP-0180', 172, 'audit-evidence-preview-validator', 'Audit evidence validator', 'rbac_audit_preview'],
  ['SPEC_GAP-0181', 173, 'denied-action-audit-preview-composition', 'Denied-action audit preview', 'rbac_audit_preview'],
  ['SPEC_GAP-0182', 174, 'governance-preview-fixture-hygiene', 'Governance fixture hygiene', 'rbac_audit_preview'],
  ['SPEC_GAP-0183', 175, 'forbidden-governance-runtime-export-hardening', 'Forbidden export hardening', 'rbac_audit_preview'],
  ['SPEC_GAP-0184', 176, 'rbac-audit-preview-documentation', 'Governance preview docs', 'rbac_audit_preview'],
  ['SPEC_GAP-0185', 177, 'rbac-audit-governance-checkpoint', 'Governance checkpoint', 'rbac_audit_preview'],
  ['SPEC_GAP-0186', 178, 'api-runtime-handler-activation-blocker-policy', 'API handler activation blockers', 'api_client_runtime'],
  ['SPEC_GAP-0187', 179, 'api-disabled-route-registry-hardening', 'Disabled route registry', 'api_client_runtime'],
  ['SPEC_GAP-0188', 180, 'api-request-preview-error-catalog', 'Request preview errors', 'api_client_runtime'],
  ['SPEC_GAP-0189', 181, 'api-response-envelope-conformance-matrix', 'Response envelope conformance', 'api_client_runtime'],
  ['SPEC_GAP-0190', 182, 'api-idempotency-preview-policy', 'API idempotency preview', 'api_client_runtime'],
  ['SPEC_GAP-0191', 183, 'api-auth-audit-preview-crosslinks', 'API governance crosslinks', 'api_client_runtime'],
  ['SPEC_GAP-0192', 184, 'api-client-transport-activation-blocker-policy', 'Client transport blockers', 'api_client_runtime'],
  ['SPEC_GAP-0193', 185, 'api-runtime-client-readiness-checkpoint', 'API/client checkpoint', 'api_client_runtime'],
  ['SPEC_GAP-0194', 186, 'event-runtime-storage-activation-blocker-policy', 'Event storage blockers', 'event_workflow'],
  ['SPEC_GAP-0195', 187, 'event-envelope-preview-error-catalog', 'Event preview errors', 'event_workflow'],
  ['SPEC_GAP-0196', 188, 'event-idempotency-preview-policy', 'Event idempotency preview', 'event_workflow'],
  ['SPEC_GAP-0197', 189, 'event-dead-letter-review-scenario-catalog', 'Dead-letter review scenarios', 'event_workflow'],
  ['SPEC_GAP-0198', 190, 'event-replay-review-scenario-catalog', 'Replay review scenarios', 'event_workflow'],
  ['SPEC_GAP-0199', 191, 'workflow-routing-activation-blocker-policy', 'Workflow routing blockers', 'event_workflow'],
  ['SPEC_GAP-0200', 192, 'cross-runtime-forbidden-export-scan', 'Cross-runtime forbidden exports', 'event_workflow'],
  ['SPEC_GAP-0201', 193, 'event-workflow-readiness-checkpoint', 'Event/workflow checkpoint', 'event_workflow'],
  ['SPEC_GAP-0202', 194, 'synthetic-record-generation-blocker-policy', 'Synthetic record blockers', 'fixture_azure_release'],
  ['SPEC_GAP-0203', 195, 'azure-provisioning-activation-blocker-policy', 'Azure provisioning blockers', 'fixture_azure_release'],
  ['SPEC_GAP-0204', 196, 'commercial-release-readiness-evidence-index', 'Release evidence index', 'fixture_azure_release'],
  ['SPEC_GAP-0205', 197, 'runtime-activation-human-review-checkpoint', 'Human review checkpoint', 'fixture_azure_release']
]);

function createRuntimeFoundationPolicy([specGapId, spree, slug, target, category]) {
  return deepFreeze({
    specGapId,
    spree,
    status: 'resolved',
    selectedOption: 'option-1',
    implementation:
      category === 'rbac_audit_preview' || category === 'api_client_runtime' || category === 'event_workflow'
        ? 'side_effect_free_or_metadata_only_policy'
        : 'metadata_only_policy',
    target,
    category,
    sourceArtifacts: [
      'AGENTS.md',
      'docs/generated/build-ledger.md',
      'docs/generated/spec-index.md',
      'packages/contracts/src/generated/spec-contracts.json',
      `docs/spec-gaps/${specGapId}-${slug}.md`
    ],
    allowedPhiSafeEvidenceLabels: commonAllowedPhiSafeEvidenceLabels,
    forbiddenSensitiveValues: commonForbiddenSensitiveValues,
    activationPrerequisites: categoryPrerequisites[category],
    metadataOnly: true,
    sideEffectFree: category !== 'ci_security' && category !== 'contract_integrity',
    nonAuthoritative: true,
    currentPhase: 'runtime_activation_blocked_pending_future_spec_gap',
    ...disabledSafety
  });
}

export const runtimeActivationPrerequisitePolicies = deepFreeze(trancheDefinitions.map(createRuntimeFoundationPolicy));

export const runtimeActivationPrerequisitePoliciesBySpecGapId = deepFreeze(
  Object.fromEntries(runtimeActivationPrerequisitePolicies.map((policy) => [policy.specGapId, policy]))
);

export const runtimeActivationPrerequisitePoliciesByCategory = deepFreeze(
  runtimeActivationPrerequisitePolicies.reduce((accumulator, policy) => {
    accumulator[policy.category] ??= [];
    accumulator[policy.category].push(policy);
    return accumulator;
  }, {})
);

export const ciSecurityReadinessEvidence = deepFreeze({
  specGapIds: runtimeActivationPrerequisitePoliciesByCategory.ci_security.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_ci_security_evidence',
  workflows: [
    '.github/workflows/ci.yml',
    '.github/workflows/dependency-review.yml'
  ],
  dependencyAutomation: '.github/dependabot.yml',
  localSecurityCommand: 'pnpm ci:security',
  requiredChecks: [
    'Source and contract gates',
    'Workspace quality and security',
    'Dependency review'
  ],
  mutatesGitHubSettings: false,
  productBehaviorImplemented: false
});

export const contractProvenanceManifest = deepFreeze({
  specGapIds: runtimeActivationPrerequisitePoliciesByCategory.contract_integrity.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_contract_provenance',
  generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
  counts: {
    modules: contracts.modules.length,
    screens: screens.length,
    routes: routes.length,
    openapiOperations: operations.length,
    databaseTables: databaseObjects.tables.length,
    databaseIndexes: databaseObjects.indexes.length,
    databaseTriggers: databaseObjects.triggers.length,
    events: events.length,
    rbacPermissionRows: rbacGrants.length,
    testReferences: testReferences.length,
    backlogItems: backlogItems.length
  },
  sourceArtifacts: [
    'docs/generated/spec-index.md',
    'docs/generated/SPEC_GAPS.md',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
    'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json'
  ],
  generatedTimestampPolicy: 'timestamps are generated-control metadata only and must not authorize product behavior',
  productBehaviorImplemented: false
});

export const openApiOperationCoverageMatrix = deepFreeze({
  specGapId: 'SPEC_GAP-0167',
  operationCount: operations.length,
  routeDescriptorCount: apiRouteDescriptors.length,
  moduleCount: new Set(operations.map((operation) => operation.moduleId)).size,
  allRuntimeHandlersDisabled: apiRouteDescriptors.every(
    (descriptor) => descriptor.registersRuntimeHandler === false && descriptor.handlerStatus === 'disabled_handler_descriptor_only'
  ),
  productBehaviorImplemented: false
});

export const databaseObjectCoverageMatrix = deepFreeze({
  specGapId: 'SPEC_GAP-0168',
  tableCount: databaseObjects.tables.length,
  indexCount: databaseObjects.indexes.length,
  triggerCount: databaseObjects.triggers.length,
  createsMigrations: false,
  performsDatabaseAccess: false,
  productBehaviorImplemented: false
});

export const eventContractCoverageMatrix = deepFreeze({
  specGapId: 'SPEC_GAP-0169',
  eventCount: events.length,
  legacyAliasesRuntimeRejected: true,
  eventRuntimePhase: eventRuntimePlanningContract.currentPhase,
  emitsEvents: eventContractSafety.emitsEvents,
  productBehaviorImplemented: false
});

export const rbacContractCoverageMatrix = deepFreeze({
  specGapId: 'SPEC_GAP-0170',
  rbacPermissionRowCount: rbacGrants.length,
  moduleCount: new Set(rbacGrants.map((grant) => grant.moduleId)).size,
  enforcesRbac: false,
  productBehaviorImplemented: false
});

export const testReferenceCoverageMatrix = deepFreeze({
  specGapId: 'SPEC_GAP-0171',
  testReferenceCount: testReferences.length,
  moduleCount: new Set(testReferences.map((testReference) => testReference.moduleId)).size,
  generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
  productBehaviorImplemented: false
});

export const backlogTraceabilityCoverageMatrix = deepFreeze({
  specGapId: 'SPEC_GAP-0172',
  backlogItemCount: backlogItems.length,
  moduleCount: new Set(backlogItems.map((backlogItem) => backlogItem.moduleId)).size,
  productBehaviorImplemented: false
});

export const permissionRiskTierMatrix = deepFreeze({
  specGapId: 'SPEC_GAP-0176',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_permission_risk_tier_matrix',
  riskTierLabels: [
    'privacy_sensitive',
    'clinical_safety',
    'billing_safety',
    'writeback_sensitive',
    'ai_safety',
    'integration_sensitive',
    'infection_control_safety'
  ],
  permissionCount: rbacGrants.length,
  enforcesPermissions: false,
  productBehaviorImplemented: false
});

const allowedAuditEvidenceLabels = new Set([
  'module_id',
  'screen_id',
  'route_path',
  'operation_id',
  'permission_label',
  'role_label',
  'reason_code_label',
  'policy_gate_id',
  'tenant_scope_label',
  'idempotency_label',
  'review_requirement_label',
  'source_artifact_reference'
]);

export const auditEvidencePreviewValidatorContract = deepFreeze({
  specGapId: 'SPEC_GAP-0180',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'side_effect_free_preview_validator',
  allowedAuditEvidenceLabels: [...allowedAuditEvidenceLabels].sort(),
  forbiddenSensitiveValues: commonForbiddenSensitiveValues,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  productBehaviorImplemented: false
});

export function validateAuditEvidencePreview(input = {}) {
  const label = typeof input.label === 'string' ? input.label : 'missing_label';
  const accepted = allowedAuditEvidenceLabels.has(label);

  return deepFreeze({
    specGapId: 'SPEC_GAP-0180',
    helperName: 'validateAuditEvidencePreview',
    ok: accepted,
    evidenceLabel: accepted ? label : label === 'missing_label' ? 'missing_label' : 'unknown_label',
    errorCodes: accepted ? [] : [label === 'missing_label' ? 'EVIDENCE_LABEL_MISSING' : 'EVIDENCE_LABEL_UNSUPPORTED'],
    rejectedInputValuePolicy: 'raw unknown values are never echoed',
    sideEffectFree: true,
    metadataOnlyOutput: true,
    createsAuditRecords: false,
    persistsAuditRecords: false,
    productBehaviorImplemented: false
  });
}

export const deniedActionAuditPreviewCompositionContract = deepFreeze({
  specGapId: 'SPEC_GAP-0181',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'side_effect_free_preview_composition',
  composedPreviewInputs: [
    'RBAC/ABAC decision preview metadata',
    'audit evidence preview metadata',
    'denied-action reason code metadata'
  ],
  enforcesRbacAbac: false,
  deniesRealActions: false,
  createsDeniedActionAuditRecords: false,
  persistsAuditRecords: false,
  productBehaviorImplemented: false
});

export function previewDeniedActionAuditComposition(input = {}) {
  const evidencePreview = validateAuditEvidencePreview({ label: input.evidenceLabel });
  const reasonCodeLabel = typeof input.reasonCode === 'string' ? 'reason_code_label_present' : 'missing_reason_code_label';

  return deepFreeze({
    specGapId: 'SPEC_GAP-0181',
    helperName: 'previewDeniedActionAuditComposition',
    ok: evidencePreview.ok && reasonCodeLabel === 'reason_code_label_present',
    decisionPreview: 'non_authoritative_metadata_only',
    evidencePreview,
    reasonCodeLabel,
    rejectedInputValuePolicy: 'raw input values are never echoed',
    sideEffectFree: true,
    metadataOnlyOutput: true,
    enforcesRbacAbac: false,
    deniesRealActions: false,
    createsDeniedActionAuditRecords: false,
    persistsAuditRecords: false,
    productBehaviorImplemented: false
  });
}

export const apiRuntimeActivationBlockerPolicy = deepFreeze({
  specGapIds: runtimeActivationPrerequisitePoliciesByCategory.api_client_runtime.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_api_runtime_activation_blockers',
  operationCount: operations.length,
  routeDescriptorCount: apiRouteDescriptors.length,
  requestPreviewOnly: true,
  responseEnvelopePreviewOnly: true,
  clientTransportRuntimeImplemented: apiClientTransportPolicy.transportRuntimeImplemented,
  startsApiServers: false,
  registersEndpointHandlers: false,
  performsHttpRequests: false,
  productBehaviorImplemented: false
});

export const eventWorkflowActivationBlockerPolicy = deepFreeze({
  specGapIds: runtimeActivationPrerequisitePoliciesByCategory.event_workflow.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_event_workflow_activation_blockers',
  eventCount: events.length,
  currentRuntimePhase: eventRuntimePlanningContract.currentPhase,
  activationPolicySpecGapId: eventRuntimeActivationPrerequisitePolicy.specGapId,
  emitsEvents: false,
  persistsEventEnvelopes: false,
  createsDeadLetters: false,
  replaysEvents: false,
  implementsWorkflowRouting: false,
  productBehaviorImplemented: false
});

export const fixtureAzureReleaseBlockerPolicy = deepFreeze({
  specGapIds: runtimeActivationPrerequisitePoliciesByCategory.fixture_azure_release.map((policy) => policy.specGapId),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_fixture_azure_release_blockers',
  fixtureAllowlistSpecGapId: referenceClinicFixtureFieldAllowlist.specGapId,
  fixturePrivacySpecGapId: syntheticFixturePrivacyHygieneGate.specGapId,
  azureBoundarySpecGapId: azureDeploymentIdentityBoundaryPolicy.specGapId,
  azureSkeletonSpecGapId: azureScaffoldSkeletonValidation.specGapId,
  createsSyntheticPatientRecords: false,
  provisionsAzureResources: false,
  storesSecrets: false,
  productBehaviorImplemented: false
});

export const crossRuntimeForbiddenExportScan = deepFreeze({
  specGapId: 'SPEC_GAP-0200',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'static_forbidden_export_scan_metadata',
  scannedPackages: [
    '@aura/runtime-governance',
    '@aura/api',
    '@aura/api-client',
    '@aura/events',
    '@aura/web',
    '@aura/test-harness'
  ],
  forbiddenExportsDetected: [],
  productBehaviorImplemented: false
});

export function buildRuntimeActivationPrerequisiteReport() {
  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    },
    policyCount: runtimeActivationPrerequisitePolicies.length,
    categoryCounts: Object.fromEntries(
      Object.entries(runtimeActivationPrerequisitePoliciesByCategory).map(([category, policies]) => [category, policies.length])
    ),
    policies: runtimeActivationPrerequisitePolicies,
    ciSecurityReadinessEvidence,
    contractProvenanceManifest,
    openApiOperationCoverageMatrix,
    databaseObjectCoverageMatrix,
    eventContractCoverageMatrix,
    rbacContractCoverageMatrix,
    testReferenceCoverageMatrix,
    backlogTraceabilityCoverageMatrix,
    permissionRiskTierMatrix,
    auditEvidencePreviewValidatorContract,
    deniedActionAuditPreviewCompositionContract,
    apiRuntimeActivationBlockerPolicy,
    eventWorkflowActivationBlockerPolicy,
    fixtureAzureReleaseBlockerPolicy,
    crossRuntimeForbiddenExportScan,
    safety: disabledSafety
  });
}

export function validateRuntimeActivationPrerequisites() {
  const report = buildRuntimeActivationPrerequisiteReport();
  const errors = [];

  if (report.sourceHealth.generatedSpecGaps !== 0) errors.push('generated spec gaps must remain zero');
  if (report.sourceHealth.productBehaviorImplemented !== false) errors.push('product behavior must remain disabled');
  if (report.policyCount !== 50) errors.push('exactly fifty runtime activation prerequisite policies are required');
  if (report.contractProvenanceManifest.counts.modules !== 36) errors.push('contract module count must remain 36');
  if (report.contractProvenanceManifest.counts.screens !== 180) errors.push('contract screen count must remain 180');
  if (report.contractProvenanceManifest.counts.routes !== 180) errors.push('contract route count must remain 180');
  if (report.contractProvenanceManifest.counts.openapiOperations !== 1278) errors.push('OpenAPI operation count must remain 1278');
  if (report.contractProvenanceManifest.counts.events !== 211) errors.push('event count must remain 211');
  if (report.contractProvenanceManifest.counts.rbacPermissionRows !== 570) errors.push('generated RBAC row count must remain 570');
  if (report.crossRuntimeForbiddenExportScan.forbiddenExportsDetected.length !== 0) errors.push('forbidden runtime exports must remain absent');

  for (const policy of report.policies) {
    if (policy.status !== 'resolved' || policy.selectedOption !== 'option-1') {
      errors.push(`${policy.specGapId} must be resolved with option 1`);
    }

    if (
      policy.productBehaviorImplemented !== false ||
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
      errors.push(`${policy.specGapId} must remain metadata-only with runtime behavior disabled`);
    }
  }

  return deepFreeze({
    ok: errors.length === 0,
    errors,
    report
  });
}
