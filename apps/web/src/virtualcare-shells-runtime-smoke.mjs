import { M27ShellView } from '../app/m27-shell-view.js';
import {
  getVirtualCareRouteShellBySlug,
  virtualCareRuntimeRoutes,
  validateVirtualCareShellCatalog
} from './virtualcare-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M27',
  label: 'VirtualCare',
  expectedSlugs: Object.freeze([
    "hybrid-care-board",
    "telehealth-queue",
    "rpm-rtm-signal-monitor",
    "remote-escalation-panel",
    "device-onboarding-workflow"
  ]),
  expectedDisabledText: Object.freeze([
    "launch telehealth",
    "send patient messages"
  ]),
  getRouteShellBySlug: getVirtualCareRouteShellBySlug,
  runtimeRoutes: virtualCareRuntimeRoutes,
  validateShellCatalog: validateVirtualCareShellCatalog,
  ViewComponent: M27ShellView
});
