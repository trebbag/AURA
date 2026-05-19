import {
  getVirtualCareRouteShell,
  getVirtualCareRouteShellBySlug,
  getVirtualCareScreenShell,
  getVirtualCareShellsForState,
  virtualCareRuntimeRoutes,
  virtualCareScreenShells,
  virtualCareShellCatalog,
  virtualCareShellSafety,
  virtualCareStateKeys,
  virtualCareStaticBoundary,
  renderVirtualCareShell,
  validateVirtualCareShellCatalog
} from './virtualcare-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M27',
  label: 'VirtualCare',
  expectedRoutes: Object.freeze([
    "/app/m27/hybrid-care-board",
    "/app/m27/telehealth-queue",
    "/app/m27/rpm-rtm-signal-monitor",
    "/app/m27/remote-escalation-panel",
    "/app/m27/device-onboarding-workflow"
  ]),
  expectedOperations: Object.freeze([
    "getApiV61M27Health",
    "getApiV61M27Dashboard",
    "postApiV61M27Search"
  ]),
  expectedEventNames: Object.freeze([
    "telehealth.precheck.completed",
    "device.reading.received",
    "remote.alert.created",
    "device.enrolled",
    "visit.modality.changed"
  ]),
  expectedDbObjects: Object.freeze([
    "aura.m27_telehealth_session",
    "aura.m27_virtual_rooming_checklist",
    "aura.m27_remote_device"
  ]),
  expectedTestRefs: Object.freeze([
    "M27_unit_core_behavior",
    "M27_api_contract_core_behavior"
  ]),
  expectedBacklogIds: Object.freeze([
    "M27-E1",
    "M27-E2"
  ]),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    "launchesTelehealth",
    "completesVirtualRooming",
    "ingestsRemoteReadings",
    "assignsRemoteDevices",
    "sendsPatientMessages",
    "routesRemoteEscalations"
  ]),
  getRouteShell: getVirtualCareRouteShell,
  getRouteShellBySlug: getVirtualCareRouteShellBySlug,
  getScreenShell: getVirtualCareScreenShell,
  getShellsForState: getVirtualCareShellsForState,
  renderShell: renderVirtualCareShell,
  runtimeRoutes: virtualCareRuntimeRoutes,
  safety: virtualCareShellSafety,
  screenShells: virtualCareScreenShells,
  shellCatalog: virtualCareShellCatalog,
  stateKeys: virtualCareStateKeys,
  staticBoundary: virtualCareStaticBoundary,
  validateShellCatalog: validateVirtualCareShellCatalog
});
