import { contracts } from '../../../packages/contracts/src/index.mjs';

const AUDIT_STORAGE_OBJECT_LABELS = Object.freeze(
  contracts.identifiers.databaseTableNames.filter((tableName) => tableName.includes('audit')).sort()
);
const AUDIT_OPERATION_DESCRIPTORS = Object.freeze(
  contracts.openapiOperations
    .filter((operation) => operation.path.endsWith('/audit'))
    .map((operation) =>
      Object.freeze({
        operationId: operation.operationId,
        method: operation.method,
        path: operation.path,
        moduleId: operation.moduleId,
        authorizedRoles: operation.authorizedRoles,
        activationStatus: 'disabled_descriptor_only'
      })
    )
);
const AUDIT_OPERATION_IDS = Object.freeze(AUDIT_OPERATION_DESCRIPTORS.map((operation) => operation.operationId).sort());
const AUDIT_OPERATION_MODULE_IDS = Object.freeze([...new Set(AUDIT_OPERATION_DESCRIPTORS.map((operation) => operation.moduleId))].sort());
const AUDIT_AUTHORIZED_ROLE_LABELS = Object.freeze([...new Set(AUDIT_OPERATION_DESCRIPTORS.map((operation) => operation.authorizedRoles))].sort());

export const apiAuditPersistenceImplementationDecisionSafety = Object.freeze({
  syntheticDataOnly: true,
  decisionPacketImplemented: true,
  metadataOnly: true,
  sourceBackedAuditStorageReferenced: true,
  sourceBackedAuditOperationsReferenced: true,
  startsServer: false,
  startsServerOnImport: false,
  exposesRoutes: false,
  exposesProductionRoutes: false,
  registersAuditRoutes: false,
  readsAuditRoutes: false,
  createsAuditRecords: false,
  writesAuditRecords: false,
  persistsAuditRecords: false,
  writesAccessLogs: false,
  persistsAccessLogs: false,
  writesDeniedActionAudit: false,
  readsAuditRecords: false,
  exportsAuditRecords: false,
  runsRetentionJobs: false,
  runsRedactionJobs: false,
  performsDatabaseAccess: false,
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
  executesSql: false,
  validatesTokens: false,
  enforcesRbac: false,
  enforcesAbac: false,
  authorizesActions: false,
  deniesRealActions: false,
  emitsEvents: false,
  consumesEvents: false,
  performsWorkflowRouting: false,
  callsExternalSystems: false,
  sendsPatientCommunications: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const apiAuditPersistenceImplementationDecisionPolicy = Object.freeze({
  specGapId: 'SPEC_GAP-1174',
  predecessorSpecGapIds: Object.freeze(['SPEC_GAP-1153', 'SPEC_GAP-1154', 'SPEC_GAP-1173']),
  buildQueueOrder: 83,
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_audit_persistence_implementation_decision',
  activeLane: 'Audit Decision',
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1174-audit-persistence-implementation-decision.md',
    'docs/spec-gaps/SPEC_GAP-1173-rbac-enforcement-implementation-decision.md',
    'docs/spec-gaps/SPEC_GAP-1153-rbac-audit-runtime-predecision.md',
    'docs/spec-gaps/SPEC_GAP-1154-dev-route-rbac-audit-metadata-hardening.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.audit_log',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#/api/v6.1/mXX/audit',
    'packages/contracts/src/index.mjs',
    'apps/api/src/audit-persistence-implementation-decision.mjs'
  ]),
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  auditPersistenceAuthorized: false,
  accessLogPersistenceAuthorized: false,
  auditRecordCreationAuthorized: false,
  auditRecordReadAuthorized: false,
  auditRouteActivationAuthorized: false,
  auditExportAuthorized: false,
  deniedActionAuditAuthorized: false,
  retentionJobAuthorized: false,
  redactionJobAuthorized: false,
  databaseAccessAuthorized: false,
  implementationAuthorized: false,
  safety: apiAuditPersistenceImplementationDecisionSafety
});

export const apiAuditPersistenceStorageReadinessMatrix = Object.freeze(
  AUDIT_STORAGE_OBJECT_LABELS.map((storageObjectLabel) =>
    Object.freeze({
      storageObjectLabel,
      source: 'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql',
      readinessStatus: 'source_label_only_not_persisted',
      requiredDecision: 'Define storage ownership, tenant isolation, row security, redaction, idempotency, rollback, retention, and access policy before any audit write.',
      createsAuditRecords: false,
      writesAuditRecords: false,
      persistsAuditRecords: false,
      writesAccessLogs: false,
      persistsAccessLogs: false,
      performsDatabaseAccess: false,
      executesSql: false
    })
  )
);

export const apiAuditPersistenceRetentionRedactionMatrix = Object.freeze([
  Object.freeze({
    controlId: 'PAYLOAD_MINIMIZATION',
    status: 'blocked_until_future_spec_gap',
    requiredDecision: 'Define allowed audit payload labels and explicitly exclude raw payload snippets, PHI-like identifiers, tokens, secrets, clinical free text, and billing free text.',
    writesAuditRecords: false,
    persistsAuditRecords: false,
    runsRedactionJobs: false
  }),
  Object.freeze({
    controlId: 'RETENTION_CLASSIFICATION',
    status: 'blocked_until_future_spec_gap',
    requiredDecision: 'Define retention class labels, legal-hold policy, export policy, deletion policy, and tenant-specific override boundaries.',
    persistsAuditRecords: false,
    exportsAuditRecords: false,
    runsRetentionJobs: false
  }),
  Object.freeze({
    controlId: 'ACCESS_LOG_REDACTION',
    status: 'blocked_until_future_spec_gap',
    requiredDecision: 'Define PHI-safe access-log labels and redaction rules before any route access logging or denied-action logging.',
    writesAccessLogs: false,
    persistsAccessLogs: false,
    writesDeniedActionAudit: false
  })
]);

export const apiAuditPersistenceTenantIsolationMatrix = Object.freeze([
  Object.freeze({
    isolationId: 'TENANT_SITE_BINDING',
    status: 'blocked_until_future_spec_gap',
    sourceFields: Object.freeze(['tenant_id', 'site_id']),
    requiredDecision: 'Define tenant/site binding and row-level isolation before audit writes or reads can exist.',
    performsDatabaseAccess: false,
    persistsAuditRecords: false,
    readsAuditRecords: false
  }),
  Object.freeze({
    isolationId: 'PATIENT_VISIT_REFERENCE_POLICY',
    status: 'blocked_until_future_spec_gap',
    sourceFields: Object.freeze(['patient_id', 'visit_id']),
    requiredDecision: 'Define when patient/visit references may be logged, how they are redacted in reports, and which roles may read them.',
    persistsAuditRecords: false,
    readsAuditRecords: false,
    exportsAuditRecords: false
  }),
  Object.freeze({
    isolationId: 'ACTOR_CORRELATION_POLICY',
    status: 'blocked_until_future_spec_gap',
    sourceFields: Object.freeze(['actor_user_id', 'correlation_id']),
    requiredDecision: 'Define actor identity binding, correlation-id generation, replay-safe idempotency, and denial logging before audit persistence.',
    createsAuditRecords: false,
    writesDeniedActionAudit: false,
    validatesTokens: false,
    enforcesRbac: false
  })
]);

export const apiAuditPersistenceFailureModeMatrix = Object.freeze([
  Object.freeze({
    failureModeId: 'AUDIT_WRITE_UNAVAILABLE',
    status: 'blocked_until_future_spec_gap',
    requiredDecision: 'State-changing behavior must not proceed without an explicit fail-closed/fail-open policy and healthcare-safety exception handling.',
    createsAuditRecords: false,
    persistsAuditRecords: false,
    productBehaviorImplemented: false
  }),
  Object.freeze({
    failureModeId: 'ACCESS_LOG_BACKPRESSURE',
    status: 'blocked_until_future_spec_gap',
    requiredDecision: 'Define access-log buffering, backpressure, dropping policy, and operator alert labels before route exposure.',
    writesAccessLogs: false,
    persistsAccessLogs: false,
    startsServer: false
  }),
  Object.freeze({
    failureModeId: 'REDACTION_FAILURE',
    status: 'blocked_until_future_spec_gap',
    requiredDecision: 'Define block behavior when an audit/access-log entry cannot be proven PHI-safe.',
    runsRedactionJobs: false,
    persistsAuditRecords: false,
    exportsAuditRecords: false
  })
]);

function buildAuditSourceInventory() {
  return Object.freeze({
    auditStorageObjectCount: AUDIT_STORAGE_OBJECT_LABELS.length,
    auditStorageObjectLabels: AUDIT_STORAGE_OBJECT_LABELS,
    auditOperationCount: AUDIT_OPERATION_DESCRIPTORS.length,
    auditOperationIds: AUDIT_OPERATION_IDS,
    auditOperationModuleCount: AUDIT_OPERATION_MODULE_IDS.length,
    auditOperationModuleIds: AUDIT_OPERATION_MODULE_IDS,
    authorizedRoleLabels: AUDIT_AUTHORIZED_ROLE_LABELS,
    auditOperationsDisabledDescriptorOnly: AUDIT_OPERATION_DESCRIPTORS.every((operation) => operation.activationStatus === 'disabled_descriptor_only')
  });
}

export function previewApiAuditPersistenceDecisionInput(input = {}) {
  const storageObjectLabel =
    typeof input.storageObjectLabel === 'string' && AUDIT_STORAGE_OBJECT_LABELS.includes(input.storageObjectLabel)
      ? input.storageObjectLabel
      : 'unknown_audit_storage_object';
  const auditOperationId =
    typeof input.auditOperationId === 'string' && AUDIT_OPERATION_IDS.includes(input.auditOperationId)
      ? input.auditOperationId
      : 'unknown_audit_operation';
  const tenantLabel =
    typeof input.tenantLabel === 'string' && input.tenantLabel === 'synthetic_tenant'
      ? 'synthetic_tenant'
      : 'unknown_tenant_label';
  const errors = [];

  if (storageObjectLabel === 'unknown_audit_storage_object') {
    errors.push(Object.freeze({ code: 'UNKNOWN_AUDIT_STORAGE_OBJECT', message: 'Audit storage label is not active for persistence decisions.' }));
  }
  if (auditOperationId === 'unknown_audit_operation') {
    errors.push(Object.freeze({ code: 'UNKNOWN_AUDIT_OPERATION', message: 'Audit operation label is not active for persistence decisions.' }));
  }
  if (tenantLabel === 'unknown_tenant_label') {
    errors.push(Object.freeze({ code: 'UNKNOWN_TENANT_LABEL', message: 'Tenant label is not active for audit persistence decisions.' }));
  }

  return Object.freeze({
    ok: errors.length === 0,
    storageObjectLabel,
    auditOperationId,
    tenantLabel,
    persistenceDecision: 'blocked_until_future_spec_gap',
    rawInputEchoed: false,
    wouldCreateAuditRecord: false,
    wouldPersistAuditRecord: false,
    wouldPersistAccessLog: false,
    wouldReadAuditRecord: false,
    wouldExportAuditRecord: false,
    wouldExecuteSql: false,
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false
    }),
    errors: Object.freeze(errors)
  });
}

export function buildApiAuditPersistenceImplementationDecisionReport() {
  const auditSourceInventory = buildAuditSourceInventory();
  const knownPreview = previewApiAuditPersistenceDecisionInput({
    storageObjectLabel: 'aura.audit_log',
    auditOperationId: 'getApiV61M07Audit',
    tenantLabel: 'synthetic_tenant'
  });
  const unknownPreview = previewApiAuditPersistenceDecisionInput({
    storageObjectLabel: 'patient payload DOB token table',
    auditOperationId: 'MRN-secret-audit-route',
    tenantLabel: 'real tenant Jane Doe'
  });
  const serializedUnknownPreview = JSON.stringify(unknownPreview);
  const serializedReportEvidence = JSON.stringify({
    auditSourceInventory,
    knownPreview,
    unknownPreview,
    storageReadinessMatrix: apiAuditPersistenceStorageReadinessMatrix,
    retentionRedactionMatrix: apiAuditPersistenceRetentionRedactionMatrix,
    tenantIsolationMatrix: apiAuditPersistenceTenantIsolationMatrix,
    failureModeMatrix: apiAuditPersistenceFailureModeMatrix
  });
  const forbiddenSubstrings = Object.freeze(['Jane Doe', 'MRN-secret-audit-route', 'patient payload DOB token table', 'real tenant Jane Doe']);

  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    }),
    policy: apiAuditPersistenceImplementationDecisionPolicy,
    auditSourceInventory,
    storageReadinessMatrix: apiAuditPersistenceStorageReadinessMatrix,
    retentionRedactionMatrix: apiAuditPersistenceRetentionRedactionMatrix,
    tenantIsolationMatrix: apiAuditPersistenceTenantIsolationMatrix,
    failureModeMatrix: apiAuditPersistenceFailureModeMatrix,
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
    unknownInputRawValueEchoed:
      serializedUnknownPreview.includes('Jane Doe') ||
      serializedUnknownPreview.includes('MRN-secret-audit-route') ||
      serializedUnknownPreview.includes('patient payload DOB token table') ||
      serializedUnknownPreview.includes('real tenant Jane Doe'),
    forbiddenMatches: Object.freeze(forbiddenSubstrings.filter((substring) => serializedReportEvidence.includes(substring))),
    safety: apiAuditPersistenceImplementationDecisionSafety
  });
}

export function validateApiAuditPersistenceImplementationDecision() {
  const report = buildApiAuditPersistenceImplementationDecisionReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('audit persistence implementation decision policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1174') errors.push('audit persistence implementation decision must cite SPEC_GAP-1174');
  if (report.policy.predecessorSpecGapIds.includes('SPEC_GAP-1173') !== true) errors.push('audit persistence decision must cite SPEC_GAP-1173 predecessor');
  if (report.policy.auditPersistenceAuthorized !== false) errors.push('audit persistence must remain unauthorized');
  if (report.policy.accessLogPersistenceAuthorized !== false) errors.push('access-log persistence must remain unauthorized');
  if (report.policy.auditRecordCreationAuthorized !== false) errors.push('audit record creation must remain unauthorized');
  if (report.policy.auditRouteActivationAuthorized !== false) errors.push('audit route activation must remain unauthorized');
  if (report.policy.deniedActionAuditAuthorized !== false) errors.push('denied-action audit writes must remain unauthorized');
  if (report.policy.databaseAccessAuthorized !== false) errors.push('database access must remain unauthorized');
  if (report.auditSourceInventory.auditStorageObjectCount !== 4) errors.push('audit source inventory must retain 4 audit-related SQL object labels');
  if (report.auditSourceInventory.auditOperationCount !== 30) errors.push('audit source inventory must retain 30 audit OpenAPI descriptors');
  if (report.auditSourceInventory.auditOperationModuleCount !== 30) errors.push('audit source inventory must retain 30 audit operation module labels');
  if (report.auditSourceInventory.authorizedRoleLabels.includes('auditor, compliance') !== true) errors.push('audit operations must retain auditor/compliance role label');
  if (report.auditSourceInventory.auditOperationsDisabledDescriptorOnly !== true) errors.push('audit operations must remain disabled descriptors only');
  if (report.knownPreview.ok !== true) errors.push('known audit persistence preview must be recognized as source-backed labels');
  if (report.knownPreview.wouldPersistAuditRecord !== false) errors.push('known audit preview must not persist audit records');
  if (report.unknownPreview.ok !== false) errors.push('unknown audit preview must fail safely');
  if (report.unknownPreview.rawInputEchoed !== false) errors.push('unknown audit preview must not echo raw input');
  if (report.unknownInputRawValueEchoed !== false) errors.push('unknown audit preview must not include raw PHI/secret-like input');
  if (report.routeCount !== 0) errors.push('audit decision must add zero routes');
  if (report.activeRouteCountOnImport !== 0) errors.push('audit decision must have zero active routes on import');
  if (report.productionExposedRouteCount !== 0) errors.push('audit decision must expose zero production routes');
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('permissions must remain visible scaffolding only');
  if (report.forbiddenMatches.length !== 0) errors.push(`audit persistence decision found forbidden raw strings: ${report.forbiddenMatches.join(', ')}`);

  for (const row of report.storageReadinessMatrix) {
    if (row.createsAuditRecords === true) errors.push(`${row.storageObjectLabel} must not create audit records`);
    if (row.writesAuditRecords === true) errors.push(`${row.storageObjectLabel} must not write audit records`);
    if (row.persistsAuditRecords === true) errors.push(`${row.storageObjectLabel} must not persist audit records`);
    if (row.performsDatabaseAccess === true) errors.push(`${row.storageObjectLabel} must not access a database`);
    if (row.executesSql === true) errors.push(`${row.storageObjectLabel} must not execute SQL`);
  }

  for (const row of [...report.retentionRedactionMatrix, ...report.failureModeMatrix]) {
    if (row.writesAuditRecords === true) errors.push(`${row.controlId ?? row.failureModeId} must not write audit records`);
    if (row.persistsAuditRecords === true) errors.push(`${row.controlId ?? row.failureModeId} must not persist audit records`);
    if (row.writesAccessLogs === true) errors.push(`${row.controlId ?? row.failureModeId} must not write access logs`);
    if (row.persistsAccessLogs === true) errors.push(`${row.controlId ?? row.failureModeId} must not persist access logs`);
    if (row.exportsAuditRecords === true) errors.push(`${row.controlId ?? row.failureModeId} must not export audit records`);
    if (row.startsServer === true) errors.push(`${row.controlId ?? row.failureModeId} must not start a server`);
  }

  for (const row of report.tenantIsolationMatrix) {
    if (row.persistsAuditRecords === true) errors.push(`${row.isolationId} must not persist audit records`);
    if (row.readsAuditRecords === true) errors.push(`${row.isolationId} must not read audit records`);
    if (row.exportsAuditRecords === true) errors.push(`${row.isolationId} must not export audit records`);
    if (row.validatesTokens === true) errors.push(`${row.isolationId} must not validate tokens`);
    if (row.enforcesRbac === true) errors.push(`${row.isolationId} must not enforce RBAC`);
  }

  for (const [key, value] of Object.entries(apiAuditPersistenceImplementationDecisionSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'decisionPacketImplemented' ||
      key === 'metadataOnly' ||
      key === 'sourceBackedAuditStorageReferenced' ||
      key === 'sourceBackedAuditOperationsReferenced'
    ) {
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
