import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M32SupervisionProductClient } from '../../app/m32-supervision-product-client.js';
import { getSupervisionRouteShellBySlug, supervisionRuntimeRoutes, validateSupervisionShellCatalog } from '../supervision-shells.mjs';
import {
  buildSyntheticSupervisionInitialState,
  deriveSyntheticSupervisionView,
  syntheticSupervisionReducer,
  syntheticSupervisionRuntimeSafety
} from '../state/useSyntheticSupervisionStore.js';

const clientSource = readFileSync(new URL('../../app/m32-supervision-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticSupervisionStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M32-S01', ['Supervision Assignment Board', 'Synthetic supervision assignment board', 'Supervision assignment review without assignment execution']],
  ['M32-S02', ['Chart Review Queue', 'Synthetic chart review queue', 'Chart review queue review without routing or completion']],
  ['M32-S03', ['Medical Director Oversight Console', 'Synthetic medical director oversight console', 'Medical director oversight review without signoff']],
  ['M32-S04', ['Credentialing and Payer Enrollment Tracker', 'Synthetic credentialing and payer enrollment tracker', 'Credentialing and payer enrollment review without mutation']],
  ['M32-S05', ['Scope Policy Matrix', 'Synthetic scope policy matrix', 'Scope policy review without enforcement or legal conclusions']]
]);

for (const route of supervisionRuntimeRoutes) {
  const shell = getSupervisionRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M32SupervisionProductClient, { runtimeRoutes: supervisionRuntimeRoutes, shell }));

  assert(markup.includes('data-m32-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M32"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-supervision-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Supervision Packet A'), `${shell.screenId} missing synthetic Supervision card`);
  assert(markup.includes('Synthetic Supervision Packet E'), `${shell.screenId} missing human-review synthetic Supervision card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Supervision Packet A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('m32.supervision_relationship.changed'), `${shell.screenId} missing supervision relationship event trace`);
  assert(markup.includes('m32.chart_review_queue.changed'), `${shell.screenId} missing chart review queue event trace`);
  assert(markup.includes('m32.chart_review.changed'), `${shell.screenId} missing chart review event trace`);
  assert(markup.includes('m32.credential_record.changed'), `${shell.screenId} missing credential event trace`);
  assert(markup.includes('m32.collaboration_agreement.changed'), `${shell.screenId} missing collaboration agreement event trace`);
  assert(markup.includes('Do not make supervision decisions, route chart review, update credentialing, update payer enrollment, enforce scope policy, or make legal conclusions from this shell.'), `${shell.screenId} missing Supervision runtime guardrail`);
  assert(markup.includes('Do not update supervision relationships, chart review queues, chart reviews, credentials, collaboration agreements, scope policy records, audit records, events, workflow state, or writeback targets from this shell.'), `${shell.screenId} missing Supervision mutation guardrail`);
  assert(markup.includes('Do not call M32 OpenAPI endpoints, credentialing systems, payer systems, EHR/PM systems, legal systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.'), `${shell.screenId} missing Supervision external-call guardrail`);
  assert(markup.includes('Do not implement RBAC enforcement, ABAC decisions, supervision execution, credentialing actions, legal conclusions, audit behavior, workflow routing, or product behavior in this static shell.'), `${shell.screenId} missing Supervision implementation guardrail`);
  assert(markup.includes('Future Supervision runtime work must define source-backed supervision policy, state/payer configuration, human review, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.'), `${shell.screenId} missing future-runtime guardrail`);
  assert(markup.includes('routes chart review'), `${shell.screenId} missing chart-review disabled label`);
  assert(markup.includes('updates credentialing'), `${shell.screenId} missing credentialing disabled label`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('supervision assignment=false'), `${shell.screenId} missing assignment boundary`);
  assert(markup.includes('chart-review routing=false'), `${shell.screenId} missing chart routing boundary`);
  assert(markup.includes('chart-review completion=false'), `${shell.screenId} missing chart completion boundary`);
  assert(markup.includes('medical director signoff=false'), `${shell.screenId} missing signoff boundary`);
  assert(markup.includes('credentialing mutation=false'), `${shell.screenId} missing credentialing boundary`);
  assert(markup.includes('payer enrollment mutation=false'), `${shell.screenId} missing payer enrollment boundary`);
  assert(markup.includes('scope policy enforcement=false'), `${shell.screenId} missing scope policy boundary`);
  assert(markup.includes('legal conclusions=false'), `${shell.screenId} missing legal boundary`);
  assert(markup.includes('payer calls=false'), `${shell.screenId} missing payer boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('event consumption=false'), `${shell.screenId} missing event consumption boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('authentication=false'), `${shell.screenId} missing authentication boundary`);
  assert(markup.includes('authorization=false'), `${shell.screenId} missing authorization boundary`);
  assert(markup.includes('RBAC enforcement=false'), `${shell.screenId} missing RBAC boundary`);
  assert(markup.includes('ABAC enforcement=false'), `${shell.screenId} missing ABAC boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('patient messages=false'), `${shell.screenId} missing patient-message boundary`);
  assert(markup.includes('clinical decisions=false'), `${shell.screenId} missing clinical boundary`);
  assert(markup.includes('billing/coding/claim actions=false'), `${shell.screenId} missing billing boundary`);
  assert(markup.includes('medical necessity decisions=false'), `${shell.screenId} missing medical necessity boundary`);
  assert(markup.includes('orders=false'), `${shell.screenId} missing orders boundary`);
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
  for (const forbiddenOutput of ['supervision assigned', 'chart review completed', 'medical director signed', 'credentialing updated', 'payer enrollment updated', 'scope policy enforced', 'audit persisted']) {
    assert(!markup.includes(forbiddenOutput), `${shell.screenId} exposes unsafe Supervision output text: ${forbiddenOutput}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticSupervisionRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticSupervisionView(buildSyntheticSupervisionInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'patient name', 'secret value', 'token', 'payload snippet', 'coordinates', 'external ID']) {
  assert(!serializedView.includes(forbiddenPhi), `Supervision view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticSupervisionInitialState();
const selected = syntheticSupervisionReducer(initial, { type: 'select_supervision', supervisionKey: 'supervision-packet-e' });
assert.equal(selected.selectedSupervisionKey, 'supervision-packet-e');

const reviewed = syntheticSupervisionReducer(selected, { type: 'mark_evidence_reviewed', supervisionKey: 'supervision-packet-e', itemKey: 'scope-policy' });
assert(reviewed.reviewedEvidence.includes('supervision-packet-e:scope-policy'));
assert(!initial.reviewedEvidence.includes('supervision-packet-e:scope-policy'));

const lane = syntheticSupervisionReducer(reviewed, { type: 'set_supervision_lane', supervisionKey: 'supervision-packet-e', laneLabel: 'supervision_ready' });
assert.equal(deriveSyntheticSupervisionView(lane).selectedRow.effectiveLaneLabel, 'supervision_ready');

const assigned = syntheticSupervisionReducer(lane, { type: 'assign_owner', supervisionKey: 'supervision-packet-e', ownerLabel: 'Supervision Reviewer' });
assert.equal(deriveSyntheticSupervisionView(assigned).selectedRow.effectiveOwnerLabel, 'Supervision Reviewer');

let state = syntheticSupervisionReducer(assigned, { type: 'add_assignment_note', supervisionKey: 'supervision-packet-e', label: 'Local assignment note' });
assert.equal(state.assignmentNotes[0].label, 'Local assignment note');
state = syntheticSupervisionReducer(state, { type: 'add_chart_review_note', supervisionKey: 'supervision-packet-e', label: 'Local chart-review note' });
assert.equal(state.chartReviewNotes[0].label, 'Local chart-review note');
state = syntheticSupervisionReducer(state, { type: 'add_credentialing_note', supervisionKey: 'supervision-packet-e', label: 'Local credentialing note' });
assert.equal(state.credentialingNotes[0].label, 'Local credentialing note');
state = syntheticSupervisionReducer(state, { type: 'add_scope_policy_note', supervisionKey: 'supervision-packet-e', label: 'Local scope-policy note' });
assert.equal(state.scopePolicyNotes[0].label, 'Local scope-policy note');
state = syntheticSupervisionReducer(state, { type: 'add_oversight_note', supervisionKey: 'supervision-packet-e', label: 'Local oversight note' });
assert.equal(state.oversightNotes[0].label, 'Local oversight note');

assert.equal(validateSupervisionShellCatalog().ok, true);

console.log('AURA M32 full product module smoke checks passed');
