'use client';

import React, { useMemo, useState } from 'react';

import {
  getM08SyntheticFrontDeskScreen,
  m08SyntheticFrontDeskScenario
} from '../src/m08-synthetic-frontdesk-slice.mjs';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

function routeNav(currentScreenId, runtimeRoutes) {
  return React.createElement(
    'nav',
    { className: 'shell-nav', 'aria-label': 'M08 FrontDesk vertical slice navigation' },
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
    { className: 'previsit-panel', 'aria-label': 'Source-specified M08 FrontDesk detail' },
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
    'safetyBoundary: API calls=false / identity verification=false / consent capture=false / eligibility check=false / payment=false / patient messaging=false / audit persistence=false / workflow routing=false / writeback=false / product behavior=false'
  ];

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'frontdesk-source-trace-title' },
    React.createElement('p', { className: 'shell-trace' }, 'source references are metadata only'),
    React.createElement('h2', { id: 'frontdesk-source-trace-title' }, 'FrontDesk source trace and safety boundary'),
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
    ['Selected arrival', selectedVisit.visitLabel],
    ['Arrival window', selectedVisit.arrivalWindowLabel],
    ['Screen role', screenPanel?.roleLabel ?? 'arrival readiness labels only'],
    ['Audit', 'not_persisted']
  ];

  return React.createElement(
    'div',
    { className: 'previsit-context-grid product-context-grid', 'aria-label': 'Synthetic FrontDesk context' },
    tiles.map(([label, value]) => React.createElement('div', { key: label }, React.createElement('span', null, label), React.createElement('strong', null, value)))
  );
}

function ArrivalSelector({ selectedVisitKey, setSelectedVisitKey }) {
  return React.createElement(
    'section',
    { className: 'previsit-visit-strip', 'aria-label': 'Synthetic arrival selector' },
    m08SyntheticFrontDeskScenario.visitRows.map((visit) =>
      React.createElement(
        'button',
        {
          'aria-pressed': selectedVisitKey === visit.visitKey,
          className: selectedVisitKey === visit.visitKey ? 'previsit-visit-card is-selected' : 'previsit-visit-card',
          key: visit.visitKey,
          onClick: () => setSelectedVisitKey(visit.visitKey),
          type: 'button'
        },
        React.createElement('span', null, visit.arrivalWindowLabel),
        React.createElement('strong', null, visit.visitLabel),
        React.createElement('em', null, visit.visitTypeLabel),
        React.createElement('small', null, `${visit.ownerLabel} / ${visit.readinessLabel}`)
      )
    )
  );
}

function ArrivalReadinessPanel({ selectedVisit }) {
  const rows = [
    ['Identity', selectedVisit.identityStatusLabel],
    ['Consent', selectedVisit.consentStatusLabel],
    ['Eligibility', selectedVisit.eligibilityStatusLabel],
    ['Estimate', selectedVisit.estimateStatusLabel],
    ['Exception', selectedVisit.exceptionLabel],
    ['Source', selectedVisit.sourceStatusLabel]
  ];

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'frontdesk-readiness-title' },
    React.createElement('p', { className: 'shell-trace' }, 'arrival readiness / labels only'),
    React.createElement('h2', { id: 'frontdesk-readiness-title' }, 'Synthetic arrival readiness'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      rows.map(([label, value]) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: label },
          React.createElement('span', null, label),
          React.createElement('strong', null, value),
          React.createElement('em', null, 'source_metadata_only / human_review_required')
        )
      )
    )
  );
}

function ScreenSpecificPanel({ screenPanel, selectedVisit }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'frontdesk-screen-panel-title' },
    React.createElement('p', { className: 'shell-trace' }, screenPanel?.roleLabel ?? 'source-backed labels only'),
    React.createElement('h2', { id: 'frontdesk-screen-panel-title' }, screenPanel?.title ?? 'FrontDesk workflow view'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      (screenPanel?.rows ?? []).map((row) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: row },
          React.createElement('h3', null, row),
          React.createElement('p', null, `${selectedVisit.sourceStatusLabel} / ${selectedVisit.exceptionLabel}`)
        )
      )
    )
  );
}

function StatePackPanel() {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'frontdesk-state-pack-title' },
    React.createElement('p', { className: 'shell-trace' }, 'PHI-safe state coverage'),
    React.createElement('h2', { id: 'frontdesk-state-pack-title' }, 'Arrival state coverage'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      m08SyntheticFrontDeskScenario.statePack.map((state) =>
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
    { className: 'previsit-action-rail', 'aria-label': 'Disabled FrontDesk actions' },
    React.createElement('h2', null, 'Disabled FrontDesk actions'),
    m08SyntheticFrontDeskScenario.disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

export function M08FrontDeskVerticalSliceClient({ runtimeRoutes, shell }) {
  const screen = getM08SyntheticFrontDeskScreen(shell.screenId);
  const screenPanel = m08SyntheticFrontDeskScenario.screenPanels[shell.screenId];
  const [selectedVisitKey, setSelectedVisitKey] = useState(m08SyntheticFrontDeskScenario.visitRows[0].visitKey);
  const selectedVisit = useMemo(
    () => m08SyntheticFrontDeskScenario.visitRows.find((visit) => visit.visitKey === selectedVisitKey) ?? m08SyntheticFrontDeskScenario.visitRows[0],
    [selectedVisitKey]
  );

  return React.createElement(
    'div',
    { className: 'shell-page previsit-slice-page m08-frontdesk-product-page' },
    React.createElement(
      'header',
      { className: 'shell-topbar' },
      React.createElement('div', { className: 'shell-brand' }, React.createElement('strong', null, 'AURA ClinicOS'), React.createElement('span', null, 'M08 FrontDesk synthetic vertical slice')),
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
          'aria-label': `${shell.screenName} synthetic FrontDesk product surface`,
          'data-module-id': shell.moduleId,
          'data-screen-id': shell.screenId,
          'data-route': shell.route,
          'data-m08-product-ui-finalized': 'true',
          'data-m08-synthetic-frontdesk-scenario-id': m08SyntheticFrontDeskScenario.scenarioId,
          'data-product-behavior-implemented': 'false'
        },
        React.createElement(
          'div',
          { className: 'shell-stack' },
          React.createElement(
            'section',
            { className: 'previsit-hero', 'aria-labelledby': `${shell.screenId}-frontdesk-title` },
            React.createElement('p', { className: 'product-eyebrow' }, 'AURA FrontDesk'),
            React.createElement('h1', { id: `${shell.screenId}-frontdesk-title` }, screen?.title ?? shell.screenName),
            React.createElement(
              'p',
              { className: 'product-subtitle' },
              'Manage synthetic arrival readiness across identity, consent, eligibility, estimate preparation, check-in pressure, and front-desk exceptions before the visit starts.'
            ),
            React.createElement(
              'p',
              { className: 'product-safe-note' },
              'Synthetic review mode: identity verification, consent capture, eligibility calls, payment, patient messages, check-in completion, audit persistence, and writeback remain disabled.'
            ),
            React.createElement(ContextTiles, { screenPanel, selectedVisit })
          ),
          React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: selectedVisit.visitLabel }),
          React.createElement(ArrivalSelector, { selectedVisitKey, setSelectedVisitKey }),
          React.createElement(ArrivalReadinessPanel, { selectedVisit }),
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
