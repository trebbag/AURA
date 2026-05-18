import {
  getPatientConciergeRouteShell,
  getPatientConciergeRouteShellBySlug,
  getPatientConciergeScreenShell,
  getPatientConciergeShellsForState,
  patientConciergeRuntimeRoutes,
  patientConciergeScreenShells,
  patientConciergeShellCatalog,
  patientConciergeShellSafety,
  patientConciergeStateKeys,
  patientConciergeStaticBoundary,
  renderPatientConciergeShell,
  validatePatientConciergeShellCatalog
} from './patient-concierge-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M18',
  label: 'Patient Concierge',
  expectedRoutes: Object.freeze([
    '/app/m18/patient-concierge-inbox',
    '/app/m18/sms-web-campaign-builder',
    '/app/m18/digital-forms-portal',
    '/app/m18/wayfinding-wait-time-board',
    '/app/m18/patient-financial-message-console'
  ]),
  expectedOperations: Object.freeze(['getApiV61M18Health', 'postApiV61M18ActionsValidate', 'postApiV61M18ActionsApprove']),
  expectedEventNames: Object.freeze([
    'message.sent',
    'form.completed',
    'patient.reply.received',
    'wait.update.sent',
    'digital.barrier.logged'
  ]),
  expectedDbObjects: Object.freeze(['aura.m18_message_thread', 'aura.m18_form_session', 'aura.m18_wait_update']),
  expectedTestRefs: Object.freeze(['M18_ui_core_behavior', 'M18_event_contract_core_behavior']),
  expectedBacklogIds: Object.freeze(['M18-E1', 'M18-E5']),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    'sendsPatientMessages',
    'processesPatientReplies',
    'launchesSmsWebCampaigns',
    'completesDigitalForms',
    'sendsWaitUpdates',
    'sendsFinancialMessages'
  ]),
  getRouteShell: getPatientConciergeRouteShell,
  getRouteShellBySlug: getPatientConciergeRouteShellBySlug,
  getScreenShell: getPatientConciergeScreenShell,
  getShellsForState: getPatientConciergeShellsForState,
  renderShell: renderPatientConciergeShell,
  runtimeRoutes: patientConciergeRuntimeRoutes,
  safety: patientConciergeShellSafety,
  screenShells: patientConciergeScreenShells,
  shellCatalog: patientConciergeShellCatalog,
  stateKeys: patientConciergeStateKeys,
  staticBoundary: patientConciergeStaticBoundary,
  validateShellCatalog: validatePatientConciergeShellCatalog
});

