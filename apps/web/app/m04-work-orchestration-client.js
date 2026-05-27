'use client';

import React, { useMemo, useState } from 'react';

import {
  getM04SyntheticWorkScreen,
  m04SyntheticWorkScenario
} from '../src/m04-synthetic-work-slice.mjs';

function routeNav(currentScreenId, runtimeRoutes) {
  return React.createElement(
    'nav',
    { className: 'shell-nav', 'aria-label': 'M04 Work product navigation' },
    runtimeRoutes.map((runtimeRoute) =>
      React.createElement(
        'a',
        {
          href: runtimeRoute.route,
          key: runtimeRoute.screenId,
          'aria-current': runtimeRoute.screenId === currentScreenId ? 'page' : undefined
        },
        runtimeRoute.screenName
      )
    )
  );
}

function SourceDetail({ shell }) {
  const detailBlueprint = shell.detailBlueprint;
  if (!detailBlueprint) return null;

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-label': 'Source-specified M04 Work detail' },
    React.createElement('p', { className: 'shell-trace' }, 'static source detail preserved'),
    React.createElement(
      'div',
      { className: 'previsit-source-grid' },
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Required Layout Zones'),
        React.createElement('ul', { className: 'shell-list' }, detailBlueprint.requiredLayoutZones.map((zone) => React.createElement('li', { key: zone }, zone)))
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'View Model Fields'),
        React.createElement('ul', { className: 'shell-list' }, detailBlueprint.viewModelFields.map((field) => React.createElement('li', { key: field }, field)))
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Guardrails Kept Disabled'),
        React.createElement('ul', { className: 'shell-list' }, detailBlueprint.guardrails.slice(0, 5).map((guardrail) => React.createElement('li', { key: guardrail }, guardrail)))
      )
    )
  );
}

function WorkSourceTrace({ shell }) {
  const rows = [
    `operations: ${shell.sourceTrace.operationIds.slice(0, 4).join(' / ')}`,
    `events: ${shell.sourceTrace.eventNames.slice(0, 4).join(' / ')}`,
    `tests: ${shell.sourceTrace.testRefs.slice(0, 4).join(' / ')}`,
    'safetyBoundary: API calls=false / task mutation=false / workflow execution=false / event emission=false / dead-letter=false / replay=false / audit persistence=false / database access=false / workflow routing=false / writeback=false / product behavior=false'
  ];

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'work-source-trace-title' },
    React.createElement('p', { className: 'shell-trace' }, 'source references are metadata only'),
    React.createElement('h2', { id: 'work-source-trace-title' }, 'Work source trace and safety boundary'),
    React.createElement('ul', { className: 'shell-list' }, rows.map((row) => React.createElement('li', { key: row }, row)))
  );
}

function WorkTechnicalDrawer({ shell }) {
  return React.createElement(
    'details',
    { className: 'product-technical-drawer' },
    React.createElement('summary', null, 'Source trace and implementation controls'),
    React.createElement(
      'div',
      { className: 'product-technical-stack' },
      React.createElement(WorkSourceTrace, { shell }),
      React.createElement(SourceDetail, { shell })
    )
  );
}

function ProductFinalizationPath({ currentScreenId }) {
  const phases = [
    ['M07', 'PreVisit finalized'],
    ['M08', 'Front desk finalized'],
    ['M16', 'Rooming finalized'],
    ['M17', 'NP review finalized'],
    ['M04', 'Work in focus'],
    ['M03', 'Readiness spine next']
  ];

  return React.createElement(
    'section',
    {
      className: 'workflow-rail workflow-rail-compact',
      'aria-labelledby': `${currentScreenId}-product-finalization-path-title`,
      'data-product-finalization-route-count': '30',
      'data-product-behavior-implemented': 'false'
    },
    React.createElement(
      'div',
      { className: 'workflow-rail-header' },
      React.createElement(
        'div',
        null,
        React.createElement('p', { className: 'product-eyebrow' }, 'Ordered product finalization'),
        React.createElement('h2', { id: `${currentScreenId}-product-finalization-path-title` }, 'PreVisit to front desk to rooming to NP review to Work to readiness graph')
      ),
      React.createElement('span', { className: 'workflow-compact-status' }, 'synthetic local state only')
    ),
    React.createElement(
      'ol',
      { className: 'workflow-compact-stepper', 'aria-label': 'Ordered product finalization modules' },
      phases.map(([moduleId, label]) =>
        React.createElement(
          'li',
          {
            className: moduleId === 'M04' ? 'workflow-compact-phase is-active' : 'workflow-compact-phase',
            key: moduleId
          },
          React.createElement('span', null, moduleId),
          React.createElement('strong', null, label),
          React.createElement('em', null, moduleId === 'M04' ? 'Current module' : 'Connected context')
        )
      )
    ),
    React.createElement(
      'p',
      { className: 'workflow-boundary-note' },
      'This path is review evidence only. No task persistence, workflow routing, event fabric, audit write, message, writeback, or product behavior is executed.'
    )
  );
}

function TaskSelector({ selectedTaskKey, setSelectedTaskKey }) {
  return React.createElement(
    'section',
    { className: 'previsit-visit-strip', 'aria-label': 'Synthetic Work task selector' },
    m04SyntheticWorkScenario.taskRows.map((task) =>
      React.createElement(
        'button',
        {
          'aria-pressed': selectedTaskKey === task.taskKey,
          className: selectedTaskKey === task.taskKey ? 'previsit-visit-card is-selected' : 'previsit-visit-card',
          key: task.taskKey,
          onClick: () => setSelectedTaskKey(task.taskKey),
          type: 'button'
        },
        React.createElement('span', null, task.slaLabel),
        React.createElement('strong', null, task.taskLabel),
        React.createElement('em', null, task.visitLabel),
        React.createElement('small', null, `${task.ownerLabel} / ${task.dueWindowLabel}`)
      )
    )
  );
}

function ContextTiles({ screen, selectedTask }) {
  const tiles = [
    ['Selected work', selectedTask.taskLabel],
    ['Queue', selectedTask.queueLabel],
    ['Screen role', screen?.roleLabel ?? 'visibility labels only'],
    ['Audit', 'not_persisted']
  ];

  return React.createElement(
    'div',
    { className: 'previsit-context-grid product-context-grid', 'aria-label': 'Synthetic Work context' },
    tiles.map(([label, value]) => React.createElement('div', { key: label }, React.createElement('span', null, label), React.createElement('strong', null, value)))
  );
}

function WorkQueuePanel({ selectedTask }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'work-queue-panel-title' },
    React.createElement('div', { className: 'previsit-panel-heading' }, React.createElement('div', null, React.createElement('p', { className: 'shell-trace' }, 'queue visibility / no task mutation'), React.createElement('h2', { id: 'work-queue-panel-title' }, 'Synthetic task queue'))),
    React.createElement(
      'div',
      { className: 'previsit-task-layout' },
      React.createElement(
        'div',
        { className: 'previsit-task-list' },
        m04SyntheticWorkScenario.taskRows.map((task) =>
          React.createElement(
            'article',
            { className: task.taskKey === selectedTask.taskKey ? 'previsit-task-row is-selected' : 'previsit-task-row', key: task.taskKey },
            React.createElement('span', null, task.statusLabel),
            React.createElement('strong', null, task.taskLabel),
            React.createElement('small', null, `${task.ownerLabel} / ${task.queueLabel} / ${task.slaLabel}`)
          )
        )
      ),
      React.createElement(
        'aside',
        { className: 'previsit-detail', 'aria-label': 'Selected synthetic task detail' },
        React.createElement('h3', null, selectedTask.taskLabel),
        React.createElement('ul', { className: 'shell-list' }, [
          `visit: ${selectedTask.visitLabel}`,
          `owner: ${selectedTask.ownerLabel}`,
          `due: ${selectedTask.dueWindowLabel}`,
          `readiness: ${selectedTask.readinessLabel}`,
          `dependency: ${selectedTask.dependencyModuleId}`,
          `workflow: ${selectedTask.workflowTraceLabel}`
        ].map((row) => React.createElement('li', { key: row }, row)))
      )
    )
  );
}

function ScreenSpecificPanel({ screen, selectedTask }) {
  const rows = screen?.rows ?? [];

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm04-screen-specific-title' },
    React.createElement('p', { className: 'shell-trace' }, screen?.roleLabel ?? 'source-backed labels only'),
    React.createElement('h2', { id: 'm04-screen-specific-title' }, screen?.title ?? 'Synthetic Work view'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      rows.map((row, index) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: row },
          React.createElement('span', null, `Work item ${index + 1}`),
          React.createElement('strong', null, row),
          React.createElement('em', null, `${selectedTask.sourceStatusLabel} / human_review_required`)
        )
      )
    )
  );
}

function StatePackPanel() {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm04-state-pack-title' },
    React.createElement('p', { className: 'shell-trace' }, 'PHI-safe state coverage'),
    React.createElement('h2', { id: 'm04-state-pack-title' }, 'State coverage and degraded behavior'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      m04SyntheticWorkScenario.statePack.map((state) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: state.stateKey },
          React.createElement('h3', null, state.label),
          React.createElement('p', null, state.behavior)
        )
      )
    )
  );
}

function DisabledWorkActions() {
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': 'Disabled Work actions' },
    React.createElement('h2', null, 'Disabled Work actions'),
    m04SyntheticWorkScenario.disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

export function M04WorkOrchestrationClient({ runtimeRoutes, shell }) {
  const screen = getM04SyntheticWorkScreen(shell.screenId);
  const screenPanel = m04SyntheticWorkScenario.screenPanels[shell.screenId];
  const [selectedTaskKey, setSelectedTaskKey] = useState(m04SyntheticWorkScenario.taskRows[0].taskKey);
  const selectedTask = useMemo(
    () => m04SyntheticWorkScenario.taskRows.find((task) => task.taskKey === selectedTaskKey) ?? m04SyntheticWorkScenario.taskRows[0],
    [selectedTaskKey]
  );

  return React.createElement(
    'div',
    { className: 'shell-page previsit-slice-page m04-work-product-page' },
    React.createElement(
      'header',
      { className: 'shell-topbar' },
      React.createElement('div', { className: 'shell-brand' }, React.createElement('strong', null, 'AURA ClinicOS'), React.createElement('span', null, 'M04 Work synthetic orchestration surface')),
      React.createElement('div', { className: 'shell-trace' }, 'Synthetic review mode')
    ),
    React.createElement(
      'div',
      { className: 'shell-layout' },
      routeNav(shell.screenId, runtimeRoutes),
      React.createElement(
        'main',
        {
          className: 'shell-main previsit-main',
          'aria-label': `${shell.screenName} synthetic Work product surface`,
          'data-module-id': shell.moduleId,
          'data-screen-id': shell.screenId,
          'data-route': shell.route,
          'data-m04-product-ui-finalized': 'true',
          'data-m04-synthetic-work-scenario-id': m04SyntheticWorkScenario.scenarioId,
          'data-product-behavior-implemented': 'false'
        },
        React.createElement(
          'div',
          { className: 'shell-stack' },
          React.createElement(
            'section',
            { className: 'previsit-hero', 'aria-labelledby': `${shell.screenId}-work-title` },
            React.createElement('p', { className: 'product-eyebrow' }, 'AURA Work'),
            React.createElement('h1', { id: `${shell.screenId}-work-title` }, screen?.title ?? shell.screenName),
            React.createElement(
              'p',
              { className: 'product-subtitle' },
              'Review synthetic task ownership, due-window pressure, SLA labels, workflow trace labels, and escalation context that connect PreVisit, FrontDesk, Rooming, NP review, and the Readiness Graph.'
            ),
            React.createElement(
              'p',
              { className: 'product-safe-note' },
              'Synthetic review mode: tasks are not created, assigned, escalated, completed, persisted, routed, audited, emitted as events, replayed, or written back.'
            ),
            React.createElement(ContextTiles, { screen: screenPanel, selectedTask })
          ),
          React.createElement(ProductFinalizationPath, { currentScreenId: shell.screenId }),
          React.createElement(TaskSelector, { selectedTaskKey, setSelectedTaskKey }),
          React.createElement(WorkQueuePanel, { selectedTask }),
          React.createElement(ScreenSpecificPanel, { screen: screenPanel, selectedTask }),
          React.createElement(StatePackPanel),
          React.createElement(WorkTechnicalDrawer, { shell }),
          React.createElement(DisabledWorkActions),
          React.createElement('p', { className: 'visually-hidden' }, 'Product behavior is not implemented')
        )
      )
    )
  );
}
