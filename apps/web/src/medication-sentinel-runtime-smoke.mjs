import { M10ShellView } from '../app/m10-shell-view.js';
import {
  getMedicationSentinelRouteShellBySlug,
  medicationSentinelRuntimeRoutes,
  validateMedicationSentinelShellCatalog
} from './medication-sentinel-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M10',
  label: 'Medication Sentinel',
  expectedSlugs: Object.freeze([
    'medication-review-workbench',
    'fill-history-timeline',
    'formulary-barrier-queue',
    'pdmp-workflow-tracker',
    'refill-synchronization-panel'
  ]),
  expectedDisabledText: Object.freeze(['med.profile.updated', 'formulary.barrier.detected', 'Do not reconcile medications']),
  getRouteShellBySlug: getMedicationSentinelRouteShellBySlug,
  runtimeRoutes: medicationSentinelRuntimeRoutes,
  validateShellCatalog: validateMedicationSentinelShellCatalog,
  ViewComponent: M10ShellView
});

