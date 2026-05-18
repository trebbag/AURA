export declare const azureScaffoldSafety: Readonly<Record<string, boolean>>;
export declare const azureDeploymentIdentityBoundaryPolicy: Readonly<Record<string, unknown>>;
export declare const azureScaffoldSkeletonValidation: Readonly<Record<string, unknown>>;
export declare function validateAzureScaffoldSkeleton(): Readonly<{
  ok: boolean;
  generatedSpecGaps: number;
  boundarySpecGapId: unknown;
  skeletonSpecGapId: unknown;
  provisionsAzureResources: false;
  storesSecrets: false;
  productBehaviorImplemented: false;
}>;
declare const defaultExport: Readonly<{
  azureDeploymentIdentityBoundaryPolicy: typeof azureDeploymentIdentityBoundaryPolicy;
  azureScaffoldSafety: typeof azureScaffoldSafety;
  azureScaffoldSkeletonValidation: typeof azureScaffoldSkeletonValidation;
  validateAzureScaffoldSkeleton: typeof validateAzureScaffoldSkeleton;
}>;
export default defaultExport;
