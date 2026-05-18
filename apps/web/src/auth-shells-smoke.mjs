import {
  authRuntimeRoutes,
  authScreenShells,
  authShellCatalog,
  authShellSafety,
  authStateKeys,
  authStaticBoundary,
  getAuthRouteShell,
  getAuthRouteShellBySlug,
  getAuthScreenShell,
  getAuthShellsForState,
  renderAuthShell,
  validateAuthShellCatalog
} from './auth-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M12',
  label: 'Auth',
  expectedRoutes: Object.freeze([
    '/app/m12/payer-rules-library',
    '/app/m12/authorization-workbench',
    '/app/m12/referral-tracker',
    '/app/m12/medical-necessity-checker',
    '/app/m12/denial-prevention-queue'
  ]),
  expectedOperations: Object.freeze(['getApiV61M12Health', 'postApiV61M12ActionsValidate', 'postApiV61M12ActionsApprove']),
  expectedEventNames: Object.freeze([
    'auth.required.detected',
    'auth.submitted',
    'auth.decision.received',
    'medicalnecessity.risk.flagged',
    'denial.rule.updated'
  ]),
  expectedDbObjects: Object.freeze(['aura.m12_payer_rule', 'aura.m12_authorization_request', 'aura.m12_medical_necessity_check']),
  expectedTestRefs: Object.freeze(['M12_ui_core_behavior', 'M12_event_contract_core_behavior']),
  expectedBacklogIds: Object.freeze(['M12-E1', 'M12-E5']),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    'evaluatesPayerRules',
    'submitsAuthorizations',
    'ingestsPayerDecisions',
    'routesReferrals',
    'checksMedicalNecessity',
    'updatesDenialRules',
    'callsPayerSystems'
  ]),
  getRouteShell: getAuthRouteShell,
  getRouteShellBySlug: getAuthRouteShellBySlug,
  getScreenShell: getAuthScreenShell,
  getShellsForState: getAuthShellsForState,
  renderShell: renderAuthShell,
  runtimeRoutes: authRuntimeRoutes,
  safety: authShellSafety,
  screenShells: authScreenShells,
  shellCatalog: authShellCatalog,
  stateKeys: authStateKeys,
  staticBoundary: authStaticBoundary,
  validateShellCatalog: validateAuthShellCatalog
});

