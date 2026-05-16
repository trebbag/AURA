import assert from 'node:assert/strict';

import {
  expectedPreVisitEventNames,
  expectedPreVisitOperationIds,
  getPreVisitApiOperationStub,
  getPreVisitEventInterface,
  getPreVisitRbacScaffoldForRole,
  getPreVisitScaffoldTests,
  preVisitApiOperationStubs,
  preVisitAuditScaffold,
  preVisitEventInterfaces,
  preVisitRbacScaffolds,
  preVisitScaffoldContract,
  preVisitScaffoldSafety,
  validatePreVisitScaffoldContract
} from './index.mjs';

assert.equal(preVisitScaffoldSafety.syntheticDataOnly, true);
assert.equal(preVisitScaffoldSafety.metadataOnly, true);
assert.equal(preVisitScaffoldSafety.productBehaviorImplemented, false);
assert.equal(preVisitScaffoldSafety.apiHandlersImplemented, false);
assert.equal(preVisitScaffoldSafety.authorizationImplemented, false);
assert.equal(preVisitScaffoldSafety.rbacEvaluationImplemented, false);
assert.equal(preVisitScaffoldSafety.auditPersistenceImplemented, false);
assert.equal(preVisitScaffoldSafety.eventBusImplemented, false);
assert.equal(preVisitScaffoldSafety.databaseAccessImplemented, false);
assert.equal(preVisitScaffoldSafety.workflowRoutingImplemented, false);
assert.equal(preVisitScaffoldSafety.writebackImplemented, false);
assert.equal(preVisitScaffoldSafety.performsClinicalDecisioning, false);
assert.equal(preVisitScaffoldSafety.performsBillingCodingOrClaimActions, false);
assert.equal(preVisitScaffoldSafety.performsInfectionControlRouting, false);

assert.equal(preVisitApiOperationStubs.length, 39);
assert.equal(preVisitEventInterfaces.length, 6);
assert.equal(preVisitRbacScaffolds.length, 19);
assert.equal(preVisitScaffoldContract.databaseObjects.length, 7);
assert.equal(preVisitScaffoldContract.tests.length, 10);
assert.equal(preVisitScaffoldContract.backlogItems.length, 5);

for (const operationId of expectedPreVisitOperationIds) {
  const stub = getPreVisitApiOperationStub(operationId);
  assert(stub, `Missing expected M07 operation stub ${operationId}`);
  assert.equal(stub.moduleId, 'M07');
  assert.equal(stub.handlerImplemented, false);
  assert.equal(stub.requestValidationImplemented, false);
  assert.equal(stub.authorizationImplemented, false);
  assert.equal(stub.callsDatabase, false);
  assert.equal(stub.emitsEvents, false);
  assert.equal(stub.productBehaviorImplemented, false);
}

for (const eventName of expectedPreVisitEventNames) {
  const eventInterface = getPreVisitEventInterface(eventName);
  assert(eventInterface, `Missing expected M07 event interface ${eventName}`);
  assert.equal(eventInterface.idempotencyKeyRequired, true);
  assert.equal(eventInterface.auditConsumerDeclared, true);
  assert.equal(eventInterface.payloadSchemaImplemented, false);
  assert.equal(eventInterface.validatorImplemented, false);
  assert.equal(eventInterface.producerImplemented, false);
  assert.equal(eventInterface.consumerImplemented, false);
  assert.equal(eventInterface.productBehaviorImplemented, false);
  assert(eventInterface.requiredEnvelopeFields.includes('tenant_id'));
  assert(eventInterface.requiredEnvelopeFields.includes('correlation_id'));
}

const maScaffold = getPreVisitRbacScaffoldForRole('MA');
assert(maScaffold);
assert.equal(maScaffold.denyByDefaultRuleCaptured, true);
assert.equal(maScaffold.permissionDeniedStateRequired, true);
assert.equal(maScaffold.evaluatorImplemented, false);
assert.equal(maScaffold.authorizationImplemented, false);
assert.equal(maScaffold.productBehaviorImplemented, false);
assert(maScaffold.grantedPermissions.includes('read'));
assert(maScaffold.grantedPermissions.includes('create_task'));

const ownerScaffold = getPreVisitRbacScaffoldForRole('Owner Autonomous NP');
assert(ownerScaffold);
assert.equal(ownerScaffold.highRiskApprovalPermissionPresent, true);
assert.equal(ownerScaffold.auditOnDeniedActionImplemented, false);

assert.equal(getPreVisitApiOperationStub('unknownOperation'), undefined);
assert.equal(getPreVisitEventInterface('unknown.event'), undefined);
assert.equal(getPreVisitRbacScaffoldForRole('Unknown Role'), undefined);
assert.equal(getPreVisitScaffoldTests('event_contract').length, 1);
assert.deepEqual(getPreVisitScaffoldTests('unknown_family'), []);

assert.deepEqual(preVisitAuditScaffold.auditOperationIds, ['getApiV61M07Audit']);
assert.deepEqual([...preVisitAuditScaffold.auditConsumerEventNames].sort(), [...expectedPreVisitEventNames].sort());
assert(preVisitAuditScaffold.auditTableNames.includes('aura.audit_log'));
assert.equal(preVisitAuditScaffold.auditLoggerImplemented, false);
assert.equal(preVisitAuditScaffold.auditPersistenceImplemented, false);
assert.equal(preVisitAuditScaffold.eventEmissionImplemented, false);
assert.equal(preVisitAuditScaffold.databaseAccessImplemented, false);
assert.equal(preVisitAuditScaffold.productBehaviorImplemented, false);

const validation = validatePreVisitScaffoldContract();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.equal(validation.operationStubCount, 39);
assert.equal(validation.eventInterfaceCount, 6);
assert.equal(validation.rbacScaffoldCount, 19);
assert.equal(validation.databaseObjectCount, 7);
assert.equal(validation.testReferenceCount, 10);
assert.equal(validation.backlogItemCount, 5);
assert.deepEqual(validation.missingExpectedOperations, []);
assert.deepEqual(validation.missingExpectedEvents, []);
assert.deepEqual(validation.apiStubsWithBehavior, []);
assert.deepEqual(validation.eventInterfacesWithBehavior, []);
assert.deepEqual(validation.rbacScaffoldsWithBehavior, []);
assert.deepEqual(validation.rolesMissingDeniedState, []);
assert.deepEqual(validation.missingAuditCoverage, []);
assert(validation.permissionNames.includes('read'));
assert(validation.permissionNames.includes('approve_high_risk'));

console.log('AURA PreVisit scaffold contract smoke checks passed');
