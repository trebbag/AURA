export type {
  components as AuraOpenApiComponents,
  operations as AuraOpenApiOperations,
  paths as AuraOpenApiPaths,
  webhooks as AuraOpenApiWebhooks
} from './generated/aura-openapi.d.ts';

export interface ApiClientGenerationReport {
  sourceHealth: {
    generatedSpecGaps: number;
    productBehaviorImplemented: boolean;
  };
  generation: typeof apiClientGenerationContract;
  safety: typeof apiClientSafety;
}

export declare const apiClientSafety: Readonly<Record<string, boolean>>;
export declare const apiClientGenerationContract: Readonly<{
  sourceGapId: 'SPEC_GAP-0039';
  sourceGapStatus: 'resolved';
  selectedOption: 'option-1';
  generator: 'openapi-typescript';
  generatorPackageVersion: '7.13.0';
  sourceSpecPath: 'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml';
  generatedTypesPath: 'packages/api-client/src/generated/aura-openapi.d.ts';
  responseEnvelopeFields: readonly ['requestId', 'tenantId', 'data', 'warnings', 'errors', 'auditRef', 'permissions'];
  operationCount: number;
  pathCount: number;
  generatedTypeDeclarationsOnly: true;
  executableClientImplemented: false;
  runtimeSerializationImplemented: false;
  productBehaviorImplemented: false;
}>;
export declare function buildApiClientGenerationReport(): ApiClientGenerationReport;
export declare function readGeneratedOpenApiDeclaration(): Promise<string>;
export declare function validateApiClientGeneration(): Promise<
  Readonly<{
    ok: boolean;
    generatedTypesExist: boolean;
    generatedSpecGaps: number;
    operationCount: number;
    pathCount: number;
    sourceGapStatus: 'resolved';
    selectedOption: 'option-1';
    generator: 'openapi-typescript';
    generatedTypeDeclarationsOnly: true;
    executableClientImplemented: false;
    performsHttpRequests: false;
  }>
>;
declare const defaultExport: Readonly<{
  apiClientGenerationContract: typeof apiClientGenerationContract;
  apiClientSafety: typeof apiClientSafety;
  buildApiClientGenerationReport: typeof buildApiClientGenerationReport;
  readGeneratedOpenApiDeclaration: typeof readGeneratedOpenApiDeclaration;
  validateApiClientGeneration: typeof validateApiClientGeneration;
}>;
export default defaultExport;
