import {
  accessRuntimeRoutes,
  accessScreenShells,
  accessShellCatalog,
  accessShellSafety,
  accessStateKeys,
  accessStaticBoundary,
  getAccessRouteShell,
  getAccessRouteShellBySlug,
  getAccessScreenShell,
  getAccessShellsForState,
  renderAccessShell,
  validateAccessShellCatalog
} from './access-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M06',
  label: 'Access',
  expectedRoutes: Object.freeze([
    '/app/m06/smart-schedule-board',
    '/app/m06/capacity-simulator',
    '/app/m06/visit-type-classifier',
    '/app/m06/slot-template-studio',
    '/app/m06/provider-ma-continuity-map'
  ]),
  expectedOperations: Object.freeze(['getApiV61M06Health', 'postApiV61M06ActionsValidate', 'postApiV61M06ActionsApprove']),
  expectedEventNames: Object.freeze([
    'appointment.requested',
    'visit.type.classified',
    'slot.reserved',
    'schedule.risk.scored',
    'appointment.booked'
  ]),
  expectedDbObjects: Object.freeze(['aura.m06_schedule_template', 'aura.m06_appointment_request', 'aura.m06_slot']),
  expectedTestRefs: Object.freeze(['M06_ui_core_behavior', 'M06_event_contract_core_behavior']),
  expectedBacklogIds: Object.freeze(['M06-E1', 'M06-E5']),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    'classifiesVisitTypes',
    'runsCapacitySimulation',
    'scoresScheduleRisk',
    'reservesSlots',
    'booksAppointments',
    'publishesSlotTemplates'
  ]),
  getRouteShell: getAccessRouteShell,
  getRouteShellBySlug: getAccessRouteShellBySlug,
  getScreenShell: getAccessScreenShell,
  getShellsForState: getAccessShellsForState,
  renderShell: renderAccessShell,
  runtimeRoutes: accessRuntimeRoutes,
  safety: accessShellSafety,
  screenShells: accessScreenShells,
  shellCatalog: accessShellCatalog,
  stateKeys: accessStateKeys,
  staticBoundary: accessStaticBoundary,
  validateShellCatalog: validateAccessShellCatalog
});

