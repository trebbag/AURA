import {
  getPanelRouteShell,
  getPanelRouteShellBySlug,
  getPanelScreenShell,
  getPanelShellsForState,
  panelRuntimeRoutes,
  panelScreenShells,
  panelShellCatalog,
  panelShellSafety,
  panelStateKeys,
  panelStaticBoundary,
  renderPanelShell,
  validatePanelShellCatalog
} from './panel-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M05',
  label: 'Panel',
  expectedRoutes: Object.freeze([
    '/app/m05/panel-risk-registry',
    '/app/m05/outreach-campaign-builder',
    '/app/m05/recall-gap-board',
    '/app/m05/no-show-risk-segmenter',
    '/app/m05/value-based-opportunity-explorer'
  ]),
  expectedOperations: Object.freeze(['getApiV61M05Health', 'postApiV61M05ActionsValidate', 'postApiV61M05ActionsApprove']),
  expectedEventNames: Object.freeze([
    'panel.refreshed',
    'outreach.candidate.created',
    'campaign.launched',
    'outreach.completed',
    'patient.scheduled'
  ]),
  expectedDbObjects: Object.freeze(['aura.m05_panel_patient', 'aura.m05_risk_tier', 'aura.m05_outreach_campaign']),
  expectedTestRefs: Object.freeze(['M05_ui_core_behavior', 'M05_event_contract_core_behavior']),
  expectedBacklogIds: Object.freeze(['M05-E1', 'M05-E5']),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    'performsPanelRiskScoring',
    'createsOutreachCandidates',
    'launchesOutreachCampaigns',
    'closesRecallGaps',
    'segmentsNoShowRisk',
    'schedulesPatients'
  ]),
  getRouteShell: getPanelRouteShell,
  getRouteShellBySlug: getPanelRouteShellBySlug,
  getScreenShell: getPanelScreenShell,
  getShellsForState: getPanelShellsForState,
  renderShell: renderPanelShell,
  runtimeRoutes: panelRuntimeRoutes,
  safety: panelShellSafety,
  screenShells: panelScreenShells,
  shellCatalog: panelShellCatalog,
  stateKeys: panelStateKeys,
  staticBoundary: panelStaticBoundary,
  validateShellCatalog: validatePanelShellCatalog
});

