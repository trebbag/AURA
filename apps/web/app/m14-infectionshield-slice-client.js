'use client';

import React, { useMemo, useState } from 'react';

import {
  getM14SyntheticInfectionShieldScreen,
  m14SyntheticInfectionShieldScenario,
  m14SyntheticInfectionShieldScreens
} from '../src/m14-synthetic-infectionshield-slice.mjs';

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'shell-nav', 'aria-label': 'M14 InfectionShield safety route navigation' },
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

function SafetyLoopRail({ currentScreenId }) {
  return React.createElement(
    'section',
    {
      className: 'workflow-rail infectionshield-loop-rail',
      'aria-labelledby': `${currentScreenId}-infectionshield-loop-title`,
      'data-infectionshield-route-count': String(m14SyntheticInfectionShieldScenario.routeCount),
      'data-connected-clinic-day-route-count': String(m14SyntheticInfectionShieldScenario.connectedClinicDayRouteCount),
      'data-product-behavior-implemented': 'false'
    },
    React.createElement(
      'div',
      { className: 'workflow-rail-header' },
      React.createElement(
        'div',
        null,
        React.createElement('p', { className: 'product-eyebrow' }, 'InfectionShield safety loop'),
        React.createElement('h2', { id: `${currentScreenId}-infectionshield-loop-title` }, 'Room, PPE, cleaning, exposure, and equipment readiness')
      ),
      React.createElement('p', { className: 'workflow-rail-context' }, 'Connected to 40-route clinic-day workflow / safety actions disabled')
    ),
    React.createElement(
      'ol',
      { className: 'clinic-day-phase-stepper', 'aria-label': 'M14 safety screens' },
      m14SyntheticInfectionShieldScreens.map((screen, index) =>
        React.createElement(
          'li',
          {
            className: screen.screenId === currentScreenId ? 'workflow-phase is-active' : 'workflow-phase',
            key: screen.screenId
          },
          React.createElement('span', null, screen.screenId),
          React.createElement('strong', null, screen.eyebrow),
          React.createElement('em', null, screen.screenId === currentScreenId ? 'Current safety surface' : `${index + 1} of 5`)
        )
      )
    ),
    React.createElement(
      'details',
      { className: 'workflow-route-drawer' },
      React.createElement('summary', null, 'View all 5 InfectionShield safety screens'),
      React.createElement(
        'div',
        { className: 'clinic-day-route-grid', 'aria-label': 'Five source-backed InfectionShield routes' },
        m14SyntheticInfectionShieldScreens.map((screen, index) =>
          React.createElement(
            'a',
            {
              'aria-current': screen.screenId === currentScreenId ? 'page' : undefined,
              className: screen.screenId === currentScreenId ? 'workflow-route-link is-active' : 'workflow-route-link',
              href: screen.route,
              key: screen.screenId
            },
            React.createElement('span', null, `${index + 1}. M14`),
            React.createElement('strong', null, screen.title),
            React.createElement('em', null, screen.eyebrow)
          )
        )
      )
    ),
    React.createElement(
      'p',
      { className: 'workflow-boundary-note' },
      'Synthetic safety review mode. Links change the browser view only; no screening, room release, cleaning verification, exposure reconstruction, patient instruction, or policy override executes.'
    )
  );
}

function ContextSelector({ selectedContextKey, setSelectedContextKey }) {
  return React.createElement(
    'section',
    { className: 'previsit-visit-strip infectionshield-context-strip', 'aria-label': 'Synthetic safety context selector' },
    m14SyntheticInfectionShieldScenario.safetyContexts.map((context) =>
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
        React.createElement('em', null, context.zoneLabel),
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
    { className: 'previsit-context-grid product-context-grid', 'aria-label': 'Synthetic InfectionShield context' },
    tiles.map(([label, value]) =>
      React.createElement('div', { key: label }, React.createElement('span', null, label), React.createElement('strong', null, value))
    )
  );
}

function SafetyBoard({ screen, selectedContext }) {
  const rows = [
    ...screen.surfaceRows,
    `${selectedContext.sourceLabel} / ${selectedContext.evidenceLabel}`,
    `${selectedContext.blockerLabel} / ${selectedContext.dueWindowLabel}`
  ];

  return React.createElement(
    'section',
    { className: 'previsit-panel infectionshield-workbench', 'aria-labelledby': `${screen.screenId}-safety-board-title` },
    React.createElement('p', { className: 'shell-trace' }, screen.boardLabel),
    React.createElement('h2', { id: `${screen.screenId}-safety-board-title` }, screen.title),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid infectionshield-board-grid' },
      rows.map((row, index) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card infectionshield-board-card', key: row },
          React.createElement('span', null, `Safety item ${index + 1}`),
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
    { className: 'previsit-action-rail infectionshield-disabled-actions', 'aria-label': 'Disabled InfectionShield actions' },
    React.createElement('h2', null, 'Disabled safety actions'),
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
    'safety boundary: no infection-risk screening / no direct-rooming decision / no room release / no cleaning verification / no exposure reconstruction / no patient instruction / no policy override / product behavior=false'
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
        React.createElement('h2', { id: `${shell.screenId}-source-trace-title` }, 'InfectionShield source trace and safety boundary'),
        React.createElement('ul', { className: 'shell-list' }, rows.map((row) => React.createElement('li', { key: row }, row)))
      ),
      React.createElement(
        'section',
        { className: 'previsit-panel', 'aria-labelledby': `${shell.screenId}-guardrails-title` },
        React.createElement('p', { className: 'shell-trace' }, 'guardrails kept disabled'),
        React.createElement('h2', { id: `${shell.screenId}-guardrails-title` }, 'Future implementation blockers'),
        React.createElement(
          'ul',
          { className: 'shell-list' },
          shell.detailBlueprint.guardrails.map((guardrail) => React.createElement('li', { key: guardrail }, guardrail))
        )
      )
    )
  );
}

export function M14InfectionShieldSliceClient({ runtimeRoutes, shell }) {
  const screen = getM14SyntheticInfectionShieldScreen(shell.screenId);
  const [selectedContextKey, setSelectedContextKey] = useState(m14SyntheticInfectionShieldScenario.safetyContexts[0].contextKey);
  const selectedContext = useMemo(
    () =>
      m14SyntheticInfectionShieldScenario.safetyContexts.find((context) => context.contextKey === selectedContextKey) ??
      m14SyntheticInfectionShieldScenario.safetyContexts[0],
    [selectedContextKey]
  );

  if (!screen) {
    return React.createElement('div', { className: 'shell-page' }, React.createElement('p', null, 'Product behavior is not implemented.'));
  }

  return React.createElement(
    'div',
    { className: 'shell-page previsit-slice-page infectionshield-slice-page' },
    React.createElement(
      'header',
      { className: 'shell-topbar' },
      React.createElement('div', { className: 'shell-brand' }, React.createElement('strong', null, 'AURA ClinicOS'), React.createElement('span', null, 'InfectionShield synthetic safety surface')),
      React.createElement('div', { className: 'shell-trace' }, 'Synthetic review mode')
    ),
    React.createElement(
      'div',
      { className: 'shell-layout' },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(
        'main',
        {
          className: 'shell-main previsit-main infectionshield-main',
          'aria-label': `${shell.screenName} synthetic InfectionShield surface`,
          'data-module-id': shell.moduleId,
          'data-screen-id': shell.screenId,
          'data-route': shell.route,
          'data-infectionshield-scenario-id': m14SyntheticInfectionShieldScenario.scenarioId,
          'data-infectionshield-route-count': String(m14SyntheticInfectionShieldScenario.routeCount),
          'data-connected-clinic-day-route-count': String(m14SyntheticInfectionShieldScenario.connectedClinicDayRouteCount),
          'data-product-behavior-implemented': 'false'
        },
        React.createElement(
          'div',
          { className: 'shell-stack' },
          React.createElement(
            'section',
            { className: 'previsit-hero infectionshield-hero', 'aria-labelledby': `${shell.screenId}-infectionshield-title` },
            React.createElement('p', { className: 'product-eyebrow' }, screen.eyebrow),
            React.createElement('h1', { id: `${shell.screenId}-infectionshield-title` }, screen.title),
            React.createElement('p', { className: 'product-subtitle' }, screen.subtitle),
            React.createElement(
              'p',
              { className: 'product-safe-note' },
              'Synthetic safety review only: screening, direct-rooming, room release, cleaning verification, PPE confirmation, exposure reconstruction, patient instructions, and infection-control policy overrides remain disabled.'
            ),
            React.createElement(MetricTiles, { screen, selectedContext })
          ),
          React.createElement(SafetyLoopRail, { currentScreenId: shell.screenId }),
          React.createElement(ContextSelector, { selectedContextKey, setSelectedContextKey }),
          React.createElement(SafetyBoard, { screen, selectedContext }),
          React.createElement(StatePack, { shell }),
          React.createElement(DisabledActions, { screen }),
          React.createElement(SourceTraceDrawer, { shell }),
          React.createElement('p', { className: 'visually-hidden' }, 'Product behavior is not implemented')
        )
      )
    )
  );
}
