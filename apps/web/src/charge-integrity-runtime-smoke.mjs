import { M21ShellView } from '../app/m21-shell-view.js';
import {
  chargeIntegrityRuntimeRoutes,
  getChargeIntegrityRouteShellBySlug,
  validateChargeIntegrityShellCatalog
} from './charge-integrity-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M21',
  label: 'Charge Integrity',
  expectedSlugs: Object.freeze([
    'claimguard-prebill-board',
    'charge-candidate-queue',
    'documentation-gap-panel',
    'risk-adjustment-evidence-viewer',
    'denial-learning-console'
  ]),
  expectedDisabledText: Object.freeze([
    'Charge Integrity review loop',
    'Connected to 45-route synthetic continuity / 50-route revenue review',
    'no claim scoring',
    'no charge creation',
    'no medical-necessity finalization'
  ]),
  getRouteShellBySlug: getChargeIntegrityRouteShellBySlug,
  runtimeRoutes: chargeIntegrityRuntimeRoutes,
  validateShellCatalog: validateChargeIntegrityShellCatalog,
  ViewComponent: M21ShellView
});
