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
    safety: apiClientSafety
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
    transportPolicySpecGapId: report.transportPolicy.specGapId
  });
}

export default Object.freeze({
  apiClientGenerationContract,
  apiClientSafety,
  apiClientTransportPolicy,
  buildApiClientRequestDescriptor,
  buildApiClientGenerationReport,
  parseApiClientEnvelopePreview,
  readGeneratedOpenApiDeclaration,
  validateApiClientGeneration
});
