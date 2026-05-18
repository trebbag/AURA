import { contracts } from '../../contracts/src/index.mjs';

export const azureScaffoldSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  containsPhi: false,
  containsSecrets: false,
  provisionsAzureResources: false,
  createsEntraApplications: false,
  createsDeploymentPipelines: false,
  storesSecrets: false,
  callsAzureApis: false,
  callsExternalSystems: false,
  performsDatabaseAccess: false,
  performsWriteback: false
});

export const azureDeploymentIdentityBoundaryPolicy = Object.freeze({
  specGapId: 'SPEC_GAP-0072',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_azure_identity_boundary_policy',
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/spec-gaps/SPEC_GAP-0072-azure-deployment-identity-boundary-policy.md'
  ]),
  governingModules: Object.freeze(['M00', 'M01', 'M25', 'M26', 'M35']),
  cloudDirection: 'Azure-first',
  identityDirection: 'Entra/OIDC-ready',
  allowedPhiSafeEvidenceLabels: Object.freeze([
    'environment label',
    'identity boundary label',
    'secret management policy label',
    'deployment policy label',
    'module ID',
    'source artifact reference'
  ]),
  forbiddenSensitiveValues: Object.freeze([
    'tenant IDs',
    'client IDs',
    'client secrets',
    'subscription IDs',
    'access tokens',
    'connection strings',
    'private keys',
    'raw PHI',
    'external IDs'
  ]),
  metadataOnly: true,
  provisionsAzureResources: false,
  createsEntraApplications: false,
  storesSecrets: false,
  callsAzureApis: false,
  productBehaviorImplemented: false
});

export const azureScaffoldSkeletonValidation = Object.freeze({
  specGapId: 'SPEC_GAP-0073',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'validation_only_scaffold_skeleton',
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/spec-gaps/SPEC_GAP-0072-azure-deployment-identity-boundary-policy.md',
    'docs/spec-gaps/SPEC_GAP-0073-azure-scaffold-skeleton-validation.md'
  ]),
  validationPlaceholders: Object.freeze([
    'environment label present',
    'identity boundary label present',
    'secret management policy label present',
    'no provision command present',
    'no credential value present'
  ]),
  metadataOnly: true,
  createsInfrastructureFilesForProvisioning: false,
  provisionsAzureResources: false,
  createsDeploymentPipelines: false,
  storesSecrets: false,
  callsAzureApis: false,
  productBehaviorImplemented: false
});

export function validateAzureScaffoldSkeleton() {
  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      contracts.safety.productBehaviorImplemented === false &&
      azureDeploymentIdentityBoundaryPolicy.status === 'resolved' &&
      azureScaffoldSkeletonValidation.status === 'resolved' &&
      azureScaffoldSafety.provisionsAzureResources === false &&
      azureScaffoldSafety.storesSecrets === false,
    generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
    boundarySpecGapId: azureDeploymentIdentityBoundaryPolicy.specGapId,
    skeletonSpecGapId: azureScaffoldSkeletonValidation.specGapId,
    provisionsAzureResources: false,
    storesSecrets: false,
    productBehaviorImplemented: false
  });
}

export default Object.freeze({
  azureDeploymentIdentityBoundaryPolicy,
  azureScaffoldSafety,
  azureScaffoldSkeletonValidation,
  validateAzureScaffoldSkeleton
});
