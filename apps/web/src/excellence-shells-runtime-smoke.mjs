import { M29ShellView } from '../app/m29-shell-view.js';
import {
  getExcellenceRouteShellBySlug,
  excellenceRuntimeRoutes,
  validateExcellenceShellCatalog
} from './excellence-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M29',
  label: 'Excellence',
  expectedSlugs: Object.freeze([
    "excellence-loop-board",
    "defect-log",
    "training-assignment-tracker",
    "root-cause-analysis-canvas",
    "improvement-experiment-tracker"
  ]),
  expectedDisabledText: Object.freeze([
    "create defects",
    "assign training"
  ]),
  getRouteShellBySlug: getExcellenceRouteShellBySlug,
  runtimeRoutes: excellenceRuntimeRoutes,
  validateShellCatalog: validateExcellenceShellCatalog,
  ViewComponent: M29ShellView
});
