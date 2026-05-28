import { M22ShellView } from '../app/m22-shell-view.js';
import {
  getIntelligenceRouteShellBySlug,
  intelligenceRuntimeRoutes,
  validateIntelligenceShellCatalog
} from './intelligence-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M22',
  label: 'Intelligence',
  expectedSlugs: Object.freeze([
    "executive-intelligence-dashboard",
    "quality-revenue-outcomes-cockpit",
    "equity-stratification-explorer",
    "forecasting-studio",
    "metric-drilldown-workbench"
  ]),
  expectedDisabledText: Object.freeze([
    "compute analytics",
    "export dashboards"
  ]),
  getRouteShellBySlug: getIntelligenceRouteShellBySlug,
  runtimeRoutes: intelligenceRuntimeRoutes,
  validateShellCatalog: validateIntelligenceShellCatalog,
  ViewComponent: M22ShellView
});
