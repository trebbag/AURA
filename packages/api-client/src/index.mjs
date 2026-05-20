import { access, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import {
  apiOperationStubsById,
  apiResponseEnvelopeContract,
  apiRuntimeBoundaryContract
} from '../../../apps/api/src/index.mjs';
import { contracts, operations } from '../../contracts/src/index.mjs';

const sourceSpecPath = 'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml';
const generatedTypesPath = 'packages/api-client/src/generated/aura-openapi.d.ts';
const generatedTypesAbsolutePath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  'generated/aura-openapi.d.ts'
);

export const apiClientSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  containsPhi: false,
  containsSecrets: false,
  createsRuntimeClient: false,
  performsHttpRequests: false,
  validatesRequests: false,
  serializesRuntimeResponses: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  persistsAuditLog: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
  performsWorkflowRouting: false,
  callsExternalSystems: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false
});

export const apiClientTransportPolicy = Object.freeze({
  specGapId: 'SPEC_GAP-0062',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_transport_policy',
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/spec-gaps/SPEC_GAP-0062-api-client-transport-policy.md'
  ]),
  transportRuntimeImplemented: false,
  authInjectionImplemented: false,
  retryRuntimeImplemented: false,
  idempotencyRuntimeImplemented: false,
  envelopeParsingPolicyDefined: true,
  performsHttpRequests: false,
  callsExternalSystems: false,
  productBehaviorImplemented: false
});

const apiClientTransportPrerequisiteSourceArtifacts = Object.freeze([
  'AGENTS.md',
  'docs/generated/build-ledger.md',
  'docs/generated/spec-index.md',
  'docs/generated/SPEC_GAPS.md',
  'docs/spec-gaps/SPEC_GAP-0615-dev-health-listener-final-hardening-checkpoint.md',
  'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml',
  'apps/api/src/index.mjs',
  'packages/api-client/src/index.mjs'
]);

export const apiClientTransportPrerequisiteSafety = Object.freeze({
  syntheticDataOnly: true,
  metadataOnlyDecisionPack: true,
  productBehaviorImplemented: false,
  createsRuntimeClient: false,
  performsHttpRequests: false,
  injectsAuthorizationHeaders: false,
  validatesRequests: false,
  serializesRuntimeResponses: false,
  parsesLiveResponses: false,
  retriesRequests: false,
  deduplicatesIdempotencyKeys: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  persistsAuditLog: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
  performsWorkflowRouting: false,
  callsExternalSystems: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false
});

export const apiClientTransportPrerequisiteDecisionPack = Object.freeze({
  specGapRange: Object.freeze(['SPEC_GAP-0636', 'SPEC_GAP-0645']),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_api_client_transport_prerequisite_packet',
  sourceArtifacts: apiClientTransportPrerequisiteSourceArtifacts,
  currentStatus: 'blocked_until_future_spec_gap',
  transportRuntimeAuthorized: false,
  runtimeClientAuthorized: false,
  authInjectionAuthorized: false,
  retryRuntimeAuthorized: false,
  idempotencyRuntimeAuthorized: false,
  liveEnvelopeParsingAuthorized: false,
  requiredBeforeActivation: Object.freeze([
    'base URL and environment allowlist policy',
    'auth token injection boundary',
    'retry and timeout policy',
    'idempotency key propagation policy',
    'response envelope runtime parsing policy',
    'PHI-safe client error handling policy',
    'network test harness and no-live-integration controls',
    'security review'
  ]),
  allowedEvidenceLabels: Object.freeze([
    'operation ID',
    'route path',
    'HTTP method label',
    'environment label',
    'auth context label',
    'idempotency label',
    'retry policy label',
    'timeout policy label',
    'envelope field label',
    'SPEC_GAP ID',
    'disabled behavior flag'
  ]),
  forbiddenSensitiveValues: Object.freeze([
    'raw PHI',
    'raw patient identifiers',
    'clinical text',
    'billing text',
    'AI output',
    'secrets',
    'tokens',
    'payload snippets',
    'request body values',
    'response body values',
    'external IDs',
    'live integration data'
  ]),
  ...apiClientTransportPrerequisiteSafety
});

export const apiClientTransportPrerequisiteMatrix = Object.freeze([
  Object.freeze({
    specGapId: 'SPEC_GAP-0638',
    prerequisiteId: 'BASE_URL_ENVIRONMENT',
    status: 'blocked_until_future_spec_gap',
    requiredDecision: 'Select environment variable, allowed host policy, and local/staging/prod boundary before transport exists.',
    createsRuntimeClient: false,
    performsHttpRequests: false
  }),
  Object.freeze({
    specGapId: 'SPEC_GAP-0639',
    prerequisiteId: 'AUTH_INJECTION',
    status: 'blocked_until_future_spec_gap',
    requiredDecision: 'Define how auth context labels become headers without exposing raw tokens.',
    injectsAuthorizationHeaders: false,
    performsHttpRequests: false
  }),
  Object.freeze({
    specGapId: 'SPEC_GAP-0640',
    prerequisiteId: 'RETRY_TIMEOUT',
    status: 'blocked_until_future_spec_gap',
    requiredDecision: 'Define retry, timeout, cancellation, and error-class behavior before network execution.',
    retriesRequests: false,
    performsHttpRequests: false
  }),
  Object.freeze({
    specGapId: 'SPEC_GAP-0641',
    prerequisiteId: 'IDEMPOTENCY_KEY',
    status: 'blocked_until_future_spec_gap',
    requiredDecision: 'Define idempotency-key propagation for future state-changing operations before transport exists.',
    deduplicatesIdempotencyKeys: false,
    performsHttpRequests: false
  }),
  Object.freeze({
    specGapId: 'SPEC_GAP-0642',
    prerequisiteId: 'ENVELOPE_PARSING_RUNTIME',
    status: 'blocked_until_future_spec_gap',
    requiredDecision: 'Authorize live response envelope parsing and PHI-safe error handling separately from preview parsing.',
    parsesLiveResponses: false,
    serializesRuntimeResponses: false
  }),
  Object.freeze({
    specGapId: 'SPEC_GAP-0643',
    prerequisiteId: 'NO_HTTP_TRANSPORT_PROOF',
    status: 'passing_current_metadata',
    requiredDecision: 'Current package exports no HTTP transport or runtime client.',
    createsRuntimeClient: false,
    performsHttpRequests: false
  })
]);

export const apiClientGenerationContract = Object.freeze({
  sourceGapId: 'SPEC_GAP-0039',
  sourceGapStatus: apiRuntimeBoundaryContract.sourceGapStatus,
  selectedOption: apiRuntimeBoundaryContract.selectedOption,
  generator: apiRuntimeBoundaryContract.generatedClient.toolchain,
  generatorPackageVersion: '7.13.0',
  sourceSpecPath,
  generatedTypesPath,
  responseEnvelopeFields: apiResponseEnvelopeContract.fields,
  operationCount: operations.length,
  pathCount: new Set(operations.map((operation) => operation.path)).size,
  generatedTypeDeclarationsOnly: true,
  executableClientImplemented: false,
  runtimeSerializationImplemented: false,
  productBehaviorImplemented: false
});

function getKnownOperation(operationId) {
  return typeof operationId === 'string' ? apiOperationStubsById[operationId] : undefined;
}

export function buildApiClientRequestDescriptor(input = {}) {
  const operation = getKnownOperation(input.operationId);
  const idempotencyLabel =
    typeof input.idempotencyLabel === 'string' ? 'idempotency_label_present' : 'missing_idempotency_label';
  const authContextLabel = typeof input.authContextLabel === 'string' ? 'auth_context_label_present' : 'missing_auth_context_label';

  return Object.freeze({
    specGapId: 'SPEC_GAP-0063',
    helperName: 'buildApiClientRequestDescriptor',
    sideEffectFree: true,
    metadataOnlyOutput: true,
    phiSafe: true,
    operationId: operation?.operationId ?? (typeof input.operationId === 'string' ? 'unknown_operation' : 'missing_operation_id'),
    method: operation?.method ?? 'unknown_method',
    path: operation?.path ?? 'unknown_path',
    moduleId: operation?.moduleId ?? 'unknown_module',
    authContextLabel,
    idempotencyLabel,
    requestBodyPolicy: 'request bodies are not accepted, generated, serialized, or echoed',
    performsHttpRequests: false,
    injectsAuthorizationHeaders: false,
    retriesRequests: false,
    deduplicatesIdempotencyKeys: false,
    productBehaviorImplemented: false
  });
}

export function parseApiClientEnvelopePreview(envelope = {}) {
  const isObject = envelope && typeof envelope === 'object' && !Array.isArray(envelope);
  const missingFieldLabels = isObject
    ? apiResponseEnvelopeContract.fields.filter((field) => !(field in envelope))
    : apiResponseEnvelopeContract.fields;
  const errorCodes = [];

  if (!isObject) {
    errorCodes.push('ENVELOPE_NOT_OBJECT');
  }

  if (missingFieldLabels.length > 0) {
    errorCodes.push('ENVELOPE_FIELD_MISSING');
  }

  return Object.freeze({
    specGapId: 'SPEC_GAP-0064',
    helperName: 'parseApiClientEnvelopePreview',
    ok: isObject && missingFieldLabels.length === 0,
    sideEffectFree: true,
    metadataOnlyOutput: true,
    phiSafe: true,
    envelopeFields: apiResponseEnvelopeContract.fields,
    missingFieldLabels: Object.freeze(missingFieldLabels),
    errorCodes: Object.freeze(errorCodes),
    parsedDataPolicy: 'payload values are not parsed or echoed by this preview',
    performsHttpRequests: false,
    parsesLiveResponses: false,
    productBehaviorImplemented: false
  });
}

export function buildApiClientGenerationReport() {
  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    }),
    generation: apiClientGenerationContract,
    transportPolicy: apiClientTransportPolicy,
    transportPrerequisites: buildApiClientTransportPrerequisiteReport(),
    safety: apiClientSafety
  });
}

export function buildApiClientTransportPrerequisiteReport() {
  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    }),
    decisionPack: apiClientTransportPrerequisiteDecisionPack,
    matrix: apiClientTransportPrerequisiteMatrix,
    operationCount: operations.length,
    generatedTypeDeclarationsOnly: apiClientGenerationContract.generatedTypeDeclarationsOnly,
    transportPolicy: apiClientTransportPolicy,
    safety: apiClientTransportPrerequisiteSafety
  });
}

export function validateApiClientTransportPrerequisites(input = {}) {
  const report = buildApiClientTransportPrerequisiteReport();
  const operation = getKnownOperation(input.operationId);
  const errors = [];

  if (report.sourceHealth.generatedSpecGaps !== 0) errors.push('generated spec gaps must remain zero');
  if (report.sourceHealth.productBehaviorImplemented !== false) errors.push('product behavior must remain disabled');
  if (report.operationCount !== 1278) errors.push('API client transport prerequisites must cover 1278 operations');
  if (report.decisionPack.transportRuntimeAuthorized !== false) errors.push('transport runtime must remain unauthorized');
  if (report.decisionPack.runtimeClientAuthorized !== false) errors.push('runtime client must remain unauthorized');
  if (report.decisionPack.authInjectionAuthorized !== false) errors.push('auth injection must remain unauthorized');
  if (report.decisionPack.liveEnvelopeParsingAuthorized !== false) errors.push('live envelope parsing must remain unauthorized');
  if (report.transportPolicy.performsHttpRequests !== false) errors.push('transport policy must not perform HTTP requests');

  for (const prerequisite of apiClientTransportPrerequisiteMatrix) {
    if (prerequisite.createsRuntimeClient === true) errors.push(`${prerequisite.prerequisiteId} must not create runtime clients`);
    if (prerequisite.performsHttpRequests === true) errors.push(`${prerequisite.prerequisiteId} must not perform HTTP requests`);
    if (prerequisite.injectsAuthorizationHeaders === true) errors.push(`${prerequisite.prerequisiteId} must not inject auth headers`);
    if (prerequisite.retriesRequests === true) errors.push(`${prerequisite.prerequisiteId} must not retry requests`);
    if (prerequisite.parsesLiveResponses === true) errors.push(`${prerequisite.prerequisiteId} must not parse live responses`);
  }

  for (const [key, value] of Object.entries(apiClientTransportPrerequisiteSafety)) {
    if (key === 'syntheticDataOnly' || key === 'metadataOnlyDecisionPack') {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  const inputPreview = Object.freeze({
    operationId: operation?.operationId ?? (typeof input.operationId === 'string' ? 'unknown_operation' : 'missing_operation_id'),
    method: operation?.method ?? 'unknown_method',
    path: operation?.path ?? 'unknown_path',
    moduleId: operation?.moduleId ?? 'unknown_module',
    transportStatus: 'not_implemented',
    rawInputEchoed: false
  });

  return Object.freeze({
    ok: errors.length === 0,
    errors: Object.freeze(errors),
    inputPreview,
    report
  });
}

export async function readGeneratedOpenApiDeclaration() {
  return readFile(generatedTypesAbsolutePath, 'utf8');
}

export async function validateApiClientGeneration() {
  let generatedTypesExist = false;

  try {
    await access(generatedTypesAbsolutePath);
    generatedTypesExist = true;
  } catch {
    generatedTypesExist = false;
  }

  const report = buildApiClientGenerationReport();

  return Object.freeze({
    ok:
      generatedTypesExist &&
      report.sourceHealth.generatedSpecGaps === 0 &&
      report.sourceHealth.productBehaviorImplemented === false &&
      report.generation.sourceGapStatus === 'resolved' &&
      report.generation.selectedOption === 'option-1' &&
      report.generation.generator === 'openapi-typescript' &&
      report.generation.operationCount === 1278 &&
      report.generation.pathCount === 1041 &&
      report.generation.generatedTypeDeclarationsOnly === true &&
      report.generation.executableClientImplemented === false &&
      report.generation.runtimeSerializationImplemented === false &&
      report.generation.productBehaviorImplemented === false &&
      report.transportPolicy.transportRuntimeImplemented === false &&
      report.transportPolicy.performsHttpRequests === false &&
      report.transportPrerequisites.decisionPack.transportRuntimeAuthorized === false &&
      report.transportPrerequisites.safety.performsHttpRequests === false &&
      apiClientSafety.productBehaviorImplemented === false &&
      apiClientSafety.createsRuntimeClient === false &&
      apiClientSafety.performsHttpRequests === false,
    generatedTypesExist,
    generatedSpecGaps: report.sourceHealth.generatedSpecGaps,
    operationCount: report.generation.operationCount,
    pathCount: report.generation.pathCount,
    sourceGapStatus: report.generation.sourceGapStatus,
    selectedOption: report.generation.selectedOption,
    generator: report.generation.generator,
    generatedTypeDeclarationsOnly: report.generation.generatedTypeDeclarationsOnly,
    executableClientImplemented: report.generation.executableClientImplemented,
    performsHttpRequests: apiClientSafety.performsHttpRequests,
    transportPolicySpecGapId: report.transportPolicy.specGapId,
    transportPrerequisiteSpecGapRange: report.transportPrerequisites.decisionPack.specGapRange
  });
}

export default Object.freeze({
  apiClientGenerationContract,
  apiClientSafety,
  apiClientTransportPolicy,
  apiClientTransportPrerequisiteDecisionPack,
  apiClientTransportPrerequisiteMatrix,
  apiClientTransportPrerequisiteSafety,
  buildApiClientRequestDescriptor,
  buildApiClientGenerationReport,
  buildApiClientTransportPrerequisiteReport,
  parseApiClientEnvelopePreview,
  readGeneratedOpenApiDeclaration,
  validateApiClientTransportPrerequisites,
  validateApiClientGeneration
});
