import React from 'react';

import {
  developerPlatformRuntimeRoutes,
  developerPlatformStateKeys
} from '../src/developer-platform-shells.mjs';

function listItems(values, keyPrefix) {
  return values.map((value) => React.createElement('li', { key: `${keyPrefix}-${value}` }, value));
}

function shellChips(values, keyPrefix) {
  return values.map((value) => React.createElement('span', { className: 'shell-chip', key: `${keyPrefix}-${value}` }, value));
}

function sectionList(title, values, keyPrefix) {
  return React.createElement(
    'article',
    { className: 'shell-grid-panel' },
    React.createElement('h2', null, title),
    React.createElement('ul', { className: 'shell-list' }, listItems(values, keyPrefix))
  );
}

export function M34ShellView({ shell, stateKey = 'ready' }) {
  const actions = shell.actionSurface.primaryActions.length > 0 ? shell.actionSurface.primaryActions : ['Source-backed action pending'];
  const visibleState = developerPlatformStateKeys.includes(stateKey) ? stateKey : 'error';
  const detailBlueprint = shell.detailBlueprint;

  return React.createElement(
    'div',
    { className: 'shell-page' },
    React.createElement(
      'header',
      { className: 'shell-topbar' },
      React.createElement(
        'div',
        { className: 'shell-brand' },
        React.createElement('strong', null, 'AURA ClinicOS'),
        React.createElement('span', null, 'M34 Developer Platform static runtime shell')
      ),
      React.createElement(
        'div',
        { className: 'shell-trace' },
        `Module ${shell.moduleId} / Screen ${shell.screenId} / ${shell.route}`
      )
    ),
    React.createElement(
      'div',
      { className: 'shell-layout' },
      React.createElement(
        'nav',
        { className: 'shell-nav', 'aria-label': 'M34 Developer Platform route shells' },
        developerPlatformRuntimeRoutes.map((runtimeRoute) =>
          React.createElement(
            'a',
            {
              href: runtimeRoute.route,
              key: runtimeRoute.screenId,
              'aria-current': runtimeRoute.screenId === shell.screenId ? 'page' : undefined
            },
            `${runtimeRoute.screenId} ${runtimeRoute.screenName}`
          )
        )
      ),
      React.createElement(
        'main',
        {
          className: 'shell-main',
          'aria-label': `${shell.screenName} shell`,
          'data-module-id': shell.moduleId,
          'data-screen-id': shell.screenId,
          'data-route': shell.route,
          'data-state': visibleState,
          'data-product-behavior-implemented': 'false'
        },
        React.createElement(
          'div',
          { className: 'shell-stack' },
          React.createElement(
            'section',
            { className: 'shell-header', 'aria-labelledby': `${shell.screenId}-title` },
            React.createElement('p', { className: 'shell-trace' }, `${shell.archetype} / ${visibleState}`),
            React.createElement('h1', { id: `${shell.screenId}-title` }, shell.screenName),
            React.createElement(
              'p',
              null,
              'This is a static, source-traceable Developer Platform runtime shell. Product behavior, API calls, API-key creation, secret storage, secret display, sandbox creation, fixture-patient generation, fixture seeding, SDK generation, SDK builds, schema registration, contract publication, event replay, event migration, replay-job creation, Codex task execution, Codex run persistence, database access, audit persistence, event emission, workflow routing, writeback, external integrations, patient communications, clinical decisions, billing or coding actions, medical-necessity decisions, orders, and care denial are disabled.'
            ),
            React.createElement(
              'div',
              { className: 'shell-meta', 'aria-label': 'Traceability chips' },
              shellChips([shell.moduleId, shell.screenId, shell.route], 'trace')
            )
          ),
          React.createElement(
            'section',
            { className: 'shell-band', 'aria-label': 'Disabled action surface' },
            React.createElement('h2', null, 'Action Surface'),
            React.createElement(
              'div',
              { className: 'disabled-actions' },
              actions.map((action) => React.createElement('button', { disabled: true, key: action, type: 'button' }, action))
            )
          ),
          React.createElement(
            'section',
            { className: 'shell-grid', 'aria-label': 'Runtime shell metadata' },
            sectionList('Required States', shell.states.map((state) => state.stateKey), 'state'),
            sectionList('Source References', shell.sourceTrace.backlogIds.slice(0, 5), 'backlog'),
            sectionList(
              'Safety Flags',
              [
                `callsApi=${shell.safety.callsApi}`,
                `createsApiKeys=${shell.safety.createsApiKeys}`,
                `storesSecrets=${shell.safety.storesSecrets}`,
                `exposesSecrets=${shell.safety.exposesSecrets}`,
                `createsDeveloperSandboxes=${shell.safety.createsDeveloperSandboxes}`,
                `generatesFixturePatients=${shell.safety.generatesFixturePatients}`,
                `seedsSandboxData=${shell.safety.seedsSandboxData}`,
                `generatesSdks=${shell.safety.generatesSdks}`,
                `runsSdkBuilds=${shell.safety.runsSdkBuilds}`,
                `executesCodexTasks=${shell.safety.executesCodexTasks}`,
                `persistsCodexRuns=${shell.safety.persistsCodexRuns}`,
                `registersSchemas=${shell.safety.registersSchemas}`,
                `publishesContractArtifacts=${shell.safety.publishesContractArtifacts}`,
                `replaysEvents=${shell.safety.replaysEvents}`,
                `migratesEvents=${shell.safety.migratesEvents}`,
                `createsEventReplayJobs=${shell.safety.createsEventReplayJobs}`,
                `performsDatabaseAccess=${shell.safety.performsDatabaseAccess}`,
                `persistsAuditLog=${shell.safety.persistsAuditLog}`,
                `emitsEvents=${shell.safety.emitsEvents}`,
                `performsWorkflowRouting=${shell.safety.performsWorkflowRouting}`,
                `performsWriteback=${shell.safety.performsWriteback}`,
                `callsExternalIntegrations=${shell.safety.callsExternalIntegrations}`,
                `productBehaviorImplemented=${shell.safety.productBehaviorImplemented}`
              ],
              'safety'
            )
          ),
          detailBlueprint
            ? React.createElement(
                'section',
                { className: 'shell-grid', 'aria-label': 'Source-specified static screen detail' },
                sectionList('Required Layout Zones', detailBlueprint.requiredLayoutZones, 'layout-zone'),
                sectionList('View Model Fields', detailBlueprint.viewModelFields, 'view-model'),
                sectionList('Guardrails Kept Disabled', detailBlueprint.guardrails, 'guardrail'),
                sectionList('Data Requirements Kept Disabled', detailBlueprint.dataRequirements, 'data-requirement')
              )
            : null,
          detailBlueprint
            ? React.createElement(
                'section',
                { className: 'shell-band', 'aria-label': 'State behavior source map' },
                React.createElement('h2', null, 'State Behavior Source Map'),
                React.createElement(
                  'ul',
                  { className: 'shell-list' },
                  shell.states.map((state) =>
                    React.createElement('li', { key: `state-behavior-${state.stateKey}` }, `${state.stateKey}: ${detailBlueprint.stateBehavior[state.stateKey]}`)
                  )
                )
              )
            : null,
          React.createElement(
            'section',
            { className: 'shell-band', 'aria-label': 'Acceptance criteria snapshot' },
            React.createElement('h2', null, 'Acceptance Criteria Snapshot'),
            React.createElement('ul', { className: 'shell-list' }, listItems(shell.acceptanceCriteria.slice(0, 4), 'acceptance'))
          )
        )
      )
    )
  );
}
