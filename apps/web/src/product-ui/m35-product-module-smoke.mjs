import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M35SecurityOpsProductClient } from '../../app/m35-security-ops-product-client.js';
import { getSecurityOpsRouteShellBySlug, securityOpsRuntimeRoutes, validateSecurityOpsShellCatalog } from '../security-ops-shells.mjs';
import {
  buildSyntheticSecurityOpsInitialState,
  deriveSyntheticSecurityOpsView,
  syntheticSecurityOpsReducer,
  syntheticSecurityOpsRuntimeSafety
} from '../state/useSyntheticSecurityOpsStore.js';

const clientSource = readFileSync(new URL('../../app/m35-security-ops-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticSecurityOpsStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M35-S01', ['Security Operations Center', 'Synthetic security operations center', 'Security operations review without incident creation']],
  ['M35-S02', ['Incident Response Console', 'Synthetic incident response console', 'Incident response review without incident execution']],
  ['M35-S03', ['Downtime Command Board', 'Synthetic downtime command board', 'Downtime review without downtime activation']],
  ['M35-S04', ['Business Continuity Runbook Viewer', 'Synthetic business continuity runbook viewer', 'Runbook review without policy mutation']],
  ['M35-S05', ['Recovery Drill Simulator', 'Synthetic recovery drill simulator', 'Recovery drill review without execution']]
]);

for (const route of securityOpsRuntimeRoutes) {
  const shell = getSecurityOpsRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M35SecurityOpsProductClient, { runtimeRoutes: securityOpsRuntimeRoutes, shell }));

  assert(markup.includes('data-m35-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing depth marker`);
  assert(markup.includes('data-module-depth-client="M35"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-security-ops-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic Security Operations card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing hard-stop synthetic Security Operations card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing synthetic full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('m35.security_incident.changed'), `${shell.screenId} missing incident event trace`);
  assert(markup.includes('m35.downtime_event.changed'), `${shell.screenId} missing downtime event trace`);
  assert(markup.includes('m35.backup_job.changed'), `${shell.screenId} missing backup event trace`);
  assert(markup.includes('m35.restore_test.changed'), `${shell.screenId} missing restore event trace`);
  assert(markup.includes('m35.vulnerability_finding.changed'), `${shell.screenId} missing vulnerability event trace`);
  assert(markup.includes('Do not create incidents'), `${shell.screenId} missing incident guardrail`);
  assert(markup.includes('call SIEM integrations'), `${shell.screenId} missing SIEM guardrail`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('SIEM calls=false'), `${shell.screenId} missing SIEM boundary`);
  assert(markup.includes('Azure Monitor calls=false'), `${shell.screenId} missing Azure Monitor boundary`);
  assert(markup.includes('Key Vault calls=false'), `${shell.screenId} missing Key Vault boundary`);
  assert(markup.includes('identity system calls=false'), `${shell.screenId} missing identity boundary`);
  assert(markup.includes('incident creation=false'), `${shell.screenId} missing incident creation boundary`);
  assert(markup.includes('downtime activation=false'), `${shell.screenId} missing downtime boundary`);
  assert(markup.includes('backup execution=false'), `${shell.screenId} missing backup boundary`);
  assert(markup.includes('restore execution=false'), `${shell.screenId} missing restore boundary`);
  assert(markup.includes('recovery drill execution=false'), `${shell.screenId} missing drill boundary`);
  assert(markup.includes('vulnerability routing=false'), `${shell.screenId} missing vulnerability boundary`);
  assert(markup.includes('secret rotation=false'), `${shell.screenId} missing secret boundary`);
  assert(markup.includes('audit export=false'), `${shell.screenId} missing audit export boundary`);
  assert(markup.includes('security policy mutation=false'), `${shell.screenId} missing policy boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('clinical decisions=false'), `${shell.screenId} missing clinical boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('AI execution=false'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);
  assert(markup.includes('Required Layout Zones'), `${shell.screenId} missing preserved source detail`);
  assert(markup.includes('View Model Fields'), `${shell.screenId} missing source field detail`);
  assert(markup.includes('copilotContext'), `${shell.screenId} missing copilot context source field`);
  assert(markup.includes('State Behavior Source Map'), `${shell.screenId} missing source state detail`);
  assert(markup.includes('Guardrails Kept Disabled'), `${shell.screenId} missing disabled guardrails`);
  assert(markup.includes('permission-denied: Show a non-PHI denial message'), `${shell.screenId} missing permission-denied source behavior`);
  assert(markup.match(/human review/i), `${shell.screenId} missing human-review marker`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticSecurityOpsRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticSecurityOpsView(buildSyntheticSecurityOpsInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'secret value', 'token', 'payload snippet']) {
  assert(!serializedView.includes(forbiddenPhi), `Security Operations view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticSecurityOpsInitialState();
const selected = syntheticSecurityOpsReducer(initial, { type: 'select_security_item', securityItemKey: 'securityops-context-d' });
assert.equal(selected.selectedSecurityItemKey, 'securityops-context-d');

const reviewed = syntheticSecurityOpsReducer(selected, { type: 'mark_evidence_reviewed', securityItemKey: 'securityops-context-d', itemKey: 'incident' });
assert(reviewed.reviewedEvidence.includes('securityops-context-d:incident'));
assert(!initial.reviewedEvidence.includes('securityops-context-d:incident'));

const lane = syntheticSecurityOpsReducer(reviewed, { type: 'set_security_lane', securityItemKey: 'securityops-context-d', laneLabel: 'ready_for_resilience_review' });
assert.equal(deriveSyntheticSecurityOpsView(lane).selectedRow.effectiveLaneLabel, 'ready_for_resilience_review');

const assigned = syntheticSecurityOpsReducer(lane, { type: 'assign_owner', securityItemKey: 'securityops-context-d', ownerLabel: 'Security Lead' });
assert.equal(deriveSyntheticSecurityOpsView(assigned).selectedRow.effectiveOwnerLabel, 'Security Lead');

const incidentNote = syntheticSecurityOpsReducer(assigned, { type: 'add_incident_note', securityItemKey: 'securityops-context-d', label: 'Local incident note' });
assert.equal(incidentNote.incidentNotes[0].label, 'Local incident note');

const downtimeNote = syntheticSecurityOpsReducer(incidentNote, { type: 'add_downtime_note', securityItemKey: 'securityops-context-d', label: 'Local downtime note' });
assert.equal(downtimeNote.downtimeNotes[0].label, 'Local downtime note');

const runbookNote = syntheticSecurityOpsReducer(downtimeNote, { type: 'add_runbook_note', securityItemKey: 'securityops-context-d', label: 'Local runbook note' });
assert.equal(runbookNote.runbookNotes[0].label, 'Local runbook note');

const recoveryNote = syntheticSecurityOpsReducer(runbookNote, { type: 'add_recovery_note', securityItemKey: 'securityops-context-d', label: 'Local recovery note' });
assert.equal(recoveryNote.recoveryNotes[0].label, 'Local recovery note');

const vulnerabilityNote = syntheticSecurityOpsReducer(recoveryNote, { type: 'add_vulnerability_note', securityItemKey: 'securityops-context-d', label: 'Local vulnerability note' });
assert.equal(vulnerabilityNote.vulnerabilityNotes[0].label, 'Local vulnerability note');

const auditNote = syntheticSecurityOpsReducer(vulnerabilityNote, { type: 'add_audit_note', securityItemKey: 'securityops-context-d', label: 'Local audit note' });
assert.equal(auditNote.auditNotes[0].label, 'Local audit note');

const section = syntheticSecurityOpsReducer(auditNote, { type: 'mark_section_reviewed', securityItemKey: 'securityops-context-d', sectionKey: 'downtime' });
assert(section.reviewedSections.includes('securityops-context-d:downtime'));

assert.equal(validateSecurityOpsShellCatalog().ok, true);

console.log('AURA M35 full product module smoke checks passed');
