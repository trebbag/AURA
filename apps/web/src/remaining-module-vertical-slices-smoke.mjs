import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M00ShellView } from '../app/m00-shell-view.js';
import { M01ShellView } from '../app/m01-shell-view.js';
import { M02ShellView } from '../app/m02-shell-view.js';
import { M18ShellView } from '../app/m18-shell-view.js';
import { M20ShellView } from '../app/m20-shell-view.js';
import { M22ShellView } from '../app/m22-shell-view.js';
import { M23ShellView } from '../app/m23-shell-view.js';
import { M24ShellView } from '../app/m24-shell-view.js';
import { M25ShellView } from '../app/m25-shell-view.js';
import { M26ShellView } from '../app/m26-shell-view.js';
import { M27ShellView } from '../app/m27-shell-view.js';
import { M28ShellView } from '../app/m28-shell-view.js';
import { M29ShellView } from '../app/m29-shell-view.js';
import { M30ShellView } from '../app/m30-shell-view.js';
import { M31ShellView } from '../app/m31-shell-view.js';
import { M32ShellView } from '../app/m32-shell-view.js';
import { M33ShellView } from '../app/m33-shell-view.js';
import { M34ShellView } from '../app/m34-shell-view.js';
import { M35ShellView } from '../app/m35-shell-view.js';
import { adminStudioRuntimeRoutes, getAdminStudioRouteShellBySlug } from './admin-studio-shells.mjs';
import { assetOpsRuntimeRoutes, getAssetOpsRouteShellBySlug } from './assetops-shells.mjs';
import { copilotRuntimeRoutes, getCopilotRouteShellBySlug } from './copilot-shells.mjs';
import { dataRuntimeRoutes, getDataRouteShellBySlug } from './data-shells.mjs';
import { developerPlatformRuntimeRoutes, getDeveloperPlatformRouteShellBySlug } from './developer-platform-shells.mjs';
import { excellenceRuntimeRoutes, getExcellenceRouteShellBySlug } from './excellence-shells.mjs';
import { flowRtlsRuntimeRoutes, getFlowRtlsRouteShellBySlug } from './flow-rtls-shells.mjs';
import { getGovernRouteShellBySlug, governRuntimeRoutes } from './govern-shells.mjs';
import { getIntegrateRouteShellBySlug, integrateRuntimeRoutes } from './integrate-shells.mjs';
import { getIntelligenceRouteShellBySlug, intelligenceRuntimeRoutes } from './intelligence-shells.mjs';
import { getPatientConciergeRouteShellBySlug, patientConciergeRuntimeRoutes } from './patient-concierge-shells.mjs';
import { getPlaybookRouteShellBySlug, playbookRuntimeRoutes } from './playbook-shells.mjs';
import {
  buildRemainingModuleM07DepthReport,
  getRemainingModuleM07DepthScenario,
  remainingModuleM07DepthScenarios,
  validateRemainingModuleM07DepthSlices
} from './remaining-module-m07-depth-slices.mjs';
import {
  buildRemainingModuleVerticalSlicesReport,
  getRemainingModuleVerticalSliceScenario,
  remainingModuleVerticalSliceScenarios,
  validateRemainingModuleVerticalSlices
} from './remaining-module-vertical-slices.mjs';
import { getRulesStudioRouteShellBySlug, rulesStudioRuntimeRoutes } from './rules-studio-shells.mjs';
import { getSecurityOpsRouteShellBySlug, securityOpsRuntimeRoutes } from './security-ops-shells.mjs';
import { getSpecialtyPackRouteShellBySlug, specialtyPackRuntimeRoutes } from './specialty-pack-shells.mjs';
import { getSupervisionRouteShellBySlug, supervisionRuntimeRoutes } from './supervision-shells.mjs';
import { getTrustRouteShellBySlug, trustRuntimeRoutes } from './trust-shells.mjs';
import { getValueBasedRouteShellBySlug, valueBasedRuntimeRoutes } from './value-based-shells.mjs';
import { getVirtualCareRouteShellBySlug, virtualCareRuntimeRoutes } from './virtualcare-shells.mjs';

const modules = Object.freeze([
  ['M00', adminStudioRuntimeRoutes, getAdminStudioRouteShellBySlug, M00ShellView, 'AURA Admin Studio'],
  ['M01', trustRuntimeRoutes, getTrustRouteShellBySlug, M01ShellView, 'AURA Trust'],
  ['M02', flowRtlsRuntimeRoutes, getFlowRtlsRouteShellBySlug, M02ShellView, 'AURA Flow RTLS'],
  ['M18', patientConciergeRuntimeRoutes, getPatientConciergeRouteShellBySlug, M18ShellView, 'AURA Patient Concierge'],
  ['M20', assetOpsRuntimeRoutes, getAssetOpsRouteShellBySlug, M20ShellView, 'AURA AssetOps'],
  ['M22', intelligenceRuntimeRoutes, getIntelligenceRouteShellBySlug, M22ShellView, 'AURA Intelligence'],
  ['M23', copilotRuntimeRoutes, getCopilotRouteShellBySlug, M23ShellView, 'AURA Copilot'],
  ['M24', governRuntimeRoutes, getGovernRouteShellBySlug, M24ShellView, 'AURA Govern'],
  ['M25', integrateRuntimeRoutes, getIntegrateRouteShellBySlug, M25ShellView, 'AURA Integrate'],
  ['M26', dataRuntimeRoutes, getDataRouteShellBySlug, M26ShellView, 'AURA Data'],
  ['M27', virtualCareRuntimeRoutes, getVirtualCareRouteShellBySlug, M27ShellView, 'AURA VirtualCare'],
  ['M28', rulesStudioRuntimeRoutes, getRulesStudioRouteShellBySlug, M28ShellView, 'AURA Rules Studio'],
  ['M29', excellenceRuntimeRoutes, getExcellenceRouteShellBySlug, M29ShellView, 'AURA Excellence'],
  ['M30', playbookRuntimeRoutes, getPlaybookRouteShellBySlug, M30ShellView, 'AURA Primary Care Service Playbook'],
  ['M31', specialtyPackRuntimeRoutes, getSpecialtyPackRouteShellBySlug, M31ShellView, 'AURA Specialty Pack'],
  ['M32', supervisionRuntimeRoutes, getSupervisionRouteShellBySlug, M32ShellView, 'AURA Supervision'],
  ['M33', valueBasedRuntimeRoutes, getValueBasedRouteShellBySlug, M33ShellView, 'AURA Value-Based Contract'],
  ['M34', developerPlatformRuntimeRoutes, getDeveloperPlatformRouteShellBySlug, M34ShellView, 'AURA Developer Platform'],
  ['M35', securityOpsRuntimeRoutes, getSecurityOpsRouteShellBySlug, M35ShellView, 'AURA Security Operations']
]);

const validation = validateRemainingModuleVerticalSlices();
assert.equal(validation.ok, true, JSON.stringify(validation, null, 2));

const report = buildRemainingModuleVerticalSlicesReport();
assert.equal(report.specGapId, 'SPEC_GAP-0969');
assert.equal(report.moduleCount, 19);
assert.equal(report.routeCount, 95);
assert.equal(report.workstreamCount, 4);
assert.equal(report.productDepthImplemented, true);
assert.deepEqual(report.forbiddenFlagHits, []);
assert.equal(report.productBehaviorImplemented, false);
assert.equal(report.sideEffectFree, true);

assert.equal(remainingModuleVerticalSliceScenarios.length, 19);

const depthValidation = validateRemainingModuleM07DepthSlices();
assert.equal(depthValidation.ok, true, JSON.stringify(depthValidation, null, 2));

const depthReport = buildRemainingModuleM07DepthReport();
assert.equal(depthReport.specGapRange, 'SPEC_GAP-0970..SPEC_GAP-0989');
assert.equal(depthReport.checkpointSpecGapId, 'SPEC_GAP-0989');
assert.equal(depthReport.moduleCount, 19);
assert.equal(depthReport.routeCount, 95);
assert.equal(depthReport.namedClientCount, 19);
assert.equal(depthReport.productDepthLevel, 'm07_depth_synthetic_vertical_slice');
assert.equal(depthReport.sharedRendererPrimary, false);
assert.equal(depthReport.routeSpecificLayoutsImplemented, true);
assert.equal(depthReport.productBehaviorImplemented, false);
assert.equal(depthReport.sideEffectFree, true);
assert.deepEqual(depthReport.forbiddenFlagHits, []);

assert.equal(remainingModuleM07DepthScenarios.length, 19);

let renderedRouteCount = 0;

for (const [moduleId, routes, getShellBySlug, Component, titleMarker] of modules) {
  const scenario = getRemainingModuleVerticalSliceScenario(moduleId);
  const depthScenario = getRemainingModuleM07DepthScenario(moduleId);
  assert(scenario, `${moduleId} scenario should exist`);
  assert(depthScenario, `${moduleId} M07-depth scenario should exist`);
  assert.equal(routes.length, 5, `${moduleId} should have five source-backed routes`);
  assert.equal(scenario.routeCount, 5);
  assert.equal(depthScenario.routeSpecificSections.length, 5);
  assert.equal(depthScenario.sharedRendererPrimary, false);
  assert.equal(depthScenario.moduleSpecificClientRequired, true);
  assert.equal(depthScenario.productDepthLevel, 'm07_depth_synthetic_vertical_slice');
  assert.equal(scenario.workstreams.length, 4);
  assert.equal(scenario.primaryUserLabels.length, 4);
  assert.equal(scenario.readinessDomains.length, 4);
  assert.equal(scenario.workflowStageLabels.length, 4);
  assert.match(scenario.productBrief, /\w/);
  assert.equal(scenario.safety.productBehaviorImplemented, false);
  assert.equal(scenario.safety.callsApi, false);
  assert.equal(scenario.safety.performsDatabaseAccess, false);
  assert.equal(scenario.safety.performsWorkflowRouting, false);
  assert.equal(scenario.safety.performsAiBehavior, false);

  for (const route of routes) {
    const shell = getShellBySlug(route.screenSlug);
    assert(shell, `Missing shell for ${route.route}`);
    const html = renderToStaticMarkup(React.createElement(Component, { shell, stateKey: 'ready' }));
    renderedRouteCount += 1;

    assert.match(html, new RegExp(`data-${moduleId.toLowerCase()}-product-ui-finalized="true"`), `${moduleId} ${route.screenId} missing product marker`);
    assert.match(html, /data-m07-depth-product-slice="true"/);
    assert.match(html, new RegExp(`data-module-depth-client="${moduleId}"`));
    assert.match(html, /data-product-depth-level="m07_depth_synthetic_vertical_slice"/);
    assert.match(html, new RegExp(titleMarker), `${moduleId} ${route.screenId} missing title marker`);
    assert.match(html, /data-product-behavior-implemented="false"/);
    assert.match(html, /Synthetic review mode/);
    assert.match(html, /Product behavior is not implemented/);
    assert.match(html, /Product users/);
    assert.match(html, /Readiness domains/);
    assert.match(html, /M07-depth operating flow/);
    assert.match(html, /Synthetic readiness/);
    assert.match(html, /Stage 1/);
    assert.match(html, /Local UI state only/);
    assert.match(html, /route-specific product cards/);
    assert.match(html, /Source trace and implementation controls/);
    assert.match(html, /not_persisted/);
    assert.match(html, /disabled/i);
    assert.match(html, /API calls/);
    assert.match(html, /event emission/);
    assert.match(html, /audit persistence/);
    assert.match(html, /RBAC enforcement/);
    assert.match(html, /workflow routing/);
    assert.match(html, /database access/);
    assert.match(html, /writeback/);
    assert.match(html, /product behavior/);
    assert.match(html, /Required Layout Zones/);
    assert.match(html, /View Model Fields/);
    assert.match(html, /safetyBoundary/);
    assert.match(html, /State Behavior Source Map/);
    assert.match(html, /human review/i);
    assert.doesNotMatch(html, /undefined/);
    assert.doesNotMatch(html, /MRN|DOB|SSN|member ID|claim ID|chart ID|payer ID|payload snippet/i);

    const productIndex = html.indexOf(titleMarker);
    const traceIndex = html.indexOf('Source trace and implementation controls');
    assert.ok(productIndex >= 0 && traceIndex > productIndex, `${moduleId} ${route.screenId} should render product content before traceability`);
  }
}

assert.equal(renderedRouteCount, 95);

console.log('AURA remaining module vertical slices smoke checks passed');
