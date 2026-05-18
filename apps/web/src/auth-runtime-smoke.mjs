import { M12ShellView } from '../app/m12-shell-view.js';
import {
  authRuntimeRoutes,
  getAuthRouteShellBySlug,
  validateAuthShellCatalog
} from './auth-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M12',
  label: 'Auth',
  expectedSlugs: Object.freeze([
    'payer-rules-library',
    'authorization-workbench',
    'referral-tracker',
    'medical-necessity-checker',
    'denial-prevention-queue'
  ]),
  expectedDisabledText: Object.freeze(['auth.required.detected', 'medicalnecessity.risk.flagged', 'Do not evaluate payer rules']),
  getRouteShellBySlug: getAuthRouteShellBySlug,
  runtimeRoutes: authRuntimeRoutes,
  validateShellCatalog: validateAuthShellCatalog,
  ViewComponent: M12ShellView
});

