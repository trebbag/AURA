import { access, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import {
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

export function buildApiClientGenerationReport() {
  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    }),
    generation: apiClientGenerationContract,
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
    performsHttpRequests: apiClientSafety.performsHttpRequests
  });
}

export default Object.freeze({
  apiClientGenerationContract,
  apiClientSafety,
  buildApiClientGenerationReport,
  readGeneratedOpenApiDeclaration,
  validateApiClientGeneration
});
