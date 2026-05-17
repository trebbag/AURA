import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M23ShellView } from '../app/m23-shell-view.js';
import {
  getCopilotRouteShellBySlug,
  copilotRuntimeRoutes,
  validateCopilotShellCatalog
} from './copilot-shells.mjs';

const expectedSlugs = [
  'copilot-panel',
  'agent-run-inspector',
  'prompt-registry',
  'tool-approval-queue',
  'rag-source-viewer'
];

assert.equal(copilotRuntimeRoutes.length, 5);
assert.deepEqual(copilotRuntimeRoutes.map((runtimeRoute) => runtimeRoute.screenSlug), expectedSlugs);

for (const runtimeRoute of copilotRuntimeRoutes) {
  assert.equal(runtimeRoute.moduleId, 'M23');
  assert.equal(runtimeRoute.productBehaviorImplemented, false);
  assert.equal(runtimeRoute.actionsEnabled, false);
  assert.equal(runtimeRoute.callsApi, false);
  assert.equal(runtimeRoute.callsModelGateway, false);
  assert.equal(runtimeRoute.callsAzureOpenAi, false);
  assert.equal(runtimeRoute.performsRagRetrieval, false);
  assert.equal(runtimeRoute.executesPrompts, false);
  assert.equal(runtimeRoute.executesTools, false);
  assert.equal(runtimeRoute.runsAgents, false);
  assert.equal(runtimeRoute.generatesAiOutput, false);
  assert.equal(runtimeRoute.persistsAuditLog, false);
  assert.equal(runtimeRoute.emitsEvents, false);
  assert.equal(runtimeRoute.performsDatabaseAccess, false);
  assert.equal(runtimeRoute.performsWorkflowRouting, false);
  assert.equal(runtimeRoute.performsWriteback, false);
  assert.equal(runtimeRoute.sendsPatientCommunications, false);
  assert.equal(runtimeRoute.approvesOutputs, false);
  assert.equal(runtimeRoute.rejectsOutputs, false);
  assert.equal(runtimeRoute.evaluatesModels, false);
  assert.equal(runtimeRoute.performsClinicalDecisioning, false);
  assert.equal(runtimeRoute.performsBillingCodingOrClaimActions, false);
  assert.equal(runtimeRoute.determinesMedicalNecessity, false);
  assert.equal(runtimeRoute.deniesCare, false);
  assert.equal(runtimeRoute.placesOrders, false);
  assert.equal(runtimeRoute.overridesInfectionControl, false);
  assert.equal(runtimeRoute.issuesFinalFinancialOrLegalConclusions, false);

  const shell = getCopilotRouteShellBySlug(runtimeRoute.screenSlug);
  assert(shell, `Missing runtime shell for ${runtimeRoute.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M23ShellView, { shell }));
  assert(markup.includes(`data-module-id="${shell.moduleId}"`));
  assert(markup.includes(`data-screen-id="${shell.screenId}"`));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('model gateway calls'));
  assert(markup.includes('Azure OpenAI calls'));
  assert(markup.includes('RAG retrieval'));
  assert(markup.includes('prompt execution'));
  assert(markup.includes('tool execution'));
  assert(markup.includes('AI output generation'));
  assert(markup.includes('source attribution'));
  assert(markup.includes('audit persistence'));
  assert(markup.includes('clinical decisions'));
  assert(markup.includes('billing or coding actions'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Required Layout Zones'));
  assert(markup.includes('View Model Fields'));
  assert(markup.includes('sourceAttribution'));
  assert(markup.includes('reviewContext'));
  assert(markup.includes('State Behavior Source Map'));
  assert(markup.includes('permission-denied: Show a non-PHI denial message'));
  assert(markup.includes('Never allow AI to independently diagnose'));
  assert(markup.includes('Do not call Azure OpenAI'));
  assert(markup.includes('This shell does not call models'));

  if (shell.screenId === 'M23-S01') {
    assert(markup.includes('Copilot panel'));
    assert(markup.includes('Draft-only Copilot panel'));
  }

  if (shell.screenId === 'M23-S02') {
    assert(markup.includes('Agent run inspector'));
    assert(markup.includes('Run context header'));
  }

  if (shell.screenId === 'M23-S03') {
    assert(markup.includes('Prompt registry'));
    assert(markup.includes('Filter bar'));
  }

  if (shell.screenId === 'M23-S04') {
    assert(markup.includes('Tool approval queue'));
    assert(markup.includes('approve tool request'));
  }

  if (shell.screenId === 'M23-S05') {
    assert(markup.includes('RAG source viewer'));
    assert(markup.includes('Future RAG retrieval'));
  }
}

assert.equal(getCopilotRouteShellBySlug('unknown'), undefined);

const validation = validateCopilotShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA Copilot runtime shell smoke checks passed');
