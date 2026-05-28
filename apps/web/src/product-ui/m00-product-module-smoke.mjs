import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M00AdminStudioProductClient } from '../../app/m00-admin-studio-product-client.js';
import { adminStudioRuntimeRoutes, getAdminStudioRouteShellBySlug, validateAdminStudioShellCatalog } from '../admin-studio-shells.mjs';
import {
  buildSyntheticAdminStudioInitialState,
  deriveSyntheticAdminStudioView,
  syntheticAdminStudioReducer,
  syntheticAdminStudioRuntimeSafety
} from '../state/useSyntheticAdminStudioStore.js';

const clientSource = readFileSync(new URL('../../app/m00-admin-studio-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticAdminStudioStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M00-S01', ['Tenant Setup Wizard', 'Synthetic tenant setup wizard', 'Tenant setup review without tenant creation']],
  ['M00-S02', ['Feature Flag Matrix', 'Synthetic feature flag matrix', 'Feature flag review without mutation']],
  ['M00-S03', ['Rule-Pack Publish Flow', 'Synthetic rule pack publish flow', 'Rule pack review without publishing']],
  ['M00-S04', ['Configuration Diff Viewer', 'Synthetic configuration diff viewer', 'Configuration diff review without publishing']],
  ['M00-S05', ['Environment Readiness Board', 'Synthetic environment readiness board', 'Environment readiness review without readiness mutation']]
]);

for (const route of adminStudioRuntimeRoutes) {
  const shell = getAdminStudioRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M00AdminStudioProductClient, { runtimeRoutes: adminStudioRuntimeRoutes, shell }));

  assert(markup.includes('data-m00-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M00"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-admin-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Admin Artifact A'), `${shell.screenId} missing synthetic Admin Studio card`);
  assert(markup.includes('Synthetic Admin Artifact E'), `${shell.screenId} missing human-review synthetic Admin Studio card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Admin Artifact A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('tenant.created'), `${shell.screenId} missing tenant event trace`);
  assert(markup.includes('site.profile.published'), `${shell.screenId} missing site event trace`);
  assert(markup.includes('feature.flag.changed'), `${shell.screenId} missing feature flag event trace`);
  assert(markup.includes('role.bundle.updated'), `${shell.screenId} missing role bundle event trace`);
  assert(markup.includes('policy.version.approved'), `${shell.screenId} missing policy event trace`);
  assert(markup.includes('Do not create tenants, sites, service lines, care pods, feature flags, configuration profiles, policy versions, or role bundles from this shell.'), `${shell.screenId} missing Admin Studio creation guardrail`);
  assert(markup.includes('Do not enable or disable feature flags, publish configuration profiles, approve policy versions, update role bundles, mark environment readiness complete, persist audit records, or emit events from this shell.'), `${shell.screenId} missing Admin Studio mutation guardrail`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('tenant creation=false'), `${shell.screenId} missing tenant creation boundary`);
  assert(markup.includes('site creation=false'), `${shell.screenId} missing site creation boundary`);
  assert(markup.includes('service line creation=false'), `${shell.screenId} missing service-line boundary`);
  assert(markup.includes('care pod creation=false'), `${shell.screenId} missing care-pod boundary`);
  assert(markup.includes('feature flag mutation=false'), `${shell.screenId} missing feature flag boundary`);
  assert(markup.includes('configuration profile publishing=false'), `${shell.screenId} missing configuration boundary`);
  assert(markup.includes('policy approval=false'), `${shell.screenId} missing policy boundary`);
  assert(markup.includes('role bundle mutation=false'), `${shell.screenId} missing role bundle boundary`);
  assert(markup.includes('environment readiness mutation=false'), `${shell.screenId} missing environment readiness boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('event consumption=false'), `${shell.screenId} missing event consumption boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('RBAC enforcement=false'), `${shell.screenId} missing RBAC boundary`);
  assert(markup.includes('ABAC enforcement=false'), `${shell.screenId} missing ABAC boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('external integrations=false'), `${shell.screenId} missing integration boundary`);
  assert(markup.includes('patient messages=false'), `${shell.screenId} missing patient-message boundary`);
  assert(markup.includes('clinical decisions=false'), `${shell.screenId} missing clinical boundary`);
  assert(markup.includes('billing/coding/claim actions=false'), `${shell.screenId} missing billing boundary`);
  assert(markup.includes('medical necessity decisions=false'), `${shell.screenId} missing medical necessity boundary`);
  assert(markup.includes('infection-control overrides=false'), `${shell.screenId} missing infection-control boundary`);
  assert(markup.includes('AI behavior=false'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);
  assert(markup.includes('Required Layout Zones'), `${shell.screenId} missing preserved source detail`);
  assert(markup.includes('View Model Fields'), `${shell.screenId} missing source field detail`);
  assert(markup.includes('safetyBoundary'), `${shell.screenId} missing safety boundary field`);
  assert(markup.includes('State Behavior Source Map'), `${shell.screenId} missing source state detail`);
  assert(markup.includes('Guardrails Kept Disabled'), `${shell.screenId} missing disabled guardrails`);
  assert(markup.includes('permission-denied: Show a non-PHI denial message'), `${shell.screenId} missing permission-denied source behavior`);
  assert(markup.match(/human review/i), `${shell.screenId} missing human-review marker`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  for (const forbiddenOutput of ['tenant created successfully', 'site created successfully', 'feature flag enabled', 'configuration published', 'policy approved', 'role bundle updated', 'environment marked ready']) {
    assert(!markup.includes(forbiddenOutput), `${shell.screenId} exposes unsafe Admin Studio output text: ${forbiddenOutput}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticAdminStudioRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticAdminStudioView(buildSyntheticAdminStudioInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'patient name', 'secret value', 'token', 'payload snippet']) {
  assert(!serializedView.includes(forbiddenPhi), `Admin Studio view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticAdminStudioInitialState();
const selected = syntheticAdminStudioReducer(initial, { type: 'select_admin', adminKey: 'admin-artifact-e' });
assert.equal(selected.selectedAdminKey, 'admin-artifact-e');

const reviewed = syntheticAdminStudioReducer(selected, { type: 'mark_evidence_reviewed', adminKey: 'admin-artifact-e', itemKey: 'policy' });
assert(reviewed.reviewedEvidence.includes('admin-artifact-e:policy'));
assert(!initial.reviewedEvidence.includes('admin-artifact-e:policy'));

const lane = syntheticAdminStudioReducer(reviewed, { type: 'set_admin_lane', adminKey: 'admin-artifact-e', laneLabel: 'admin_ready' });
assert.equal(deriveSyntheticAdminStudioView(lane).selectedRow.effectiveLaneLabel, 'admin_ready');

const assigned = syntheticAdminStudioReducer(lane, { type: 'assign_owner', adminKey: 'admin-artifact-e', ownerLabel: 'Admin Reviewer' });
assert.equal(deriveSyntheticAdminStudioView(assigned).selectedRow.effectiveOwnerLabel, 'Admin Reviewer');

let state = syntheticAdminStudioReducer(assigned, { type: 'add_tenant_note', adminKey: 'admin-artifact-e', label: 'Local tenant note' });
assert.equal(state.tenantNotes[0].label, 'Local tenant note');
state = syntheticAdminStudioReducer(state, { type: 'add_feature_flag_note', adminKey: 'admin-artifact-e', label: 'Local feature flag note' });
assert.equal(state.featureFlagNotes[0].label, 'Local feature flag note');
state = syntheticAdminStudioReducer(state, { type: 'add_configuration_note', adminKey: 'admin-artifact-e', label: 'Local configuration note' });
assert.equal(state.configurationNotes[0].label, 'Local configuration note');
state = syntheticAdminStudioReducer(state, { type: 'add_policy_note', adminKey: 'admin-artifact-e', label: 'Local policy note' });
assert.equal(state.policyNotes[0].label, 'Local policy note');
state = syntheticAdminStudioReducer(state, { type: 'add_role_bundle_note', adminKey: 'admin-artifact-e', label: 'Local role bundle note' });
assert.equal(state.roleBundleNotes[0].label, 'Local role bundle note');
state = syntheticAdminStudioReducer(state, { type: 'add_environment_note', adminKey: 'admin-artifact-e', label: 'Local environment note' });
assert.equal(state.environmentNotes[0].label, 'Local environment note');

assert.equal(validateAdminStudioShellCatalog().ok, true);

console.log('AURA M00 full product module smoke checks passed');
