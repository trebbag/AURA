'use client';

import React, { useMemo, useState } from 'react';

import {
  getNextClinicDayVerticalSliceScenario,
  getNextClinicDayVerticalSliceScreen
} from '../src/next-clinic-day-vertical-slices.mjs';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

function routeNav(currentScreenId, runtimeRoutes, scenario) {
  return React.createElement(
    'nav',
    { className: 'shell-nav', 'aria-label': `${scenario.title} vertical slice navigation` },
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
    { className: 'previsit-panel', 'aria-label': `Source-specified ${shell.moduleId} detail` },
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
        React.createElement('h2', null, 'State Behavior Source Map'),
        React.createElement(
          'ul',
          { className: 'shell-list' },
          Object.entries(detailBlueprint.stateBehavior ?? {}).map(([stateKey, behavior]) => React.createElement('li', { key: stateKey }, `${stateKey}: ${behavior}`))
        )
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Guardrails Kept Disabled'),
        React.createElement('ul', { className: 'shell-list' }, detailBlueprint.guardrails.map((guardrail) => React.createElement('li', { key: guardrail }, guardrail)))
      )
    )
  );
}

function SourceTrace({ shell, scenario }) {
  const rows = [
    `operations: ${shell.sourceTrace.operationIds.slice(0, 4).join(' / ')}`,
    `events: ${shell.sourceTrace.eventNames.slice(0, 4).join(' / ')}`,
    `tests: ${shell.sourceTrace.testRefs.slice(0, 4).join(' / ')}`,
    `safetyBoundary: ${scenario.moduleId} API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / writeback=false / product behavior=false`
  ];

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': `${shell.screenId}-source-trace-title` },
    React.createElement('p', { className: 'shell-trace' }, 'source references are metadata only'),
    React.createElement('h2', { id: `${shell.screenId}-source-trace-title` }, `${scenario.title} source trace and safety boundary`),
    React.createElement('ul', { className: 'shell-list' }, rows.map((row) => React.createElement('li', { key: row }, row)))
  );
}

function TechnicalDrawer({ shell, scenario }) {
  return React.createElement(
    'details',
    { className: 'product-technical-drawer' },
    React.createElement('summary', null, 'Source trace and implementation controls'),
    React.createElement(
      'div',
      { className: 'product-technical-stack' },
      React.createElement(SourceTrace, { shell, scenario }),
      React.createElement(SourceDetail, { shell })
    )
  );
}

function ContextTiles({ scenario, screenPanel, selectedVisit }) {
  const tiles = [
    ['Selected visit', selectedVisit.visitLabel],
    ['Due window', selectedVisit.dueWindowLabel],
    ['Screen role', screenPanel?.roleLabel ?? scenario.moduleFocus],
    ['Audit', 'not_persisted']
  ];

  return React.createElement(
    'div',
    { className: 'previsit-context-grid product-context-grid', 'aria-label': `Synthetic ${scenario.moduleId} context` },
    tiles.map(([label, value]) => React.createElement('div', { key: label }, React.createElement('span', null, label), React.createElement('strong', null, value)))
  );
}

function VisitSelector({ scenario, selectedVisitKey, setSelectedVisitKey }) {
  return React.createElement(
    'section',
    { className: 'previsit-visit-strip', 'aria-label': `Synthetic ${scenario.moduleId} visit selector` },
    scenario.visitRows.map((visit) =>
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
        React.createElement('em', null, visit.visitTypeLabel),
        React.createElement('small', null, `${visit.ownerLabel} / ${visit.readinessLabel}`)
      )
    )
  );
}

function WorkbenchPanel({ scenario, screenPanel, selectedVisit }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel clinic-day-workbench', 'aria-labelledby': `${scenario.moduleId}-workbench-title` },
    React.createElement('p', { className: 'shell-trace' }, screenPanel?.roleLabel ?? scenario.moduleFocus),
    React.createElement('h2', { id: `${scenario.moduleId}-workbench-title` }, screenPanel?.title ?? scenario.title),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      (screenPanel?.rows ?? []).map((row, index) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: row },
          React.createElement('span', null, `Readiness item ${index + 1}`),
          React.createElement('strong', null, row),
          React.createElement('em', null, `${selectedVisit.sourceStatusLabel} / ${selectedVisit.priorityLabel}`)
        )
      )
    )
  );
}

function StatePackPanel({ scenario }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': `${scenario.moduleId}-state-pack-title` },
    React.createElement('p', { className: 'shell-trace' }, 'PHI-safe state coverage'),
    React.createElement('h2', { id: `${scenario.moduleId}-state-pack-title` }, `${scenario.title} state coverage`),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      scenario.statePack.map((state) =>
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

function DisabledActions({ scenario }) {
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': `Disabled ${scenario.moduleId} actions` },
    React.createElement('h2', null, `Disabled ${scenario.moduleId} actions`),
    scenario.disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

export function NextClinicDayVerticalSliceClient({ runtimeRoutes, shell }) {
  const scenario = getNextClinicDayVerticalSliceScenario(shell.moduleId);
  const screen = getNextClinicDayVerticalSliceScreen(shell.moduleId, shell.screenId);
  const [selectedVisitKey, setSelectedVisitKey] = useState(scenario?.visitRows[0]?.visitKey ?? '');
  const selectedVisit = useMemo(
    () => scenario?.visitRows.find((visit) => visit.visitKey === selectedVisitKey) ?? scenario?.visitRows[0],
    [scenario, selectedVisitKey]
  );
  const screenPanel = scenario?.screenPanels[shell.screenId];

  if (!scenario || !screen || !selectedVisit) {
    return React.createElement('div', { className: 'shell-page' }, React.createElement('p', null, 'Product behavior is not implemented.'));
  }

  return React.createElement(
    'div',
    { className: 'shell-page previsit-slice-page clinic-day-page next-clinic-day-product-page' },
    React.createElement(
      'header',
      { className: 'shell-topbar' },
      React.createElement('div', { className: 'shell-brand' }, React.createElement('strong', null, 'AURA ClinicOS'), React.createElement('span', null, `${scenario.title} synthetic vertical slice`)),
      React.createElement('div', { className: 'shell-trace' }, 'Synthetic review mode')
    ),
    React.createElement(
      'div',
      { className: 'shell-layout' },
      routeNav(shell.screenId, runtimeRoutes, scenario),
      React.createElement(
        'main',
        {
          className: 'shell-main previsit-main clinic-day-main',
          'aria-label': `${shell.screenName} synthetic product surface`,
          'data-module-id': shell.moduleId,
          'data-screen-id': shell.screenId,
          'data-route': shell.route,
          [scenario.productMarker]: 'true',
          'data-next-clinic-day-vertical-slice-id': scenario.scenarioId,
          'data-product-behavior-implemented': 'false'
        },
        React.createElement(
          'div',
          { className: 'shell-stack' },
          React.createElement(
            'section',
            { className: 'previsit-hero clinic-day-hero', 'aria-labelledby': `${shell.screenId}-next-vertical-title` },
            React.createElement('p', { className: 'product-eyebrow' }, scenario.title),
            React.createElement('h1', { id: `${shell.screenId}-next-vertical-title` }, screen.title),
            React.createElement('p', { className: 'product-subtitle' }, scenario.moduleFocus),
            React.createElement(
              'p',
              { className: 'product-safe-note' },
              'Synthetic review mode only. Local selection is allowed; live systems, finalization, routing, writeback, audit persistence, and product behavior remain disabled.'
            ),
            React.createElement(ContextTiles, { scenario, screenPanel, selectedVisit })
          ),
          React.createElement(SyntheticClinicWorkflowRail, {
            currentRoute: shell.route,
            currentScreenId: shell.screenId,
            selectedVisitLabel: selectedVisit.visitLabel
          }),
          React.createElement(VisitSelector, { scenario, selectedVisitKey, setSelectedVisitKey }),
          React.createElement(WorkbenchPanel, { scenario, screenPanel, selectedVisit }),
          React.createElement(StatePackPanel, { scenario }),
          React.createElement(DisabledActions, { scenario }),
          React.createElement(TechnicalDrawer, { shell, scenario }),
          React.createElement('p', { className: 'visually-hidden' }, 'Product behavior is not implemented')
        )
      )
    )
  );
}
