import { createStaticModuleShellContract } from './static-module-shells.mjs';

const rulesStudioContract = createStaticModuleShellContract({
  moduleId: 'M28',
  moduleLabel: 'Rules Studio',
  sourceStatus: 'source-specified-static-rules-studio-shell',
  screenIds: Object.freeze([
    "M28-S01",
    "M28-S02",
    "M28-S03",
    "M28-S04",
    "M28-S05"
  ]),
  tableNamePattern: /^aura\.m28_/u,
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  disabledBehaviorSummary:
    "Rule authoring execution, rule simulation, rule approval, rule activation, rollback, policy enforcement, API calls, event emission, audit persistence, workflow routing, writeback, and product behavior are disabled.",
  disabledSafetyFlags: Object.freeze([
    "executesRuleAuthoring",
    "runsRuleSimulation",
    "approvesRules",
    "activatesRules",
    "rollsBackRules",
    "enforcesPolicies"
  ]),
  sourceArtifacts: Object.freeze([
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M28",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M28",
    "docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M28",
    "docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M28",
    "docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M28",
    "docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M28",
    "docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M28",
    "docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv#M28",
    "docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json#M28",
    "docs/generated/spec-index.md",
    "docs/generated/build-ledger.md#Spree-108-147"
  ]),
  guardrails: Object.freeze([
    "Do not execute rule authoring, run rule simulation, approve rules, activate rules, roll back rules, or enforce policies from this shell.",
    "Do not update rule sets, rules, conditions, actions, rule test cases, policy sources, audit records, events, workflow state, or writeback targets from this shell.",
    "Do not call M28 OpenAPI endpoints, policy engines, payer systems, EHR/PM systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.",
    "Do not implement RBAC enforcement, ABAC decisions, rules evaluation, rules activation, audit behavior, workflow routing, or product behavior in this static shell.",
    "Future Rules Studio runtime work must define source-backed rule grammar, approval workflow, RBAC/ABAC, audit payloads, idempotency, rollback handling, failure handling, and healthcare safety tests before implementation."
  ]),
  dataRequirements: Object.freeze([
    "Rules Studio shell metadata is limited to source-backed M28 screens, routes, OpenAPI operation IDs, canonical event names, database object names, RBAC rows, test references, and backlog IDs.",
    "Future rule, ruleset, condition, action, test-case, policy-source, approval, and rollback data must be synthetic or source-backed and must avoid PHI-like values until privacy rules are implemented.",
    "This shell does not call APIs, evaluate rules, simulate policies, activate rules, persist audit records, emit events, route workflows, or write back."
  ])
});

export const rulesStudioShellSafety = rulesStudioContract.safety;
export const rulesStudioStaticBoundary = rulesStudioContract.staticBoundary;
export const rulesStudioStateKeys = rulesStudioContract.stateKeys;
export const rulesStudioScreenShells = rulesStudioContract.screenShells;
export const rulesStudioShellsByScreenId = rulesStudioContract.shellsByScreenId;
export const rulesStudioShellsByRoute = rulesStudioContract.shellsByRoute;
export const rulesStudioRuntimeRoutes = rulesStudioContract.runtimeRoutes;
export const rulesStudioRuntimeRoutesBySlug = rulesStudioContract.runtimeRoutesBySlug;
export const rulesStudioShellCatalog = rulesStudioContract.shellCatalog;
export const getRulesStudioScreenShell = rulesStudioContract.getScreenShell;
export const getRulesStudioRouteShell = rulesStudioContract.getRouteShell;
export const getRulesStudioRouteShellBySlug = rulesStudioContract.getRouteShellBySlug;
export const getRulesStudioShellsForState = rulesStudioContract.getShellsForState;
export const renderRulesStudioShell = rulesStudioContract.renderShell;
export const validateRulesStudioShellCatalog = rulesStudioContract.validateShellCatalog;
