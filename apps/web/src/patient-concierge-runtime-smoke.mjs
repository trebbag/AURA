import { M18ShellView } from '../app/m18-shell-view.js';
import {
  getPatientConciergeRouteShellBySlug,
  patientConciergeRuntimeRoutes,
  validatePatientConciergeShellCatalog
} from './patient-concierge-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M18',
  label: 'Patient Concierge',
  expectedSlugs: Object.freeze([
    'patient-concierge-inbox',
    'sms-web-campaign-builder',
    'digital-forms-portal',
    'wayfinding-wait-time-board',
    'patient-financial-message-console'
  ]),
  expectedDisabledText: Object.freeze(['message.sent', 'patient.reply.received', 'Do not send patient messages']),
  getRouteShellBySlug: getPatientConciergeRouteShellBySlug,
  runtimeRoutes: patientConciergeRuntimeRoutes,
  validateShellCatalog: validatePatientConciergeShellCatalog,
  ViewComponent: M18ShellView
});

