import assert from 'node:assert/strict';

import {
  azureDeploymentIdentityBoundaryPolicy,
  azureScaffoldSafety,
  azureScaffoldSkeletonValidation,
  validateAzureScaffoldSkeleton
} from './index.mjs';

assert.equal(azureScaffoldSafety.syntheticDataOnly, true);
assert.equal(azureScaffoldSafety.productBehaviorImplemented, false);
assert.equal(azureScaffoldSafety.containsPhi, false);
assert.equal(azureScaffoldSafety.containsSecrets, false);
assert.equal(azureScaffoldSafety.provisionsAzureResources, false);
assert.equal(azureScaffoldSafety.createsEntraApplications, false);
assert.equal(azureScaffoldSafety.storesSecrets, false);
assert.equal(azureScaffoldSafety.callsAzureApis, false);

assert.equal(azureDeploymentIdentityBoundaryPolicy.specGapId, 'SPEC_GAP-0072');
assert.equal(azureDeploymentIdentityBoundaryPolicy.status, 'resolved');
assert.equal(azureDeploymentIdentityBoundaryPolicy.cloudDirection, 'Azure-first');
assert.equal(azureDeploymentIdentityBoundaryPolicy.identityDirection, 'Entra/OIDC-ready');
assert.equal(azureDeploymentIdentityBoundaryPolicy.metadataOnly, true);
assert.equal(azureDeploymentIdentityBoundaryPolicy.provisionsAzureResources, false);
assert.equal(azureDeploymentIdentityBoundaryPolicy.createsEntraApplications, false);
assert.equal(azureDeploymentIdentityBoundaryPolicy.storesSecrets, false);
assert.equal(azureDeploymentIdentityBoundaryPolicy.productBehaviorImplemented, false);
assert(azureDeploymentIdentityBoundaryPolicy.forbiddenSensitiveValues.includes('client secrets'));
assert(azureDeploymentIdentityBoundaryPolicy.forbiddenSensitiveValues.includes('connection strings'));
assert(azureDeploymentIdentityBoundaryPolicy.forbiddenSensitiveValues.includes('raw PHI'));

assert.equal(azureScaffoldSkeletonValidation.specGapId, 'SPEC_GAP-0073');
assert.equal(azureScaffoldSkeletonValidation.status, 'resolved');
assert.equal(azureScaffoldSkeletonValidation.metadataOnly, true);
assert.equal(azureScaffoldSkeletonValidation.createsInfrastructureFilesForProvisioning, false);
assert.equal(azureScaffoldSkeletonValidation.provisionsAzureResources, false);
assert.equal(azureScaffoldSkeletonValidation.createsDeploymentPipelines, false);
assert.equal(azureScaffoldSkeletonValidation.storesSecrets, false);
assert.equal(azureScaffoldSkeletonValidation.callsAzureApis, false);
assert.equal(azureScaffoldSkeletonValidation.productBehaviorImplemented, false);

const validation = validateAzureScaffoldSkeleton();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.equal(validation.boundarySpecGapId, 'SPEC_GAP-0072');
assert.equal(validation.skeletonSpecGapId, 'SPEC_GAP-0073');
assert.equal(validation.provisionsAzureResources, false);
assert.equal(validation.storesSecrets, false);
assert.equal(validation.productBehaviorImplemented, false);

console.log('AURA Azure scaffold metadata smoke checks passed');
