'use client';

import React, { useMemo, useState } from 'react';

import {
  getM16SyntheticRoomingScreen,
  m16SyntheticRoomingWorkbench
} from '../src/m16-m17-synthetic-workflows.mjs';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

function routeNav(currentScreenId, runtimeRoutes) {
  return React.createElement(
    'nav',
    { className: 'shell-nav', 'aria-label': 'M16 Rooming workflow navigation' },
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

function ShellSourceDetail({ shell }) {
  const detailBlueprint = shell.detailBlueprint;
  if (!detailBlueprint) return null;

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-label': 'Source-specified rooming shell detail' },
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
          shell.states.map((state) => React.createElement('li', { key: state.stateKey }, `${state.stateKey}: ${detailBlueprint.stateBehavior[state.stateKey]}`))
        )
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Source Action Surface'),
        React.createElement('ul', { className: 'shell-list' }, shell.actionSurface.primaryActions.map((action) => React.createElement('li', { key: action }, `${action} disabled`)))
      )
    )
  );
}

function DisabledRoomingActions() {
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': 'Disabled rooming actions' },
    React.createElement('h2', null, 'Disabled rooming actions'),
    m16SyntheticRoomingWorkbench.disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

function RoomingSourceTrace({ shell }) {
  const rows = [
    `operations: ${shell.sourceTrace.operationIds.slice(0, 4).join(' / ')}`,
    `events: ${shell.sourceTrace.eventNames.slice(0, 4).join(' / ')}`,
    `tests: ${shell.sourceTrace.testRefs.slice(0, 4).join(' / ')}`,
    'safetyBoundary: API calls=false / vitals recording=false / screening=false / standing orders=false / telehealth pre-rooming=false / rooming completion=false / handoff finalization=false / event emission=false / database access=false / workflow routing=false / writeback=false / product behavior=false'
  ];

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'rooming-source-trace-title' },
    React.createElement('p', { className: 'shell-trace' }, 'source references are metadata only'),
    React.createElement('h2', { id: 'rooming-source-trace-title' }, 'Rooming source trace and safety boundary'),
    React.createElement('ul', { className: 'shell-list' }, rows.map((row) => React.createElement('li', { key: row }, row)))
  );
}

function RoomingTechnicalDrawer({ shell }) {
  return React.createElement(
    'details',
    { className: 'product-technical-drawer' },
    React.createElement('summary', null, 'Source trace and implementation controls'),
    React.createElement(
      'div',
      { className: 'product-technical-stack' },
      React.createElement(RoomingSourceTrace, { shell }),
      React.createElement(ShellSourceDetail, { shell })
    )
  );
}

export function M16RoomingWorkbenchClient({ runtimeRoutes, shell }) {
  const screen = getM16SyntheticRoomingScreen(shell.screenId);
  const [selectedVisitKey, setSelectedVisitKey] = useState(m16SyntheticRoomingWorkbench.visitRows[0].visitKey);
  const selectedVisit = useMemo(
    () => m16SyntheticRoomingWorkbench.visitRows.find((visit) => visit.visitKey === selectedVisitKey) ?? m16SyntheticRoomingWorkbench.visitRows[0],
    [selectedVisitKey]
  );

  return React.createElement(
    'div',
    { className: 'shell-page previsit-slice-page m16-rooming-workbench-page' },
    React.createElement(
      'header',
      { className: 'shell-topbar' },
      React.createElement('div', { className: 'shell-brand' }, React.createElement('strong', null, 'AURA ClinicOS'), React.createElement('span', null, 'M16 Rooming synthetic workbench')),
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
          'aria-label': `${shell.screenName} synthetic rooming workbench`,
          'data-module-id': shell.moduleId,
          'data-screen-id': shell.screenId,
          'data-route': shell.route,
          'data-workbench-id': m16SyntheticRoomingWorkbench.workbenchId,
          'data-product-behavior-implemented': 'false'
        },
        React.createElement(
          'div',
          { className: 'shell-stack' },
          React.createElement(
            'section',
            { className: 'previsit-hero', 'aria-labelledby': `${shell.screenId}-rooming-title` },
            React.createElement('p', { className: 'product-eyebrow' }, 'Rooming workbench'),
            React.createElement('h1', { id: `${shell.screenId}-rooming-title` }, screen?.title ?? shell.screenName),
            React.createElement(
              'p',
              { className: 'product-subtitle' },
              'Review the synthetic rooming handoff, prep status, and blocked items that carry forward from PreVisit. This is a read-only clinic workflow surface for stakeholder and design review.'
            ),
            React.createElement(
              'p',
              { className: 'product-safe-note' },
              'Synthetic review mode: Do not complete rooming. Rooming completion, vitals recording, screening, standing orders, red-flag triage, audit, API, and writeback actions remain disabled.'
            ),
            React.createElement(
              'div',
              { className: 'previsit-context-grid product-context-grid', 'aria-label': 'Synthetic rooming context' },
              React.createElement('div', null, React.createElement('span', null, 'Selected visit'), React.createElement('strong', null, selectedVisit.visitLabel)),
              React.createElement('div', null, React.createElement('span', null, 'Rooming status'), React.createElement('strong', null, screen?.summaryLabel ?? 'Synthetic rooming labels')),
              React.createElement('div', null, React.createElement('span', null, 'Readiness'), React.createElement('strong', null, selectedVisit.readinessLabel)),
              React.createElement('div', null, React.createElement('span', null, 'Audit'), React.createElement('strong', null, 'not_persisted'))
            )
          ),
          React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: selectedVisit.visitLabel }),
          React.createElement(
            'section',
            { className: 'previsit-visit-strip', 'aria-label': 'Synthetic rooming visit selector' },
            m16SyntheticRoomingWorkbench.visitRows.map((visit) =>
              React.createElement(
                'button',
                {
                  'aria-pressed': selectedVisitKey === visit.visitKey,
                  className: selectedVisitKey === visit.visitKey ? 'previsit-visit-card is-selected' : 'previsit-visit-card',
                  key: visit.visitKey,
                  onClick: () => setSelectedVisitKey(visit.visitKey),
                  type: 'button'
                },
                React.createElement('span', null, visit.handoffStatus),
                React.createElement('strong', null, visit.visitLabel),
                React.createElement('em', null, visit.visitTypeLabel),
                React.createElement('small', null, `${visit.ownerLabel} / ${visit.reviewRequirement}`)
              )
            )
          ),
          React.createElement(
            'section',
            { className: 'previsit-panel', 'aria-labelledby': `${shell.screenId}-rooming-panel-title` },
            React.createElement('p', { className: 'shell-trace' }, screen?.workbenchRole ?? 'rooming_preview'),
            React.createElement('h2', { id: `${shell.screenId}-rooming-panel-title` }, screen?.primaryPanelTitle ?? shell.screenName),
            React.createElement(
              'div',
              { className: 'previsit-handoff-grid' },
              (screen?.panelRows ?? []).map((row) =>
                React.createElement('article', { className: 'previsit-handoff-section', key: row }, React.createElement('h3', null, row), React.createElement('p', null, 'source_metadata_only / human_review_required'))
              )
            )
          ),
          React.createElement(
            'section',
            { className: 'previsit-panel', 'aria-labelledby': 'rooming-sections-title' },
            React.createElement('p', { className: 'shell-trace' }, 'rooming readiness sections / labels only'),
            React.createElement('h2', { id: 'rooming-sections-title' }, 'Synthetic rooming workbench sections'),
            React.createElement(
              'div',
              { className: 'previsit-source-grid' },
              m16SyntheticRoomingWorkbench.roomingSections.map((section) =>
                React.createElement(
                  'article',
                  { key: section.sectionId },
                  React.createElement('h3', null, section.title),
                  React.createElement('ul', { className: 'shell-list' }, section.rows.map((row) => React.createElement('li', { key: row }, row)))
                )
              )
            )
          ),
          React.createElement(RoomingTechnicalDrawer, { shell }),
          React.createElement(DisabledRoomingActions)
        )
      )
    )
  );
}
