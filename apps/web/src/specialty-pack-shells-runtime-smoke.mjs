import { M31ShellView } from '../app/m31-shell-view.js';
import {
  getSpecialtyPackRouteShellBySlug,
  specialtyPackRuntimeRoutes,
  validateSpecialtyPackShellCatalog
} from './specialty-pack-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M31',
  label: 'Specialty Pack',
  expectedSlugs: Object.freeze([
    "specialty-pack-catalog",
    "specialty-workflow-composer",
    "specialty-ui-pack-previewer",
    "specialty-metric-and-rcm-mapper",
    "specialty-deployment-simulator"
  ]),
  expectedDisabledText: Object.freeze([
    "install specialty packs",
    "create specialty workflows"
  ]),
  getRouteShellBySlug: getSpecialtyPackRouteShellBySlug,
  runtimeRoutes: specialtyPackRuntimeRoutes,
  validateShellCatalog: validateSpecialtyPackShellCatalog,
  ViewComponent: M31ShellView
});
