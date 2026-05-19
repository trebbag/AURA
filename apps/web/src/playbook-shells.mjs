import { createStaticModuleShellContract } from './static-module-shells.mjs';

const playbookContract = createStaticModuleShellContract({
  moduleId: 'M30',
  moduleLabel: 'Primary Care Service Playbook',
  sourceStatus: 'source-specified-static-playbook-shell',
  screenIds: Object.freeze([
    "M30-S01",
    "M30-S02",
    "M30-S03",
    "M30-S04",
    "M30-S05"
  ]),
  tableNamePattern: /^aura\.m30_/u,
  expectedRbacGrantCount: 0,
  expectedTestCount: 0,
  disabledBehaviorSummary:
    "Playbook execution, service readiness, service-state transitions, checklist completion, billing readiness, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.",
  disabledSafetyFlags: Object.freeze([
    "executesPlaybooks",
    "marksServiceReady",
    "advancesServiceState",
    "completesChecklists",
    "calculatesBillingReadiness",
    "createsServiceOpportunities"
  ]),
  sourceArtifacts: Object.freeze([
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M30",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M30",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M30",
    "docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M30",
    "docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M30",
    "docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M30",
    "docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M30",
    "docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M30",
    "docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M30",
    "docs/generated/spec-index.md",
    "docs/generated/build-ledger.md#Spree-108-147"
  ]),
  guardrails: Object.freeze([
    "Do not execute playbooks, mark services ready, advance service state, complete checklists, calculate billing readiness, or create service opportunities from this shell.",
    "Do not update service playbooks, checklists, service states, opportunity records, guardrails, audit records, events, workflow state, or writeback targets from this shell.",
    "Do not call M30 OpenAPI endpoints, payer systems, EHR/PM systems, rules engines, databases, event buses, workflow engines, model gateways, or external integrations from this shell.",
    "Do not implement RBAC enforcement, ABAC decisions, playbook execution, billing readiness, clinical readiness, audit behavior, workflow routing, or product behavior in this static shell.",
    "Future Playbook runtime work must define source-backed service rules, human review, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation."
  ]),
  dataRequirements: Object.freeze([
    "Playbook shell metadata is limited to source-backed M30 screens, routes, OpenAPI operation IDs, canonical event names, database object names, and backlog IDs; generated RBAC and test references are currently zero for this module.",
    "Future playbook, checklist, service-state, opportunity, payer, clinical, and billing data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.",
    "This shell does not call APIs, execute playbooks, mark service readiness, calculate billing readiness, persist audit records, emit events, route workflows, or write back."
  ])
});

export const playbookShellSafety = playbookContract.safety;
export const playbookStaticBoundary = playbookContract.staticBoundary;
export const playbookStateKeys = playbookContract.stateKeys;
export const playbookScreenShells = playbookContract.screenShells;
export const playbookShellsByScreenId = playbookContract.shellsByScreenId;
export const playbookShellsByRoute = playbookContract.shellsByRoute;
export const playbookRuntimeRoutes = playbookContract.runtimeRoutes;
export const playbookRuntimeRoutesBySlug = playbookContract.runtimeRoutesBySlug;
export const playbookShellCatalog = playbookContract.shellCatalog;
export const getPlaybookScreenShell = playbookContract.getScreenShell;
export const getPlaybookRouteShell = playbookContract.getRouteShell;
export const getPlaybookRouteShellBySlug = playbookContract.getRouteShellBySlug;
export const getPlaybookShellsForState = playbookContract.getShellsForState;
export const renderPlaybookShell = playbookContract.renderShell;
export const validatePlaybookShellCatalog = playbookContract.validateShellCatalog;
