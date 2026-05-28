import {
  getDataRouteShell,
  getDataRouteShellBySlug,
  getDataScreenShell,
  getDataShellsForState,
  dataRuntimeRoutes,
  dataScreenShells,
  dataShellCatalog,
  dataShellSafety,
  dataStateKeys,
  dataStaticBoundary,
  renderDataShell,
  validateDataShellCatalog
} from './data-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M26',
  label: 'Data',
  expectedRoutes: Object.freeze([
    "/app/m26/data-cloud-console",
    "/app/m26/knowledge-graph-explorer",
    "/app/m26/search-vector-admin",
    "/app/m26/retention-policy-board",
    "/app/m26/data-quality-monitor"
  ]),
  expectedOperations: Object.freeze([
    "getApiV61M26Health",
    "getApiV61M26Dashboard",
    "postApiV61M26Search"
  ]),
  expectedEventNames: Object.freeze([
    "data.lineage.recorded",
    "index.updated",
    "retention.policy.applied",
    "graph.edge.created",
    "warehouse.load.completed"
  ]),
  expectedDbObjects: Object.freeze([
    "aura.m26_canonical_entity",
    "aura.m26_graph_node",
    "aura.m26_graph_edge"
  ]),
  expectedTestRefs: Object.freeze([
    "M26_unit_core_behavior",
    "M26_api_contract_core_behavior"
  ]),
  expectedBacklogIds: Object.freeze([
    "M26-E1",
    "M26-E2"
  ]),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    "accessesDatabases",
    "runsDataQualityJobs",
    "mutatesKnowledgeGraph",
    "updatesSearchIndexes",
    "executesRetentionPolicies",
    "loadsWarehouses"
  ]),
  getRouteShell: getDataRouteShell,
  getRouteShellBySlug: getDataRouteShellBySlug,
  getScreenShell: getDataScreenShell,
  getShellsForState: getDataShellsForState,
  renderShell: renderDataShell,
  runtimeRoutes: dataRuntimeRoutes,
  safety: dataShellSafety,
  screenShells: dataScreenShells,
  shellCatalog: dataShellCatalog,
  stateKeys: dataStateKeys,
  staticBoundary: dataStaticBoundary,
  validateShellCatalog: validateDataShellCatalog
});
