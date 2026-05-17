import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

import {
  apiContractReadinessBlocker,
  apiContractReadinessSafety,
  apiEnvelopeAuthorities,
  buildApiContractReadinessReport,
  validateApiContractReadiness
} from './index.mjs';

const specGapPath = new URL('../../../docs/spec-gaps/SPEC_GAP-0038-api-response-envelope-divergence.md', import.meta.url);

const expectedMethods = Object.freeze({
  GET: 518,
  PATCH: 236,
  POST: 524
});

assert.equal(apiContractReadinessSafety.syntheticDataOnly, true);
assert.equal(apiContractReadinessSafety.productBehaviorImplemented, false);
assert.equal(apiContractReadinessSafety.containsPhi, false);
assert.equal(apiContractReadinessSafety.containsSecrets, false);
assert.equal(apiContractReadinessSafety.implementsEndpointHandlers, false);
assert.equal(apiContractReadinessSafety.validatesRequests, false);
assert.equal(apiContractReadinessSafety.serializesRuntimeResponses, false);
assert.equal(apiContractReadinessSafety.enforcesAuthorization, false);
assert.equal(apiContractReadinessSafety.enforcesRbac, false);
assert.equal(apiContractReadinessSafety.persistsAuditLog, false);
assert.equal(apiContractReadinessSafety.performsDatabaseAccess, false);
assert.equal(apiContractReadinessSafety.emitsEvents, false);
assert.equal(apiContractReadinessSafety.performsWorkflowRouting, false);
assert.equal(apiContractReadinessSafety.callsExternalSystems, false);
assert.equal(apiContractReadinessSafety.performsWriteback, false);
assert.equal(apiContractReadinessSafety.performsClinicalDecisioning, false);
assert.equal(apiContractReadinessSafety.performsBillingCodingOrClaimActions, false);

assert.equal(apiContractReadinessBlocker.specGapId, 'SPEC_GAP-0038');
assert.equal(apiContractReadinessBlocker.status, 'resolved');
assert(existsSync(specGapPath));

assert.deepEqual(
  apiEnvelopeAuthorities.map((authority) => authority.sourceId),
  ['qa-controlled-technical-spec', 'openapi-expanded-contract']
);

const report = buildApiContractReadinessReport();
assert.equal(report.sourceHealth.generatedSpecGaps, 0);
assert.equal(report.sourceHealth.productBehaviorImplemented, false);
assert.equal(report.operationCount, 1278);
assert.equal(report.moduleCount, 36);
assert.equal(report.modules.at(0), 'M00');
assert.equal(report.modules.at(-1), 'M35');
assert.deepEqual(report.methodCounts, expectedMethods);
assert.deepEqual(report.operationsMissingOperationId, []);
assert.deepEqual(report.operationsMissingPath, []);
assert.deepEqual(report.operationsMissingModuleId, []);
assert.equal(report.operationsMissingAuthorizedRoleCount, 738);
assert.equal(report.responseEnvelopeConflictOpen, false);
assert.equal(report.handlerImplementationBlocked, false);
assert.deepEqual(report.envelopeFieldConflicts.successOnlyInQaSpec, []);
assert.deepEqual(report.envelopeFieldConflicts.successOnlyInOpenApi, []);
assert.deepEqual(report.envelopeFieldConflicts.errorOnlyInQaSpec, []);
assert.deepEqual(report.envelopeFieldConflicts.errorOnlyInOpenApi, []);

const validation = validateApiContractReadiness();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.equal(validation.operationCount, 1278);
assert.equal(validation.moduleCount, 36);
assert.deepEqual(validation.operationsMissingOperationId, []);
assert.deepEqual(validation.operationsMissingPath, []);
assert.deepEqual(validation.operationsMissingModuleId, []);
assert.equal(validation.operationsMissingAuthorizedRoleCount, 738);
assert.equal(validation.responseEnvelopeConflictOpen, false);
assert.equal(validation.handlerImplementationBlocked, false);
assert.equal(validation.specGapId, 'SPEC_GAP-0038');

console.log('AURA API contract readiness smoke checks passed');
