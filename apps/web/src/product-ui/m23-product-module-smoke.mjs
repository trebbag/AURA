import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M23CopilotProductClient } from '../../app/m23-copilot-product-client.js';
import { copilotRuntimeRoutes, getCopilotRouteShellBySlug, validateCopilotShellCatalog } from '../copilot-shells.mjs';
import {
  buildSyntheticCopilotInitialState,
  deriveSyntheticCopilotView,
  syntheticCopilotReducer,
  syntheticCopilotRuntimeSafety
} from '../state/useSyntheticCopilotStore.js';

const clientSource = readFileSync(new URL('../../app/m23-copilot-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticCopilotStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M23-S01', ['Copilot Panel', 'Synthetic draft-only copilot panel', 'Copilot panel review without model calls']],
  ['M23-S02', ['Agent Run Inspector', 'Synthetic agent run inspector', 'Agent run review without execution']],
  ['M23-S03', ['Prompt Registry', 'Synthetic prompt registry', 'Prompt registry review without prompt publishing']],
  ['M23-S04', ['Tool Approval Queue', 'Synthetic tool approval queue', 'Tool approval review without tool execution']],
  ['M23-S05', ['RAG Source Viewer', 'Synthetic RAG source viewer', 'Source viewer review without RAG retrieval']]
]);

for (const route of copilotRuntimeRoutes) {
  const shell = getCopilotRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M23CopilotProductClient, { runtimeRoutes: copilotRuntimeRoutes, shell }));

  assert(markup.includes('data-m23-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M23"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-copilot-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Demo Copilot Work Item A'), `${shell.screenId} missing synthetic Copilot card`);
  assert(markup.includes('Demo Copilot Work Item D'), `${shell.screenId} missing human-review synthetic Copilot card`);
  assert(markup.includes('M07 PreVisit handoff support'), `${shell.screenId} missing cross-module Copilot context`);
  assert(markup.includes('Handoff Composer agent disabled'), `${shell.screenId} missing disabled agent label`);
  assert(markup.includes('Risk tier'), `${shell.screenId} missing risk-tier detail`);
  assert(markup.includes('Source coverage'), `${shell.screenId} missing source coverage detail`);
  assert(markup.includes('Allowed writeback'), `${shell.screenId} missing writeback boundary detail`);
  assert(markup.includes('Draft Copilot workbench'), `${shell.screenId} missing lane card`);
  assert(markup.includes('Run trace inspector'), `${shell.screenId} missing run inspector lane`);
  if (shell.screenId === 'M23-S02') assert(markup.includes('Agent run inspector'), `${shell.screenId} missing run inspector panel`);
  if (shell.screenId === 'M23-S03') assert(markup.includes('Prompt ownership and review state'), `${shell.screenId} missing prompt registry panel`);
  if (shell.screenId === 'M23-S04') assert(markup.includes('Blocked tool requests'), `${shell.screenId} missing tool approval panel`);
  if (shell.screenId === 'M23-S05') assert(markup.includes('Source metadata guardrails'), `${shell.screenId} missing RAG source panel`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Copilot Case A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('ai.task.requested'), `${shell.screenId} missing ai task event trace`);
  assert(markup.includes('ai.invocation.started'), `${shell.screenId} missing invocation event trace`);
  assert(markup.includes('ai.context.built'), `${shell.screenId} missing context event trace`);
  assert(markup.includes('ai.output.generated'), `${shell.screenId} missing output event trace label`);
  assert(markup.includes('ai.review.required'), `${shell.screenId} missing review required event trace`);
  assert(markup.includes('ai.tool.call.requested'), `${shell.screenId} missing tool event trace`);
  assert(markup.includes('ai.safety.blocked'), `${shell.screenId} missing safety event trace`);
  assert(markup.includes('Do not call models'), `${shell.screenId} missing Copilot guardrail`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('model gateway calls=false'), `${shell.screenId} missing model gateway boundary`);
  assert(markup.includes('Azure OpenAI calls=false'), `${shell.screenId} missing Azure OpenAI boundary`);
  assert(markup.includes('RAG retrieval=false'), `${shell.screenId} missing RAG boundary`);
  assert(markup.includes('prompt execution=false'), `${shell.screenId} missing prompt boundary`);
  assert(markup.includes('tool execution=false'), `${shell.screenId} missing tool boundary`);
  assert(markup.includes('agent runs=false'), `${shell.screenId} missing agent boundary`);
  assert(markup.includes('AI output generation=false'), `${shell.screenId} missing AI output boundary`);
  assert(markup.includes('output approval execution=false'), `${shell.screenId} missing approval boundary`);
  assert(markup.includes('prompt version publication=false'), `${shell.screenId} missing prompt publication boundary`);
  assert(markup.includes('model evaluation=false'), `${shell.screenId} missing model evaluation boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('event consumption=false'), `${shell.screenId} missing event consumption boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('RBAC enforcement=false'), `${shell.screenId} missing RBAC boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('patient messages=false'), `${shell.screenId} missing patient-message boundary`);
  assert(markup.includes('clinical decisions=false'), `${shell.screenId} missing clinical boundary`);
  assert(markup.includes('medical necessity decisions=false'), `${shell.screenId} missing medical necessity boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);
  assert(markup.includes('Required Layout Zones'), `${shell.screenId} missing preserved source detail`);
  assert(markup.includes('View Model Fields'), `${shell.screenId} missing source field detail`);
  assert(markup.includes('copilotContext'), `${shell.screenId} missing copilot context source field`);
  assert(markup.includes('safetyBoundary'), `${shell.screenId} missing safety boundary field`);
  assert(markup.includes('State Behavior Source Map'), `${shell.screenId} missing source state detail`);
  assert(markup.includes('Guardrails Kept Disabled'), `${shell.screenId} missing disabled guardrails`);
  assert(markup.includes('permission-denied: Show a non-PHI denial message'), `${shell.screenId} missing permission-denied source behavior`);
  assert(markup.match(/human review/i), `${shell.screenId} missing human-review marker`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  for (const forbiddenOutput of ['Generated answer', 'AI recommendation ready', 'final diagnosis', 'final code', 'claim submitted']) {
    assert(!markup.includes(forbiddenOutput), `${shell.screenId} exposes unsafe AI/product output text: ${forbiddenOutput}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticCopilotRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticCopilotView(buildSyntheticCopilotInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'patient name', 'secret value', 'token', 'payload snippet']) {
  assert(!serializedView.includes(forbiddenPhi), `Copilot view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}
assert(serializedView.includes('promptRegistryRows'), 'Copilot view missing prompt registry rows');
assert(serializedView.includes('toolApprovalRows'), 'Copilot view missing tool approval rows');
assert(serializedView.includes('ragSourceRows'), 'Copilot view missing RAG source rows');
assert(serializedView.includes('runTimeline'), 'Copilot view missing run timeline');
assert(serializedView.includes('no writeback allowed'), 'Copilot view missing writeback boundary labels');

const initial = buildSyntheticCopilotInitialState();
const selected = syntheticCopilotReducer(initial, { type: 'select_copilot', copilotKey: 'copilot-context-d' });
assert.equal(selected.selectedCopilotKey, 'copilot-context-d');

const reviewed = syntheticCopilotReducer(selected, { type: 'mark_evidence_reviewed', copilotKey: 'copilot-context-d', itemKey: 'safety' });
assert(reviewed.reviewedEvidence.includes('copilot-context-d:safety'));
assert(!initial.reviewedEvidence.includes('copilot-context-d:safety'));

const lane = syntheticCopilotReducer(reviewed, { type: 'set_copilot_lane', copilotKey: 'copilot-context-d', laneLabel: 'copilot_ready' });
assert.equal(deriveSyntheticCopilotView(lane).selectedRow.effectiveLaneLabel, 'copilot_ready');

const assigned = syntheticCopilotReducer(lane, { type: 'assign_owner', copilotKey: 'copilot-context-d', ownerLabel: 'Human Reviewer' });
assert.equal(deriveSyntheticCopilotView(assigned).selectedRow.effectiveOwnerLabel, 'Human Reviewer');

let state = syntheticCopilotReducer(assigned, { type: 'add_prompt_note', copilotKey: 'copilot-context-d', label: 'Local prompt note' });
assert.equal(state.promptNotes[0].label, 'Local prompt note');
state = syntheticCopilotReducer(state, { type: 'add_source_note', copilotKey: 'copilot-context-d', label: 'Local source note' });
assert.equal(state.sourceNotes[0].label, 'Local source note');
state = syntheticCopilotReducer(state, { type: 'add_tool_note', copilotKey: 'copilot-context-d', label: 'Local tool note' });
assert.equal(state.toolNotes[0].label, 'Local tool note');
state = syntheticCopilotReducer(state, { type: 'add_safety_note', copilotKey: 'copilot-context-d', label: 'Local safety note' });
assert.equal(state.safetyNotes[0].label, 'Local safety note');
state = syntheticCopilotReducer(state, { type: 'add_review_note', copilotKey: 'copilot-context-d', label: 'Local review note' });
assert.equal(state.reviewNotes[0].label, 'Local review note');

assert.equal(validateCopilotShellCatalog().ok, true);

console.log('AURA M23 full product module smoke checks passed');
