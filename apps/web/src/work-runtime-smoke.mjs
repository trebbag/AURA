import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M04ShellView } from '../app/m04-shell-view.js';
import {
  getWorkRouteShellBySlug,
  validateWorkShellCatalog,
  workRuntimeRoutes
} from './work-shells.mjs';

const expectedSlugs = [
  'work-queue-board',
  'task-sla-heatmap',
  'workflow-run-inspector',
  'escalation-chain-viewer',
  'temporal-execution-trace'
];

assert.equal(workRuntimeRoutes.length, 5);
assert.deepEqual(workRuntimeRoutes.map((runtimeRoute) => runtimeRoute.screenSlug), expectedSlugs);

for (const runtimeRoute of workRuntimeRoutes) {
  assert.equal(runtimeRoute.moduleId, 'M04');
  assert.equal(runtimeRoute.productBehaviorImplemented, false);
  assert.equal(runtimeRoute.actionsEnabled, false);
  assert.equal(runtimeRoute.callsApi, false);
  assert.equal(runtimeRoute.createsTasks, false);
  assert.equal(runtimeRoute.updatesTasks, false);
  assert.equal(runtimeRoute.assignsTasks, false);
  assert.equal(runtimeRoute.escalatesTasks, false);
  assert.equal(runtimeRoute.completesTasks, false);
  assert.equal(runtimeRoute.startsWorkflowRuns, false);
  assert.equal(runtimeRoute.advancesWorkflowRuns, false);
  assert.equal(runtimeRoute.emitsEvents, false);
  assert.equal(runtimeRoute.consumesEvents, false);
  assert.equal(runtimeRoute.persistsEventEnvelopes, false);
  assert.equal(runtimeRoute.createsDeadLetters, false);
  assert.equal(runtimeRoute.replaysEvents, false);
  assert.equal(runtimeRoute.performsDatabaseAccess, false);
  assert.equal(runtimeRoute.persistsAuditLog, false);
  assert.equal(runtimeRoute.createsAuditProjection, false);
  assert.equal(runtimeRoute.performsWorkflowRouting, false);
  assert.equal(runtimeRoute.performsWriteback, false);
  assert.equal(runtimeRoute.callsExternalIntegrations, false);
  assert.equal(runtimeRoute.sendsPatientCommunications, false);

  const shell = getWorkRouteShellBySlug(runtimeRoute.screenSlug);
  assert(shell, `Missing runtime shell for ${runtimeRoute.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M04ShellView, { shell }));
  assert(markup.includes(`data-module-id="${shell.moduleId}"`));
  assert(markup.includes(`data-screen-id="${shell.screenId}"`));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('data-m04-product-ui-finalized="true"'));
  assert(markup.includes('AURA Work'));
  assert(markup.includes('Synthetic task queue'));
  assert(markup.includes('Ordered product finalization'));
  assert(markup.includes('Synthetic Patient A'));
  assert(markup.includes('synthetic Work product surface'));
  assert(markup.includes('API calls=false'));
  assert(markup.includes('task mutation=false'));
  assert(markup.includes('workflow execution=false'));
  assert(markup.includes('workflow routing=false'));
  assert(markup.includes('event emission=false'));
  assert(markup.includes('replay=false'));
  assert(markup.includes('audit persistence=false'));
  assert(markup.includes('writeback=false'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Required Layout Zones'));
  assert(markup.includes('View Model Fields'));
  assert(markup.includes('Guardrails Kept Disabled'));
  assert(markup.includes('Do not create, update, assign'));
  assert(markup.includes('Do not start, advance, retry'));
  assert(markup.includes('Do not emit, consume'));

  if (shell.screenId === 'M04-S01') {
    assert(markup.includes('Work queue board'));
    assert(markup.includes('Synthetic work queue board'));
  }

  if (shell.screenId === 'M04-S02') {
    assert(markup.includes('Task SLA heatmap'));
    assert(markup.includes('Synthetic task SLA heatmap'));
  }

  if (shell.screenId === 'M04-S03') {
    assert(markup.includes('Workflow run inspector'));
    assert(markup.includes('Synthetic workflow run inspector'));
  }

  if (shell.screenId === 'M04-S04') {
    assert(markup.includes('Escalation chain viewer'));
    assert(markup.includes('Synthetic escalation chain viewer'));
  }

  if (shell.screenId === 'M04-S05') {
    assert(markup.includes('Temporal execution trace'));
    assert(markup.includes('Synthetic Temporal execution trace'));
  }
}

assert.equal(getWorkRouteShellBySlug('unknown'), undefined);

const validation = validateWorkShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA Work runtime shell smoke checks passed');
