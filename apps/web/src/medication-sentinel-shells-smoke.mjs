import {
  getMedicationSentinelRouteShell,
  getMedicationSentinelRouteShellBySlug,
  getMedicationSentinelScreenShell,
  getMedicationSentinelShellsForState,
  medicationSentinelRuntimeRoutes,
  medicationSentinelScreenShells,
  medicationSentinelShellCatalog,
  medicationSentinelShellSafety,
  medicationSentinelStateKeys,
  medicationSentinelStaticBoundary,
  renderMedicationSentinelShell,
  validateMedicationSentinelShellCatalog
} from './medication-sentinel-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M10',
  label: 'Medication Sentinel',
  expectedRoutes: Object.freeze([
    '/app/m10/medication-review-workbench',
    '/app/m10/fill-history-timeline',
    '/app/m10/formulary-barrier-queue',
    '/app/m10/pdmp-workflow-tracker',
    '/app/m10/refill-synchronization-panel'
  ]),
  expectedOperations: Object.freeze(['getApiV61M10Health', 'postApiV61M10ActionsValidate', 'postApiV61M10ActionsApprove']),
  expectedEventNames: Object.freeze([
    'med.profile.updated',
    'med.discrepancy.created',
    'adherence.risk.detected',
    'formulary.barrier.detected',
    'med.risk.escalated'
  ]),
  expectedDbObjects: Object.freeze(['aura.m10_medication_profile', 'aura.m10_fill_history', 'aura.m10_pharmacy_task']),
  expectedTestRefs: Object.freeze(['M10_ui_core_behavior', 'M10_event_contract_core_behavior']),
  expectedBacklogIds: Object.freeze(['M10-E1', 'M10-E5']),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    'performsMedicationReconciliation',
    'createsMedicationDiscrepancies',
    'detectsAdherenceRisk',
    'checksFormularyBarriers',
    'tracksPdmpWorkflow',
    'synchronizesRefills',
    'callsPharmacies'
  ]),
  getRouteShell: getMedicationSentinelRouteShell,
  getRouteShellBySlug: getMedicationSentinelRouteShellBySlug,
  getScreenShell: getMedicationSentinelScreenShell,
  getShellsForState: getMedicationSentinelShellsForState,
  renderShell: renderMedicationSentinelShell,
  runtimeRoutes: medicationSentinelRuntimeRoutes,
  safety: medicationSentinelShellSafety,
  screenShells: medicationSentinelScreenShells,
  shellCatalog: medicationSentinelShellCatalog,
  stateKeys: medicationSentinelStateKeys,
  staticBoundary: medicationSentinelStaticBoundary,
  validateShellCatalog: validateMedicationSentinelShellCatalog
});

