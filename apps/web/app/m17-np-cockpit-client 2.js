'use client';

import React, { useMemo, useState } from 'react';

import {
  getM17SyntheticNpCockpitScreen,
  m17SyntheticNpCockpitReadOnlyWorkbench
} from '../src/m16-m17-synthetic-workflows.mjs';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

function routeNav(currentScreenId, runtimeRoutes) {
  return React.createElement(
    'nav',
    { className: 'shell-nav', 'aria-label': 'M17 NP Cockpit workflow navigation' },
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
    { className: 'previsit-panel', 'aria-label': 'Source-specified NP Cockpit shell detail' },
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
      )
    )
  );
}

function DisabledCockpitActions() {
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': 'Disabled NP Cockpit actions' },
    React.createElement('h2', null, 'Disabled NP Cockpit actions'),
    m17SyntheticNpCockpitReadOnlyWorkbench.disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

function CockpitSourceTrace({ shell }) {
  const rows = [
    `operations: ${shell.sourceTrace.operationIds.slice(0, 4).join(' / ')}`,
    `events: ${shell.sourceTrace.eventNames.slice(0, 4).join(' / ')}`,
    `tests: ${shell.sourceTrace.testRefs.slice(0, 4).join(' / ')}`,
    'safetyBoundary: API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / database access=false / workflow routing=false / writeback=false / NP decision support=false / chart review=false / product behavior=false'
  ];

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'cockpit-source-trace-title' },
    React.createElement('p', { className: 'shell-trace' }, 'source references are metadata only'),
    React.createElement('h2', { id: 'cockpit-source-trace-title' }, 'NP Cockpit source trace and safety boundary'),
    React.createElement('ul', { className: 'shell-list' }, rows.map((row) => React.createElement('li', { key: row }, row)))
  );
}

function CockpitTechnicalDrawer({ shell }) {
  return React.createElement(
    'details',
    { className: 'product-technical-drawer' },
    React.createElement('summary', null, 'Source trace and implementation controls'),
    React.createElement(
      'div',
      { className: 'product-technical-stack' },
      React.createElement(CockpitSourceTrace, { shell }),
      React.createElement(SourceDetail, { shell })
    )
  );
}

export function M17NpCockpitClient({ runtimeRoutes, shell }) {
  const screen = getM17SyntheticNpCockpitScreen(shell.screenId);
  const [selectedVisitKey, setSelectedVisitKey] = useState(m17SyntheticNpCockpitReadOnlyWorkbench.visitRows[0].visitKey);
  const selectedVisit = useMemo(
    () => m17SyntheticNpCockpitReadOnlyWorkbench.visitRows.find((visit) => visit.visitKey === selectedVisitKey) ?? m17SyntheticNpCockpitReadOnlyWorkbench.visitRows[0],
    [selectedVisitKey]
  );

  return React.createElement(
    'div',
    { className: 'shell-page previsit-slice-page m17-np-cockpit-page' },
    React.createElement(
      'header',
      { className: 'shell-topbar' },
      React.createElement('div', { className: 'shell-brand' }, React.createElement('strong', null, 'AURA ClinicOS'), React.createElement('span', null, 'M17 NP Cockpit read-only workbench')),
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
          'aria-label': `${shell.screenName} read-only NP Cockpit workbench`,
          'data-module-id': shell.moduleId,
          'data-screen-id': shell.screenId,
          'data-route': shell.route,
          'data-workbench-id': m17SyntheticNpCockpitReadOnlyWorkbench.workbenchId,
          'data-product-behavior-implemented': 'false'
        },
        React.createElement(
          'div',
          { className: 'shell-stack' },
          React.createElement(
            'section',
            { className: 'previsit-hero', 'aria-labelledby': `${shell.screenId}-cockpit-title` },
            React.createElement('p', { className: 'product-eyebrow' }, 'NP review workbench'),
            React.createElement('h1', { id: `${shell.screenId}-cockpit-title` }, screen?.title ?? shell.screenName),
            React.createElement(
              'p',
              { className: 'product-subtitle' },
              'Start from staff-prepared synthetic context instead of discovery. The NP view summarizes readiness, agenda labels, decisions-needed labels, handoff continuity, and supervision review context.'
            ),
            React.createElement(
              'p',
              { className: 'product-safe-note' },
              'Synthetic review mode: Do not diagnose. Decision support, prompt acknowledgement, encounter completion, chart review, orders, coding, charges, audit, API, and writeback remain disabled.'
            ),
            React.createElement(
              'div',
              { className: 'previsit-context-grid product-context-grid', 'aria-label': 'Synthetic NP Cockpit context' },
              React.createElement('div', null, React.createElement('span', null, 'Selected visit'), React.createElement('strong', null, selectedVisit.visitLabel)),
              React.createElement('div', null, React.createElement('span', null, 'Cockpit status'), React.createElement('strong', null, screen?.summaryLabel ?? 'Synthetic NP labels')),
              React.createElement('div', null, React.createElement('span', null, 'Readiness'), React.createElement('strong', null, selectedVisit.readinessLabel)),
              React.createElement('div', null, React.createElement('span', null, 'Audit'), React.createElement('strong', null, 'not_persisted'))
            )
          ),
          React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: selectedVisit.visitLabel }),
          React.createElement(
            'section',
            { className: 'previsit-visit-strip', 'aria-label': 'Read-only NP visit selector' },
            m17SyntheticNpCockpitReadOnlyWorkbench.visitRows.map((visit) =>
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
                React.createElement('small', null, `${visit.npLabel} / ${visit.reviewRequirement}`)
              )
            )
          ),
          React.createElement(
            'section',
            { className: 'previsit-panel', 'aria-labelledby': `${shell.screenId}-cockpit-panel-title` },
            React.createElement('p', { className: 'shell-trace' }, screen?.workbenchRole ?? 'np_preview'),
            React.createElement('h2', { id: `${shell.screenId}-cockpit-panel-title` }, screen?.primaryPanelTitle ?? shell.screenName),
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
            { className: 'previsit-panel', 'aria-labelledby': 'cockpit-sections-title' },
            React.createElement('p', { className: 'shell-trace' }, 'NP cockpit sections / labels only'),
            React.createElement('h2', { id: 'cockpit-sections-title' }, 'Read-only NP Cockpit sections'),
            React.createElement(
              'div',
              { className: 'previsit-source-grid' },
              m17SyntheticNpCockpitReadOnlyWorkbench.cockpitSections.map((section) =>
                React.createElement(
                  'article',
                  { key: section.sectionId },
                  React.createElement('h3', null, section.title),
                  React.createElement('ul', { className: 'shell-list' }, section.rows.map((row) => React.createElement('li', { key: row }, row)))
                )
              )
            )
          ),
          React.createElement(CockpitTechnicalDrawer, { shell }),
          React.createElement(DisabledCockpitActions)
        )
      )
    )
  );
}
