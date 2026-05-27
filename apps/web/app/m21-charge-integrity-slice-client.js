'use client';

import React, { useMemo, useState } from 'react';

import {
  getM21SyntheticChargeIntegrityScreen,
  m21SyntheticChargeIntegrityScenario,
  m21SyntheticChargeIntegrityScreens
} from '../src/m21-synthetic-charge-integrity-slice.mjs';

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'shell-nav', 'aria-label': 'M21 Charge Integrity review route navigation' },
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

function ChargeIntegrityRail({ currentScreenId }) {
  return React.createElement(
    'section',
    {
      className: 'workflow-rail charge-integrity-loop-rail',
      'aria-labelledby': `${currentScreenId}-charge-integrity-loop-title`,
      'data-charge-integrity-route-count': String(m21SyntheticChargeIntegrityScenario.routeCount),
      'data-connected-continuity-route-count': String(m21SyntheticChargeIntegrityScenario.connectedContinuityRouteCount),
      'data-combined-revenue-route-count': String(m21SyntheticChargeIntegrityScenario.combinedRevenueRouteCount),
      'data-product-behavior-implemented': 'false'
    },
    React.createElement(
      'div',
      { className: 'workflow-rail-header' },
      React.createElement(
        'div',
        null,
        React.createElement('p', { className: 'product-eyebrow' }, 'Charge Integrity review loop'),
        React.createElement('h2', { id: `${currentScreenId}-charge-integrity-loop-title` }, 'Prebill, charge, documentation, risk evidence, and denial learning readiness')
      ),
      React.createElement('p', { className: 'workflow-rail-context' }, 'Connected to 45-route synthetic continuity / 50-route revenue review')
    ),
    React.createElement(
      'ol',
      { className: 'clinic-day-phase-stepper', 'aria-label': 'M21 Charge Integrity screens' },
      m21SyntheticChargeIntegrityScreens.map((screen, index) =>
        React.createElement(
          'li',
          {
            className: screen.screenId === currentScreenId ? 'workflow-phase is-active' : 'workflow-phase',
            key: screen.screenId
          },
          React.createElement('span', null, screen.screenId),
          React.createElement('strong', null, screen.eyebrow),
          React.createElement('em', null, screen.screenId === currentScreenId ? 'Current revenue review surface' : `${index + 1} of 5`)
        )
      )
    ),
    React.createElement(
      'details',
      { className: 'workflow-route-drawer' },
      React.createElement('summary', null, 'View all 5 Charge Integrity review screens'),
      React.createElement(
        'div',
        { className: 'clinic-day-route-grid', 'aria-label': 'Five source-backed Charge Integrity routes' },
        m21SyntheticChargeIntegrityScreens.map((screen, index) =>
          React.createElement(
            'a',
            {
              'aria-current': screen.screenId === currentScreenId ? 'page' : undefined,
              className: screen.screenId === currentScreenId ? 'workflow-route-link is-active' : 'workflow-route-link',
              href: screen.route,
              key: screen.screenId
            },
            React.createElement('span', null, `${index + 1}. M21`),
            React.createElement('strong', null, screen.title),
            React.createElement('em', null, screen.eyebrow)
          )
        )
      )
    ),
    React.createElement(
      'p',
      { className: 'workflow-boundary-note' },
      'Synthetic revenue review mode. Links change the browser view only; no claim scoring, charge creation, coding review completion, medical-necessity finalization, risk adjustment, denial automation, payer submission, collections pressure, or care denial executes.'
    )
  );
}

function ContextSelector({ selectedContextKey, setSelectedContextKey }) {
  return React.createElement(
    'section',
    { className: 'previsit-visit-strip charge-integrity-context-strip', 'aria-label': 'Synthetic Charge Integrity context selector' },
    m21SyntheticChargeIntegrityScenario.contexts.map((context) =>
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
        React.createElement('em', null, context.reviewLabel),
        React.createElement('small', null, `${context.ownerLabel} / ${context.readinessLabel}`)
      )
    )
  );
}

function MetricTiles({ selectedContext, screen }) {
  const tiles = [
    ['Selected review', selectedContext.contextLabel],
    [screen.primaryMetric, selectedContext.blockerLabel],
    ['Owner', selectedContext.ownerLabel],
    ['Audit', selectedContext.auditRef]
  ];

  return React.createElement(
    'div',
    { className: 'previsit-context-grid product-context-grid', 'aria-label': 'Synthetic Charge Integrity context' },
    tiles.map(([label, value]) =>
      React.createElement('div', { key: label }, React.createElement('span', null, label), React.createElement('strong', null, value))
    )
  );
}

function ChargeIntegrityBoard({ screen, selectedContext }) {
  const rows = [
    ...screen.surfaceRows,
    `${selectedContext.sourceLabel} / ${selectedContext.sourceVisitLabel}`,
    `${selectedContext.blockerLabel} / ${selectedContext.dueWindowLabel}`
  ];

  return React.createElement(
    'section',
    { className: 'previsit-panel charge-integrity-workbench', 'aria-labelledby': `${screen.screenId}-charge-integrity-board-title` },
    React.createElement('p', { className: 'shell-trace' }, screen.boardLabel),
    React.createElement('h2', { id: `${screen.screenId}-charge-integrity-board-title` }, screen.title),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid charge-integrity-board-grid' },
      rows.map((row, index) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card charge-integrity-board-card', key: row },
          React.createElement('span', null, `Revenue review item ${index + 1}`),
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
    { className: 'previsit-action-rail charge-integrity-disabled-actions', 'aria-label': 'Disabled Charge Integrity actions' },
    React.createElement('h2', null, 'Disabled Charge Integrity actions'),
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
    `Required Layout Zones: ${shell.detailBlueprint.requiredLayoutZones.join(' / ')}`,
    `View Model Fields: ${shell.detailBlueprint.viewModelFields.join(' / ')}`,
    `State Behavior Source Map: ${Object.keys(shell.detailBlueprint.stateBehavior).join(' / ')}`,
    'safetyBoundary: API calls disabled / event emission disabled / audit persistence disabled / RBAC enforcement disabled / workflow routing disabled / database access disabled / writeback disabled / product behavior=false',
    'guardrails: no claim scoring / no charge creation / no coding completion / no medical-necessity finalization / no risk adjustment / no claim submission / no payer submission / no collections pressure / product behavior=false'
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
        React.createElement('h2', { id: `${shell.screenId}-source-trace-title` }, 'Charge Integrity source trace and safety boundary'),
        React.createElement('ul', { className: 'shell-list' }, rows.map((row) => React.createElement('li', { key: row }, row)))
      )
    )
  );
}

export function M21ChargeIntegritySliceClient({ runtimeRoutes, shell }) {
  const screen = getM21SyntheticChargeIntegrityScreen(shell.screenId);
  const [selectedContextKey, setSelectedContextKey] = useState(m21SyntheticChargeIntegrityScenario.contexts[0].contextKey);
  const selectedContext = useMemo(
    () => m21SyntheticChargeIntegrityScenario.contexts.find((context) => context.contextKey === selectedContextKey) ?? m21SyntheticChargeIntegrityScenario.contexts[0],
    [selectedContextKey]
  );

  if (!screen) {
    return React.createElement('div', { className: 'shell-page' }, React.createElement('p', null, 'Product behavior is not implemented.'));
  }

  return React.createElement(
    'div',
    { className: 'shell-page previsit-slice-page charge-integrity-slice-page' },
    React.createElement(
      'header',
      { className: 'shell-topbar' },
      React.createElement('div', { className: 'shell-brand' }, React.createElement('strong', null, 'AURA ClinicOS'), React.createElement('span', null, 'Charge Integrity synthetic review surface')),
      React.createElement('div', { className: 'shell-trace' }, 'Synthetic review mode')
    ),
    React.createElement(
      'div',
      { className: 'shell-layout' },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(
        'main',
        {
          className: 'shell-main previsit-main charge-integrity-main',
          'aria-label': `${shell.screenName} synthetic Charge Integrity surface`,
          'data-module-id': shell.moduleId,
          'data-screen-id': shell.screenId,
          'data-route': shell.route,
          'data-charge-integrity-scenario-id': m21SyntheticChargeIntegrityScenario.scenarioId,
          'data-charge-integrity-route-count': String(m21SyntheticChargeIntegrityScenario.routeCount),
          'data-connected-continuity-route-count': String(m21SyntheticChargeIntegrityScenario.connectedContinuityRouteCount),
          'data-combined-revenue-route-count': String(m21SyntheticChargeIntegrityScenario.combinedRevenueRouteCount),
          'data-product-behavior-implemented': 'false'
        },
        React.createElement(
          'div',
          { className: 'shell-stack' },
          React.createElement(
            'section',
            { className: 'previsit-hero charge-integrity-hero', 'aria-labelledby': `${shell.screenId}-charge-integrity-title` },
            React.createElement('p', { className: 'product-eyebrow' }, screen.eyebrow),
            React.createElement('h1', { id: `${shell.screenId}-charge-integrity-title` }, screen.title),
            React.createElement('p', { className: 'product-subtitle' }, screen.routeEmphasis),
            React.createElement(
              'p',
              { className: 'product-safe-note' },
              'Synthetic revenue review only. AURA shows source-linked Charge Integrity labels but does not score claims, create charges, complete coding review, finalize medical necessity, perform risk adjustment, submit claims, pressure collections, deny care, or write back.'
            ),
            React.createElement(MetricTiles, { selectedContext, screen })
          ),
          React.createElement(ChargeIntegrityRail, { currentScreenId: shell.screenId }),
          React.createElement(ContextSelector, { selectedContextKey, setSelectedContextKey }),
          React.createElement(ChargeIntegrityBoard, { selectedContext, screen }),
          React.createElement(StatePack, { shell }),
          React.createElement(DisabledActions, { screen }),
          React.createElement(SourceTraceDrawer, { shell }),
          React.createElement('p', { className: 'visually-hidden' }, 'Product behavior is not implemented')
        )
      )
    )
  );
}
