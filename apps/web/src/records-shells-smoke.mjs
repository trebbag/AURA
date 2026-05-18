import {
  getRecordsRouteShell,
  getRecordsRouteShellBySlug,
  getRecordsScreenShell,
  getRecordsShellsForState,
  recordsRuntimeRoutes,
  recordsScreenShells,
  recordsShellCatalog,
  recordsShellSafety,
  recordsStateKeys,
  recordsStaticBoundary,
  renderRecordsShell,
  validateRecordsShellCatalog
} from './records-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M09',
  label: 'Records',
  expectedRoutes: Object.freeze([
    '/app/m09/records-retrieval-workbench',
    '/app/m09/adt-event-feed',
    '/app/m09/outside-document-summarizer',
    '/app/m09/missing-data-queue',
    '/app/m09/source-provenance-viewer'
  ]),
  expectedOperations: Object.freeze(['getApiV61M09Health', 'postApiV61M09ActionsValidate', 'postApiV61M09ActionsApprove']),
  expectedEventNames: Object.freeze([
    'adt.received',
    'external.record.requested',
    'record.received',
    'urgent.result.flagged',
    'source.summary.verified'
  ]),
  expectedDbObjects: Object.freeze(['aura.m09_external_record_request', 'aura.m09_adt_event', 'aura.m09_source_summary']),
  expectedTestRefs: Object.freeze(['M09_ui_core_behavior', 'M09_event_contract_core_behavior']),
  expectedBacklogIds: Object.freeze(['M09-E1', 'M09-E5']),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    'requestsExternalRecords',
    'ingestsAdtEvents',
    'summarizesOutsideDocuments',
    'flagsUrgentResults',
    'verifiesSourceSummaries',
    'callsHieNetworks'
  ]),
  getRouteShell: getRecordsRouteShell,
  getRouteShellBySlug: getRecordsRouteShellBySlug,
  getScreenShell: getRecordsScreenShell,
  getShellsForState: getRecordsShellsForState,
  renderShell: renderRecordsShell,
  runtimeRoutes: recordsRuntimeRoutes,
  safety: recordsShellSafety,
  screenShells: recordsScreenShells,
  shellCatalog: recordsShellCatalog,
  stateKeys: recordsStateKeys,
  staticBoundary: recordsStaticBoundary,
  validateShellCatalog: validateRecordsShellCatalog
});

