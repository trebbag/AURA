import { createStaticModuleShellContract } from './static-module-shells.mjs';

const securityOpsContract = createStaticModuleShellContract({
  moduleId: 'M35',
  moduleLabel: 'Security Operations',
  sourceStatus: 'source-specified-static-security-ops-shell',
  screenIds: Object.freeze([
    "M35-S01",
    "M35-S02",
    "M35-S03",
    "M35-S04",
    "M35-S05"
  ]),
  tableNamePattern: /^aura\.m35_/u,
  expectedRbacGrantCount: 0,
  expectedTestCount: 0,
  disabledBehaviorSummary:
    "Incident creation, downtime activation, backup or restore execution, vulnerability workflow, secret rotation, SIEM integration, API calls, event emission, audit persistence, workflow routing, deployment behavior, and product behavior are disabled.",
  disabledSafetyFlags: Object.freeze([
    "createsIncidents",
    "activatesDowntime",
    "runsBackups",
    "runsRestores",
    "routesVulnerabilities",
    "rotatesSecrets",
    "callsSiem"
  ]),
  sourceArtifacts: Object.freeze([
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M35",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M35",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M35",
    "docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M35",
    "docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M35",
    "docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M35",
    "docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M35",
    "docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M35",
    "docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M35",
    "docs/generated/spec-index.md",
    "docs/generated/build-ledger.md#Spree-108-147"
  ]),
  guardrails: Object.freeze([
    "Do not create incidents, activate downtime, run backups, run restores, route vulnerabilities, rotate secrets, or call SIEM integrations from this shell.",
    "Do not update security incidents, downtime events, backup jobs, restore tests, vulnerabilities, continuity runbooks, audit records, events, workflow state, or writeback targets from this shell.",
    "Do not call M35 OpenAPI endpoints, SIEM systems, Key Vault, Azure services, identity systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.",
    "Do not implement RBAC enforcement, ABAC decisions, security operations execution, downtime activation, backup/restore, audit behavior, workflow routing, deployment behavior, or product behavior in this static shell.",
    "Future Security Operations runtime work must define source-backed security policy, incident workflows, downtime controls, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation."
  ]),
  dataRequirements: Object.freeze([
    "Security Operations shell metadata is limited to source-backed M35 screens, routes, OpenAPI operation IDs, canonical event names, database object names, and backlog IDs; generated RBAC and test references are currently zero for this module.",
    "Future incident, downtime, backup, restore, vulnerability, continuity, secret-rotation, and security-monitoring data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.",
    "This shell does not call APIs, create incidents, activate downtime, run backup/restore, rotate secrets, persist audit records, emit events, route workflows, or write back."
  ])
});

export const securityOpsShellSafety = securityOpsContract.safety;
export const securityOpsStaticBoundary = securityOpsContract.staticBoundary;
export const securityOpsStateKeys = securityOpsContract.stateKeys;
export const securityOpsScreenShells = securityOpsContract.screenShells;
export const securityOpsShellsByScreenId = securityOpsContract.shellsByScreenId;
export const securityOpsShellsByRoute = securityOpsContract.shellsByRoute;
export const securityOpsRuntimeRoutes = securityOpsContract.runtimeRoutes;
export const securityOpsRuntimeRoutesBySlug = securityOpsContract.runtimeRoutesBySlug;
export const securityOpsShellCatalog = securityOpsContract.shellCatalog;
export const getSecurityOpsScreenShell = securityOpsContract.getScreenShell;
export const getSecurityOpsRouteShell = securityOpsContract.getRouteShell;
export const getSecurityOpsRouteShellBySlug = securityOpsContract.getRouteShellBySlug;
export const getSecurityOpsShellsForState = securityOpsContract.getShellsForState;
export const renderSecurityOpsShell = securityOpsContract.renderShell;
export const validateSecurityOpsShellCatalog = securityOpsContract.validateShellCatalog;
