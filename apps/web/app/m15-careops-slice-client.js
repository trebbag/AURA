'use client';

import React, { useMemo, useState } from 'react';

import {
  getM15SyntheticCareOpsScreen,
  m15SyntheticCareOpsScenario,
  m15SyntheticCareOpsScreens
} from '../src/m15-synthetic-careops-slice.mjs';

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'shell-nav', 'aria-label': 'M15 CareOps continuity route navigation' },
    runtimeRoutes.map((route) =>
      React.createElement(
        'a',
        {
          href: route.route,
          key: route.screenId,
          'aria-current': route.screenId === currentScreenId ? 'page' : undefined
        },
        route.screenName
      )
    )
  );
}

function CareOpsRail({ currentScreenId }) {
  return React.createElement(
    'section',
    {
      className: 'workflow-rail careops-loop-rail',
      'aria-labelledby': `${currentScreenId}-careops-loop-title`,
      'data-careops-route-count': String(m15SyntheticCareOpsScenario.routeCount),
      'data-connected-clinic-day-route-count': String(m15SyntheticCareOpsScenario.connectedClinicDayRouteCount),
      'data-combined-continuity-route-count': String(m15SyntheticCareOpsScenario.combinedContinuityRouteCount),
      'data-product-behavior-implemented': 'false'
    },
    React.createElement(
      'div',
      { className: 'workflow-rail-header' },
      React.createElement(
        'div',
        null,
        React.createElement('p', { className: 'product-eyebrow' }, 'CareOps continuity loop'),
        React.createElement('h2', { id: `${currentScreenId}-careops-loop-title` }, 'Opportunity, transition, enrollment, device, and draft plan readiness')
      ),
      React.createElement('p', { className: 'workflow-rail-context' }, 'Connected to 40-route clinic-day workflow / 45-route synthetic continuity')
    ),
    React.createElement(
      'ol',
      { className: 'clinic-day-phase-stepper', 'aria-label': 'M15 CareOps screens' },
      m15SyntheticCareOpsScreens.map((screen, index) =>
        React.createElement(
          'li',
          {
            className: screen.screenId === currentScreenId ? 'workflow-phase is-active' : 'workflow-phase',
            key: screen.screenId
          },
          React.createElement('span', null, screen.screenId),
          React.createElement('strong', null, screen.eyebrow),
          React.createElement('em', null, screen.screenId === currentScreenId ? 'Current CareOps surface' : `${index + 1} of 5`)
        )
      )
    ),
    React.createElement(
      'details',
      { className: 'workflow-route-drawer' },
      React.createElement('summary', null, 'View all 5 CareOps continuity screens'),
      React.createElement(
        'div',
        { className: 'clinic-day-route-grid', 'aria-label': 'Five source-backed CareOps routes' },
        m15SyntheticCareOpsScreens.map((screen, index) =>
          React.createElement(
            'a',
            {
              'aria-current': screen.screenId === currentScreenId ? 'page' : undefined,
              className: screen.screenId === currentScreenId ? 'workflow-route-link is-active' : 'workflow-route-link',
              href: screen.route,
              key: screen.screenId
            },
            React.createElement('span', null, `${index + 1}. M15`),
            React.createElement('strong', null, screen.title),
            React.createElement('em', null, screen.eyebrow)
          )
        )
      )
    ),
    React.createElement(
      'p',
      { className: 'workflow-boundary-note' },
      'Synthetic continuity review mode. Links change the browser view only; no eligibility detection, enrollment, consent capture, care-plan approval, monthly tracking, billing readiness, outreach, or task routing executes.'
    )
  );
}

function ContextSelector({ selectedContextKey, setSelectedContextKey }) {
  return React.createElement(
    'section',
    { className: 'previsit-visit-strip careops-context-strip', 'aria-label': 'Synthetic CareOps context selector' },
    m15SyntheticCareOpsScenario.contexts.map((context) =>
      React.createElement(
        'button',
        {
          'aria-pressed': selectedContextKey === context.contextKey,
          className: selectedContextKey === context.contextKey ? 'previsit-visit-card is-selected' : 'previsit-visit-card',
          key: context.contextKey,
          onClick: () => setSelectedContextKey(context.contextKey),
          type: 'button'
        },
        React.createElement('span', null, context.dueWindowLabel),
        React.createElement('strong', null, context.contextLabel),
        React.createElement('em', null, context.opportunityLabel),
        React.createElement('small', null, `${context.ownerLabel} / ${context.readinessLabel}`)
      )
    )
  );
}

function MetricTiles({ selectedContext, screen }) {
  const tiles = [
    ['Selected context', selectedContext.contextLabel],
    [screen.primaryMetric, selectedContext.blockerLabel],
    ['Owner', selectedContext.ownerLabel],
    ['Audit', selectedContext.auditRef]
  ];

  return React.createElement(
    'div',
    { className: 'previsit-context-grid product-context-grid', 'aria-label': 'Synthetic CareOps context' },
    tiles.map(([label, value]) =>
      React.createElement('div', { key: label }, React.createElement('span', null, label), React.createElement('strong', null, value))
    )
  );
}

function CareOpsBoard({ screen, selectedContext }) {
  const rows = [
    ...screen.surfaceRows,
    `${selectedContext.sourceLabel} / ${selectedContext.sourceVisitLabel}`,
    `${selectedContext.blockerLabel} / ${selectedContext.dueWindowLabel}`
  ];

  return React.createElement(
    'section',
    { className: 'previsit-panel careops-workbench', 'aria-labelledby': `${screen.screenId}-careops-board-title` },
    React.createElement('p', { className: 'shell-trace' }, screen.boardLabel),
    React.createElement('h2', { id: `${screen.screenId}-careops-board-title` }, screen.title),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid careops-board-grid' },
      rows.map((row, index) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card careops-board-card', key: row },
          React.createElement('span', null, `CareOps item ${index + 1}`),
          React.createElement('strong', null, row),
          React.createElement('em', null, 'source_metadata_only / human_review_required')
        )
      )
    )
  );
}

function DisabledActions({ screen }) {
  return React.createElement(
    'section',
    { className: 'previsit-action-rail careops-disabled-actions', 'aria-label': 'Disabled CareOps actions' },
    React.createElement('h2', null, 'Disabled CareOps actions'),
    screen.disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

function StatePack({ shell }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': `${shell.screenId}-state-pack-title` },
    React.createElement('p', { className: 'shell-trace' }, 'required states / non-executable'),
    React.createElement('h2', { id: `${shell.screenId}-state-pack-title` }, 'Safe degraded states'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      shell.states.map((state) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: state.stateKey },
          React.createElement('span', null, state.stateKey),
          React.createElement('strong', null, shell.detailBlueprint.stateBehavior[state.stateKey]),
          React.createElement('em', null, 'PHI-safe label only')
        )
      )
    )
  );
}

function SourceTraceDrawer({ shell }) {
  const rows = [
    `operations: ${shell.sourceTrace.operationIds.slice(0, 5).join(' / ')}`,
    `events: ${shell.sourceTrace.eventNames.slice(0, 5).join(' / ')}`,
    `database metadata: ${shell.sourceTrace.databaseObjects.slice(0, 5).join(' / ')}`,
    `tests: ${shell.sourceTrace.testRefs.slice(0, 5).join(' / ')}`,
    'guardrails: no eligibility detection / no enrollment / no consent capture / no care-plan approval / no monthly tracking / no billing readiness / no patient outreach / product behavior=false'
  ];

  return React.createElement(
    'details',
    { className: 'product-technical-drawer' },
    React.createElement('summary', null, 'Source trace and implementation controls'),
    React.createElement(
      'div',
      { className: 'product-technical-stack' },
      React.createElement(
        'section',
        { className: 'previsit-panel', 'aria-labelledby': `${shell.screenId}-source-trace-title` },
        React.createElement('p', { className: 'shell-trace' }, 'source references are metadata only'),
        React.createElement('h2', { id: `${shell.screenId}-source-trace-title` }, 'CareOps source trace and safety boundary'),
        React.createElement('ul', { className: 'shell-list' }, rows.map((row) => React.createElement('li', { key: row }, row)))
      )
    )
  );
}

export function M15CareOpsSliceClient({ runtimeRoutes, shell }) {
  const screen = getM15SyntheticCareOpsScreen(shell.screenId);
  const [selectedContextKey, setSelectedContextKey] = useState(m15SyntheticCareOpsScenario.contexts[0].contextKey);
  const selectedContext = useMemo(
    () => m15SyntheticCareOpsScenario.contexts.find((context) => context.contextKey === selectedContextKey) ?? m15SyntheticCareOpsScenario.contexts[0],
    [selectedContextKey]
  );

  if (!screen) {
    return React.createElement('div', { className: 'shell-page' }, React.createElement('p', null, 'Product behavior is not implemented.'));
  }

  return React.createElement(
    'div',
    { className: 'shell-page previsit-slice-page careops-slice-page' },
    React.createElement(
      'header',
      { className: 'shell-topbar' },
      React.createElement('div', { className: 'shell-brand' }, React.createElement('strong', null, 'AURA ClinicOS'), React.createElement('span', null, 'CareOps synthetic continuity surface')),
      React.createElement('div', { className: 'shell-trace' }, 'Synthetic review mode')
    ),
    React.createElement(
      'div',
      { className: 'shell-layout' },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(
        'main',
        {
          className: 'shell-main previsit-main careops-main',
          'aria-label': `${shell.screenName} synthetic CareOps surface`,
          'data-module-id': shell.moduleId,
          'data-screen-id': shell.screenId,
          'data-route': shell.route,
          'data-careops-scenario-id': m15SyntheticCareOpsScenario.scenarioId,
          'data-careops-route-count': String(m15SyntheticCareOpsScenario.routeCount),
          'data-connected-clinic-day-route-count': String(m15SyntheticCareOpsScenario.connectedClinicDayRouteCount),
          'data-combined-continuity-route-count': String(m15SyntheticCareOpsScenario.combinedContinuityRouteCount),
          'data-product-behavior-implemented': 'false'
        },
        React.createElement(
          'div',
          { className: 'shell-stack' },
          React.createElement(
            'section',
            { className: 'previsit-hero careops-hero', 'aria-labelledby': `${shell.screenId}-careops-title` },
            React.createElement('p', { className: 'product-eyebrow' }, screen.eyebrow),
            React.createElement('h1', { id: `${shell.screenId}-careops-title` }, screen.title),
            React.createElement('p', { className: 'product-subtitle' }, screen.routeEmphasis),
            React.createElement(
              'p',
              { className: 'product-safe-note' },
              'Synthetic continuity review only. AURA shows source-linked CareOps readiness labels but does not determine eligibility, activate care programs, capture consent, approve care plans, track monthly activity, calculate billing readiness, send outreach, route tasks, or write back.'
            ),
            React.createElement(MetricTiles, { selectedContext, screen })
          ),
          React.createElement(CareOpsRail, { currentScreenId: shell.screenId }),
          React.createElement(ContextSelector, { selectedContextKey, setSelectedContextKey }),
          React.createElement(CareOpsBoard, { selectedContext, screen }),
          React.createElement(StatePack, { shell }),
          React.createElement(DisabledActions, { screen }),
          React.createElement(SourceTraceDrawer, { shell }),
          React.createElement('p', { className: 'visually-hidden' }, 'Product behavior is not implemented')
        )
      )
    )
  );
}
