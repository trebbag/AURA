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
  transportPolicy: typeof apiClientTransportPolicy;
  transportPrerequisites: Readonly<Record<string, unknown>>;
  safety: typeof apiClientSafety;
}

export declare const apiClientSafety: Readonly<Record<string, boolean>>;
export declare const apiClientTransportPolicy: Readonly<Record<string, unknown>>;
export declare const apiClientTransportPrerequisiteSafety: Readonly<Record<string, boolean>>;
export declare const apiClientTransportPrerequisiteDecisionPack: Readonly<Record<string, unknown>>;
export declare const apiClientTransportPrerequisiteMatrix: readonly Readonly<Record<string, unknown>>[];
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
export declare function buildApiClientRequestDescriptor(input?: Readonly<Record<string, unknown>>): Readonly<Record<string, unknown>>;
export declare function buildApiClientGenerationReport(): ApiClientGenerationReport;
export declare function buildApiClientTransportPrerequisiteReport(): Readonly<Record<string, unknown>>;
export declare function parseApiClientEnvelopePreview(envelope?: Readonly<Record<string, unknown>>): Readonly<Record<string, unknown>>;
export declare function readGeneratedOpenApiDeclaration(): Promise<string>;
export declare function validateApiClientTransportPrerequisites(
  input?: Readonly<Record<string, unknown>>
): Readonly<Record<string, unknown>>;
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
    transportPolicySpecGapId: unknown;
    transportPrerequisiteSpecGapRange: unknown;
  }>
>;
declare const defaultExport: Readonly<{
  apiClientGenerationContract: typeof apiClientGenerationContract;
  apiClientSafety: typeof apiClientSafety;
  apiClientTransportPolicy: typeof apiClientTransportPolicy;
  apiClientTransportPrerequisiteDecisionPack: typeof apiClientTransportPrerequisiteDecisionPack;
  apiClientTransportPrerequisiteMatrix: typeof apiClientTransportPrerequisiteMatrix;
  apiClientTransportPrerequisiteSafety: typeof apiClientTransportPrerequisiteSafety;
  buildApiClientRequestDescriptor: typeof buildApiClientRequestDescriptor;
  buildApiClientGenerationReport: typeof buildApiClientGenerationReport;
  buildApiClientTransportPrerequisiteReport: typeof buildApiClientTransportPrerequisiteReport;
  parseApiClientEnvelopePreview: typeof parseApiClientEnvelopePreview;
  readGeneratedOpenApiDeclaration: typeof readGeneratedOpenApiDeclaration;
  validateApiClientTransportPrerequisites: typeof validateApiClientTransportPrerequisites;
  validateApiClientGeneration: typeof validateApiClientGeneration;
}>;
export default defaultExport;
