import { M06ShellView } from '../app/m06-shell-view.js';
import {
  accessRuntimeRoutes,
  getAccessRouteShellBySlug,
  validateAccessShellCatalog
} from './access-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M06',
  label: 'Access',
  expectedSlugs: Object.freeze([
    'smart-schedule-board',
    'capacity-simulator',
    'visit-type-classifier',
    'slot-template-studio',
    'provider-ma-continuity-map'
  ]),
  expectedDisabledText: Object.freeze(['appointment.requested', 'slot.reserved', 'Do not classify visit types']),
  getRouteShellBySlug: getAccessRouteShellBySlug,
  runtimeRoutes: accessRuntimeRoutes,
  validateShellCatalog: validateAccessShellCatalog,
  ViewComponent: M06ShellView
});

