import assert from 'node:assert/strict';

import {
  apiClientGenerationContract,
  apiClientSafety,
  buildApiClientGenerationReport,
  readGeneratedOpenApiDeclaration,
  validateApiClientGeneration
} from './index.mjs';

assert.equal(apiClientSafety.syntheticDataOnly, true);
assert.equal(apiClientSafety.productBehaviorImplemented, false);
assert.equal(apiClientSafety.containsPhi, false);
assert.equal(apiClientSafety.containsSecrets, false);
assert.equal(apiClientSafety.createsRuntimeClient, false);
assert.equal(apiClientSafety.performsHttpRequests, false);
assert.equal(apiClientSafety.validatesRequests, false);
assert.equal(apiClientSafety.serializesRuntimeResponses, false);
assert.equal(apiClientSafety.enforcesAuthorization, false);
assert.equal(apiClientSafety.enforcesRbac, false);
assert.equal(apiClientSafety.persistsAuditLog, false);
assert.equal(apiClientSafety.performsDatabaseAccess, false);
assert.equal(apiClientSafety.emitsEvents, false);
assert.equal(apiClientSafety.performsWorkflowRouting, false);
assert.equal(apiClientSafety.callsExternalSystems, false);
assert.equal(apiClientSafety.performsWriteback, false);
assert.equal(apiClientSafety.performsClinicalDecisioning, false);
assert.equal(apiClientSafety.performsBillingCodingOrClaimActions, false);
assert.equal(apiClientSafety.performsInfectionControlDecisioning, false);
assert.equal(apiClientSafety.performsAiBehavior, false);

assert.equal(apiClientGenerationContract.sourceGapId, 'SPEC_GAP-0039');
assert.equal(apiClientGenerationContract.sourceGapStatus, 'resolved');
assert.equal(apiClientGenerationContract.selectedOption, 'option-1');
assert.equal(apiClientGenerationContract.generator, 'openapi-typescript');
assert.equal(apiClientGenerationContract.generatorPackageVersion, '7.13.0');
assert.equal(apiClientGenerationContract.operationCount, 1278);
assert.equal(apiClientGenerationContract.pathCount, 1041);
assert.deepEqual(apiClientGenerationContract.responseEnvelopeFields, [
  'requestId',
  'tenantId',
  'data',
  'warnings',
  'errors',
  'auditRef',
  'permissions'
]);
assert.equal(apiClientGenerationContract.generatedTypeDeclarationsOnly, true);
assert.equal(apiClientGenerationContract.executableClientImplemented, false);
assert.equal(apiClientGenerationContract.runtimeSerializationImplemented, false);
assert.equal(apiClientGenerationContract.productBehaviorImplemented, false);

const report = buildApiClientGenerationReport();
assert.equal(report.sourceHealth.generatedSpecGaps, 0);
assert.equal(report.sourceHealth.productBehaviorImplemented, false);
assert.equal(report.generation.operationCount, 1278);
assert.equal(report.generation.pathCount, 1041);
assert.equal(report.safety.performsHttpRequests, false);

const declaration = await readGeneratedOpenApiDeclaration();
assert.match(declaration, /export interface paths/);
assert.match(declaration, /"\/api\/v6\.1\/m07\/health"/);
assert.match(declaration, /getApiV61M07Health/);
assert.match(declaration, /SuccessEnvelope/);
assert.match(declaration, /ErrorEnvelope/);

const validation = await validateApiClientGeneration();
assert.equal(validation.ok, true);
assert.equal(validation.generatedTypesExist, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.equal(validation.operationCount, 1278);
assert.equal(validation.pathCount, 1041);
assert.equal(validation.sourceGapStatus, 'resolved');
assert.equal(validation.selectedOption, 'option-1');
assert.equal(validation.generator, 'openapi-typescript');
assert.equal(validation.generatedTypeDeclarationsOnly, true);
assert.equal(validation.executableClientImplemented, false);
assert.equal(validation.performsHttpRequests, false);

console.log('AURA generated API-client type boundary smoke checks passed');
