'use client';

import React, { useMemo, useState } from 'react';

import {
  getM03ReadinessGraphScreen,
  m03ReadinessGraphVerticalScenario
} from '../src/m03-readiness-graph-vertical-slice.mjs';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

function routeNav(currentScreenId, runtimeRoutes) {
  return React.createElement(
    'nav',
    { className: 'shell-nav', 'aria-label': 'M03 Readiness Graph vertical slice navigation' },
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
    { className: 'previsit-panel', 'aria-label': 'Source-specified M03 Readiness Graph detail' },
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

function SourceTrace({ shell }) {
  const rows = [
    `operations: ${shell.sourceTrace.operationIds.slice(0, 4).join(' / ')}`,
    `events: ${shell.sourceTrace.eventNames.slice(0, 4).join(' / ')}`,
    `tests: ${shell.sourceTrace.testRefs.slice(0, 4).join(' / ')}`,
    'safetyBoundary: API calls=false / graph mutation=false / score calculation=false / readiness lock=false / blocker resolution=false / source validation=false / workflow routing=false / audit persistence=false / writeback=false / product behavior=false'
  ];

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'readiness-source-trace-title' },
    React.createElement('p', { className: 'shell-trace' }, 'source references are metadata only'),
    React.createElement('h2', { id: 'readiness-source-trace-title' }, 'Readiness Graph source trace and safety boundary'),
    React.createElement('ul', { className: 'shell-list' }, rows.map((row) => React.createElement('li', { key: row }, row)))
  );
}

function TechnicalDrawer({ shell }) {
  return React.createElement(
    'details',
    { className: 'product-technical-drawer' },
    React.createElement('summary', null, 'Source trace and implementation controls'),
    React.createElement(
      'div',
      { className: 'product-technical-stack' },
      React.createElement(SourceTrace, { shell }),
      React.createElement(SourceDetail, { shell })
    )
  );
}

function ContextTiles({ screenPanel, selectedVisit }) {
  const tiles = [
    ['Selected visit', selectedVisit.visitLabel],
    ['Readiness label', `${selectedVisit.readinessScoreLabel} / ${selectedVisit.readinessLabel}`],
    ['Screen role', screenPanel?.roleLabel ?? 'readiness labels only'],
    ['Audit', 'not_persisted']
  ];

  return React.createElement(
    'div',
    { className: 'previsit-context-grid product-context-grid', 'aria-label': 'Synthetic Readiness Graph context' },
    tiles.map(([label, value]) => React.createElement('div', { key: label }, React.createElement('span', null, label), React.createElement('strong', null, value)))
  );
}

function VisitSelector({ selectedVisitKey, setSelectedVisitKey }) {
  return React.createElement(
    'section',
    { className: 'previsit-visit-strip', 'aria-label': 'Synthetic readiness visit selector' },
    m03ReadinessGraphVerticalScenario.visitRows.map((visit) =>
      React.createElement(
        'button',
        {
          'aria-pressed': selectedVisitKey === visit.visitKey,
          className: selectedVisitKey === visit.visitKey ? 'previsit-visit-card is-selected' : 'previsit-visit-card',
          key: visit.visitKey,
          onClick: () => setSelectedVisitKey(visit.visitKey),
          type: 'button'
        },
        React.createElement('span', null, visit.dueWindowLabel),
        React.createElement('strong', null, visit.visitLabel),
        React.createElement('em', null, `${visit.readinessScoreLabel} / ${visit.readinessLabel}`),
        React.createElement('small', null, `${visit.ownerLabel} / ${visit.primaryBlockerLabel}`)
      )
    )
  );
}

function ReadinessGraphPanel({ selectedVisit }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'readiness-graph-panel-title' },
    React.createElement('p', { className: 'shell-trace' }, 'dependency graph labels / no graph mutation'),
    React.createElement('h2', { id: 'readiness-graph-panel-title' }, 'Synthetic readiness dependency spine'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      selectedVisit.dependencyLabels.map((label, index) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: label },
          React.createElement('span', null, `Dependency ${index + 1}`),
          React.createElement('strong', null, label),
          React.createElement('em', null, 'source_metadata_only / human_review_required')
        )
      )
    )
  );
}

function ScreenSpecificPanel({ screenPanel, selectedVisit }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'readiness-screen-panel-title' },
    React.createElement('p', { className: 'shell-trace' }, screenPanel?.roleLabel ?? 'source-backed labels only'),
    React.createElement('h2', { id: 'readiness-screen-panel-title' }, screenPanel?.title ?? 'Readiness Graph workflow view'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      (screenPanel?.rows ?? []).map((row) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: row },
          React.createElement('h3', null, row),
          React.createElement('p', null, `${selectedVisit.sourceStatusLabel} / ${selectedVisit.primaryBlockerLabel}`)
        )
      )
    )
  );
}

function StatePackPanel() {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'readiness-state-pack-title' },
    React.createElement('p', { className: 'shell-trace' }, 'PHI-safe state coverage'),
    React.createElement('h2', { id: 'readiness-state-pack-title' }, 'Graph state coverage'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      m03ReadinessGraphVerticalScenario.statePack.map((state) =>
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

function DisabledActions() {
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': 'Disabled Readiness Graph actions' },
    React.createElement('h2', null, 'Disabled Readiness Graph actions'),
    m03ReadinessGraphVerticalScenario.disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

export function M03ReadinessGraphVerticalSliceClient({ runtimeRoutes, shell }) {
  const screen = getM03ReadinessGraphScreen(shell.screenId);
  const screenPanel = m03ReadinessGraphVerticalScenario.screenPanels[shell.screenId];
  const [selectedVisitKey, setSelectedVisitKey] = useState(m03ReadinessGraphVerticalScenario.visitRows[0].visitKey);
  const selectedVisit = useMemo(
    () => m03ReadinessGraphVerticalScenario.visitRows.find((visit) => visit.visitKey === selectedVisitKey) ?? m03ReadinessGraphVerticalScenario.visitRows[0],
    [selectedVisitKey]
  );

  return React.createElement(
    'div',
    { className: 'shell-page previsit-slice-page m03-readiness-product-page' },
    React.createElement(
      'header',
      { className: 'shell-topbar' },
      React.createElement('div', { className: 'shell-brand' }, React.createElement('strong', null, 'AURA ClinicOS'), React.createElement('span', null, 'M03 Readiness Graph synthetic vertical slice')),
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
          'aria-label': `${shell.screenName} synthetic Readiness Graph product surface`,
          'data-module-id': shell.moduleId,
          'data-screen-id': shell.screenId,
          'data-route': shell.route,
          'data-m03-product-ui-finalized': 'true',
          'data-m03-readiness-graph-scenario-id': m03ReadinessGraphVerticalScenario.scenarioId,
          'data-product-behavior-implemented': 'false'
        },
        React.createElement(
          'div',
          { className: 'shell-stack' },
          React.createElement(
            'section',
            { className: 'previsit-hero', 'aria-labelledby': `${shell.screenId}-readiness-title` },
            React.createElement('p', { className: 'product-eyebrow' }, 'AURA Readiness Graph'),
            React.createElement('h1', { id: `${shell.screenId}-readiness-title` }, screen?.title ?? shell.screenName),
            React.createElement(
              'p',
              { className: 'product-subtitle' },
              'Review the synthetic readiness spine that connects PreVisit, FrontDesk, Rooming, NP Cockpit, and Work dependency labels before tomorrow’s clinic day.'
            ),
            React.createElement(
              'p',
              { className: 'product-safe-note' },
              'Synthetic review mode: readiness scores are labels only. Graph mutation, score calculation, stop logic, readiness locks, workflow routing, audit persistence, API calls, and writeback remain disabled.'
            ),
            React.createElement(ContextTiles, { screenPanel, selectedVisit })
          ),
          React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: selectedVisit.visitLabel }),
          React.createElement(VisitSelector, { selectedVisitKey, setSelectedVisitKey }),
          React.createElement(ReadinessGraphPanel, { selectedVisit }),
          React.createElement(ScreenSpecificPanel, { screenPanel, selectedVisit }),
          React.createElement(StatePackPanel),
          React.createElement(TechnicalDrawer, { shell }),
          React.createElement(DisabledActions),
          React.createElement('p', { className: 'visually-hidden' }, 'Product behavior is not implemented')
        )
      )
    )
  );
}
