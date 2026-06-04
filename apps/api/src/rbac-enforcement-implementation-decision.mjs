import { contracts } from '../../../packages/contracts/src/index.mjs';

const RBAC_PERMISSION_NAMES = Object.freeze([...contracts.identifiers.rbacPermissionNames].sort());
const RBAC_ROLE_LABELS = Object.freeze([...new Set(contracts.rbacPermissions.map((grant) => grant.role))].sort());
const RBAC_MODULE_IDS = Object.freeze([...new Set(contracts.rbacPermissions.map((grant) => grant.moduleId))].sort());
const DENY_BY_DEFAULT_RULE = 'deny-by-default; high-risk clinical/billing/infection/AI/writeback actions require explicit permission and audit reason';

export const apiRbacEnforcementImplementationDecisionSafety = Object.freeze({
  syntheticDataOnly: true,
  decisionPacketImplemented: true,
  metadataOnly: true,
  sourceBackedRbacMatrixReferenced: true,
  startsServer: false,
  startsServerOnImport: false,
  exposesRoutes: false,
  exposesProductionRoutes: false,
  validatesTokens: false,
  parsesAuthorizationHeaders: false,
  createsSessions: false,
  callsIdentitySystems: false,
  callsExternalSystems: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  enforcesAbac: false,
  authorizesActions: false,
  deniesRealActions: false,
  writesDeniedActionAudit: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  persistsAccessLogs: false,
  evaluatesConsent: false,
  executesBreakGlass: false,
  performsDatabaseAccess: false,
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
  executesSql: false,
  emitsEvents: false,
  consumesEvents: false,
  performsWorkflowRouting: false,
  sendsPatientCommunications: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const apiRbacEnforcementImplementationDecisionPolicy = Object.freeze({
  specGapId: 'SPEC_GAP-1173',
  predecessorSpecGapIds: Object.freeze(['SPEC_GAP-1153', 'SPEC_GAP-1154']),
  buildQueueOrder: 82,
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_rbac_enforcement_implementation_decision',
  activeLane: 'RBAC Decision',
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1173-rbac-enforcement-implementation-decision.md',
    'docs/spec-gaps/SPEC_GAP-1153-rbac-audit-runtime-predecision.md',
    'docs/spec-gaps/SPEC_GAP-1154-dev-route-rbac-audit-metadata-hardening.md',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
    'packages/contracts/src/index.mjs',
    'apps/api/src/rbac-enforcement-implementation-decision.mjs'
  ]),
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  enforcementAuthorized: false,
  identityIntegrationAuthorized: false,
  tokenValidationAuthorized: false,
  permissionBindingAuthorized: false,
  deniedActionRuntimeAuthorized: false,
  deniedActionAuditAuthorized: false,
  breakGlassExecutionAuthorized: false,
  consentEvaluationAuthorized: false,
  auditPersistenceAuthorized: false,
  implementationAuthorized: false,
  safety: apiRbacEnforcementImplementationDecisionSafety
});

export const apiRbacEnforcementIdentityReadinessMatrix = Object.freeze([
  Object.freeze({
    prerequisiteId: 'IDENTITY_PROVIDER_SELECTION',
    status: 'blocked_until_future_spec_gap',
    requiredDecision: 'Select Entra/OIDC/SAML provider boundary, issuer labels, audience labels, key rotation policy, and local-dev fallback.',
    validatesTokens: false,
    callsIdentitySystems: false,
    createsSessions: false
  }),
  Object.freeze({
    prerequisiteId: 'TOKEN_CLAIM_MAPPING',
    status: 'blocked_until_future_spec_gap',
    requiredDecision: 'Map token claim labels to actor role labels, tenant labels, site labels, and future consent context without exposing raw claims.',
    validatesTokens: false,
    parsesAuthorizationHeaders: false,
    enforcesRbac: false
  }),
  Object.freeze({
    prerequisiteId: 'TENANT_SITE_ACTOR_BINDING',
    status: 'blocked_until_future_spec_gap',
    requiredDecision: 'Define canonical tenant/site/actor binding before any permission decision can be executable.',
    performsDatabaseAccess: false,
    enforcesRbac: false,
    authorizesActions: false
  })
]);

export const apiRbacEnforcementPermissionBindingMatrix = Object.freeze(
  RBAC_PERMISSION_NAMES.map((permissionName) =>
    Object.freeze({
      permissionName,
      source: 'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
      bindingStatus: 'source_label_only_not_enforced',
      enforcementStatus: 'blocked_until_future_spec_gap',
      enforcesRbac: false,
      authorizesActions: false,
      deniesRealActions: false,
      requiresAuditDecisionBeforeActivation: true
    })
  )
);

export const apiRbacEnforcementDeniedActionDecisionMatrix = Object.freeze([
  Object.freeze({
    decisionId: 'DENIED_ACTION_RESPONSE_ENVELOPE',
    status: 'metadata_only_defined_for_future_review',
    requiredDecision: 'Future denied-action responses must use canonical envelopes and PHI-safe labels without raw token, claim, or payload echo.',
    deniesRealActions: false,
    writesDeniedActionAudit: false,
    persistsAuditRecords: false
  }),
  Object.freeze({
    decisionId: 'DENIED_ACTION_AUDIT_STORAGE',
    status: 'blocked_until_future_spec_gap',
    requiredDecision: 'Define audit/access-log storage, tenant isolation, retention, redaction, idempotency, and failure mode before denied-action audit writes.',
    createsAuditRecords: false,
    persistsAuditRecords: false,
    persistsAccessLogs: false
  }),
  Object.freeze({
    decisionId: 'BREAK_GLASS_AND_CONSENT_BOUNDARY',
    status: 'blocked_until_future_spec_gap',
    requiredDecision: 'Define break-glass execution, consent/ROI evaluation, closure review, and healthcare-safety controls before enforcement.',
    executesBreakGlass: false,
    evaluatesConsent: false,
    enforcesRbac: false
  })
]);

function buildRbacMatrixSummary() {
  return Object.freeze({
    source: 'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
    grantRowCount: contracts.rbacPermissions.length,
    roleCount: RBAC_ROLE_LABELS.length,
    moduleCount: RBAC_MODULE_IDS.length,
    permissionCount: RBAC_PERMISSION_NAMES.length,
    roleLabels: RBAC_ROLE_LABELS,
    moduleIds: RBAC_MODULE_IDS,
    permissionNames: RBAC_PERMISSION_NAMES,
    denyByDefaultRule: DENY_BY_DEFAULT_RULE,
    denyByDefaultRulePresent: contracts.rbacPermissions.every((grant) => grant.rule === DENY_BY_DEFAULT_RULE),
    highRiskAuditReasonRequiredBySource: contracts.rbacPermissions.every((grant) => grant.rule.includes('audit reason'))
  });
}

export function previewApiRbacEnforcementDecisionInput(input = {}) {
  const roleLabel = typeof input.roleLabel === 'string' && RBAC_ROLE_LABELS.includes(input.roleLabel) ? input.roleLabel : 'unknown_role';
  const moduleId = typeof input.moduleId === 'string' && RBAC_MODULE_IDS.includes(input.moduleId) ? input.moduleId : 'unknown_module';
  const permissionName = typeof input.permissionName === 'string' && RBAC_PERMISSION_NAMES.includes(input.permissionName) ? input.permissionName : 'unknown_permission';
  const errors = [];

  if (roleLabel === 'unknown_role') errors.push(Object.freeze({ code: 'UNKNOWN_ROLE_LABEL', message: 'Role label is not active for RBAC enforcement decisions.' }));
  if (moduleId === 'unknown_module') errors.push(Object.freeze({ code: 'UNKNOWN_MODULE_LABEL', message: 'Module label is not active for RBAC enforcement decisions.' }));
  if (permissionName === 'unknown_permission') errors.push(Object.freeze({ code: 'UNKNOWN_PERMISSION_LABEL', message: 'Permission label is not active for RBAC enforcement decisions.' }));

  return Object.freeze({
    ok: errors.length === 0,
    roleLabel,
    moduleId,
    permissionName,
    enforcementDecision: 'blocked_until_future_spec_gap',
    rawInputEchoed: false,
    wouldValidateToken: false,
    wouldAuthorize: false,
    wouldDenyRealAction: false,
    wouldWriteDeniedActionAudit: false,
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    errors: Object.freeze(errors)
  });
}

export function buildApiRbacEnforcementImplementationDecisionReport() {
  const rbacMatrixSummary = buildRbacMatrixSummary();
  const knownPreview = previewApiRbacEnforcementDecisionInput({
    roleLabel: 'Owner Autonomous NP',
    moduleId: 'M07',
    permissionName: 'read'
  });
  const unknownPreview = previewApiRbacEnforcementDecisionInput({
    roleLabel: 'Jane Doe secret token MRN 123',
    moduleId: 'payload with DOB',
    permissionName: 'writeback-secret'
  });
  const serializedUnknownPreview = JSON.stringify(unknownPreview);
  const serializedReportEvidence = JSON.stringify({
    rbacMatrixSummary,
    knownPreview,
    unknownPreview,
    identityReadinessMatrix: apiRbacEnforcementIdentityReadinessMatrix,
    permissionBindingMatrix: apiRbacEnforcementPermissionBindingMatrix,
    deniedActionDecisionMatrix: apiRbacEnforcementDeniedActionDecisionMatrix
  });
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN 123', 'DOB', 'payload with', 'writeback-secret', 'secret token', 'clinical free text', 'billing free text']);

  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    }),
    policy: apiRbacEnforcementImplementationDecisionPolicy,
    rbacMatrixSummary,
    identityReadinessMatrix: apiRbacEnforcementIdentityReadinessMatrix,
    permissionBindingMatrix: apiRbacEnforcementPermissionBindingMatrix,
    deniedActionDecisionMatrix: apiRbacEnforcementDeniedActionDecisionMatrix,
    knownPreview,
    unknownPreview,
    routeCount: 0,
    activeRouteCountOnImport: 0,
    productionExposedRouteCount: 0,
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    unknownInputRawValueEchoed: serializedUnknownPreview.includes('Jane Doe') || serializedUnknownPreview.includes('MRN 123') || serializedUnknownPreview.includes('secret token'),
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => serializedReportEvidence.includes(substring))),
    safety: apiRbacEnforcementImplementationDecisionSafety
  });
}

export function validateApiRbacEnforcementImplementationDecision() {
  const report = buildApiRbacEnforcementImplementationDecisionReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('RBAC enforcement implementation decision policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1173') errors.push('RBAC enforcement implementation decision must cite SPEC_GAP-1173');
  if (report.policy.predecessorSpecGapIds.includes('SPEC_GAP-1153') !== true) errors.push('RBAC enforcement decision must cite SPEC_GAP-1153 predecessor');
  if (report.policy.enforcementAuthorized !== false) errors.push('RBAC enforcement must remain unauthorized');
  if (report.policy.identityIntegrationAuthorized !== false) errors.push('identity integration must remain unauthorized');
  if (report.policy.tokenValidationAuthorized !== false) errors.push('token validation must remain unauthorized');
  if (report.policy.permissionBindingAuthorized !== false) errors.push('permission binding must remain unauthorized');
  if (report.policy.deniedActionRuntimeAuthorized !== false) errors.push('denied-action runtime behavior must remain unauthorized');
  if (report.policy.auditPersistenceAuthorized !== false) errors.push('audit persistence must remain unauthorized');
  if (report.rbacMatrixSummary.grantRowCount !== 570) errors.push('RBAC matrix must retain 570 generated grant rows');
  if (report.rbacMatrixSummary.moduleCount !== 30) errors.push('RBAC matrix must retain 30 source-backed RBAC module labels');
  if (report.rbacMatrixSummary.roleCount !== 19) errors.push('RBAC matrix must retain 19 role labels');
  if (report.rbacMatrixSummary.permissionCount !== 6) errors.push('RBAC matrix must retain 6 permission labels');
  if (report.rbacMatrixSummary.denyByDefaultRulePresent !== true) errors.push('RBAC matrix must retain deny-by-default rule labels');
  if (report.knownPreview.ok !== true) errors.push('known RBAC preview must be recognized as source-backed labels');
  if (report.knownPreview.wouldAuthorize !== false) errors.push('known RBAC preview must not authorize actions');
  if (report.unknownPreview.ok !== false) errors.push('unknown RBAC preview must fail safely');
  if (report.unknownPreview.rawInputEchoed !== false) errors.push('unknown RBAC preview must not echo raw input');
  if (report.unknownInputRawValueEchoed !== false) errors.push('unknown RBAC preview must not include raw secret-like input');
  if (report.routeCount !== 0) errors.push('RBAC decision must add zero routes');
  if (report.activeRouteCountOnImport !== 0) errors.push('RBAC decision must have zero active routes on import');
  if (report.productionExposedRouteCount !== 0) errors.push('RBAC decision must expose zero production routes');
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('permissions must remain visible scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`RBAC enforcement decision found forbidden raw strings: ${report.forbiddenMatches.join(', ')}`);

  for (const row of report.identityReadinessMatrix) {
    if (row.validatesTokens === true) errors.push(`${row.prerequisiteId} must not validate tokens`);
    if (row.callsIdentitySystems === true) errors.push(`${row.prerequisiteId} must not call identity systems`);
    if (row.enforcesRbac === true) errors.push(`${row.prerequisiteId} must not enforce RBAC`);
  }

  for (const row of report.permissionBindingMatrix) {
    if (row.enforcesRbac === true) errors.push(`${row.permissionName} must not enforce RBAC`);
    if (row.authorizesActions === true) errors.push(`${row.permissionName} must not authorize actions`);
    if (row.deniesRealActions === true) errors.push(`${row.permissionName} must not deny real actions`);
  }

  for (const row of report.deniedActionDecisionMatrix) {
    if (row.deniesRealActions === true) errors.push(`${row.decisionId} must not deny real actions`);
    if (row.writesDeniedActionAudit === true) errors.push(`${row.decisionId} must not write denied-action audits`);
    if (row.persistsAuditRecords === true) errors.push(`${row.decisionId} must not persist audit records`);
    if (row.persistsAccessLogs === true) errors.push(`${row.decisionId} must not persist access logs`);
    if (row.executesBreakGlass === true) errors.push(`${row.decisionId} must not execute break-glass behavior`);
    if (row.evaluatesConsent === true) errors.push(`${row.decisionId} must not evaluate consent`);
  }

  for (const [key, value] of Object.entries(apiRbacEnforcementImplementationDecisionSafety)) {
    if (key === 'syntheticDataOnly' || key === 'decisionPacketImplemented' || key === 'metadataOnly' || key === 'sourceBackedRbacMatrixReferenced') {
      if (value !== true) errors.push(`${key} must remain true`);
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
