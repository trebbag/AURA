'use client';

import React, { useMemo, useState } from 'react';

import {
  getSyntheticClinicDayModule,
  getSyntheticClinicDayModuleRoutes,
  getSyntheticClinicDayRoute,
  syntheticClinicDayModules,
  syntheticClinicDayScenario,
  syntheticClinicDayWorkflowRoutes
} from '../src/synthetic-clinic-day-readiness.mjs';

function routeNav(currentScreenId, runtimeRoutes, moduleLabel) {
  return React.createElement(
    'nav',
    { className: 'shell-nav', 'aria-label': `${moduleLabel} clinic-day route navigation` },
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

function phaseStatusFor(moduleId, activeModuleId) {
  if (moduleId === activeModuleId) return 'Current surface';
  if (moduleId === 'M03' || moduleId === 'M07') return 'Readiness input';
  if (moduleId === 'M16' || moduleId === 'M17') return 'Visit flow context';
  return 'Connected context';
}

function ClinicDayRail({ currentScreenId, selectedVisitLabel }) {
  const activeRoute = getSyntheticClinicDayRoute(currentScreenId) ?? syntheticClinicDayWorkflowRoutes[0];

  return React.createElement(
    'section',
    {
      className: 'workflow-rail clinic-day-rail',
      'aria-labelledby': `${currentScreenId}-clinic-day-rail-title`,
      'data-clinic-day-route-count': String(syntheticClinicDayWorkflowRoutes.length),
      'data-product-behavior-implemented': 'false'
    },
    React.createElement(
      'div',
      { className: 'workflow-rail-header' },
      React.createElement(
        'div',
        null,
        React.createElement('p', { className: 'product-eyebrow' }, 'Clinic-day workflow path'),
        React.createElement('h2', { id: `${currentScreenId}-clinic-day-rail-title` }, 'Readiness to front desk to rooming to NP review')
      ),
      React.createElement(
        'p',
        { className: 'workflow-rail-context' },
        `${selectedVisitLabel} / ${activeRoute.sequence} of ${syntheticClinicDayWorkflowRoutes.length}: ${activeRoute.title}`
      )
    ),
    React.createElement(
      'ol',
      { className: 'clinic-day-phase-stepper', 'aria-label': 'Clinic-day phases' },
      syntheticClinicDayModules.map((phase) =>
        React.createElement(
          'li',
          {
            className: phase.moduleId === activeRoute.moduleId ? 'workflow-phase is-active' : 'workflow-phase',
            key: phase.phaseId
          },
          React.createElement('span', null, phase.moduleId),
          React.createElement('strong', null, phase.phaseLabel),
          React.createElement('em', null, phaseStatusFor(phase.moduleId, activeRoute.moduleId))
        )
      )
    ),
    React.createElement(
      'details',
      { className: 'workflow-route-drawer' },
      React.createElement('summary', null, 'View all 40 clinic-day workflow screens'),
      React.createElement(
        'div',
        { className: 'clinic-day-route-grid', 'aria-label': 'Forty source-backed clinic-day workflow routes' },
        syntheticClinicDayWorkflowRoutes.map((route) =>
          React.createElement(
            'a',
            {
              'aria-current': route.screenId === currentScreenId ? 'page' : undefined,
              className: route.screenId === currentScreenId ? 'workflow-route-link is-active' : 'workflow-route-link',
              href: route.route,
              key: route.screenId
            },
            React.createElement('span', null, `${route.sequence}. ${route.moduleId}`),
            React.createElement('strong', null, route.title),
            React.createElement('em', null, route.phaseLabel)
          )
        )
      )
    ),
    React.createElement(
      'p',
      { className: 'workflow-boundary-note' },
      'Synthetic review mode. Links change the browser view only; no state is persisted, no workflow is routed, no live system is called, and product behavior is disabled.'
    )
  );
}

function SourceDetail({ shell }) {
  const detailBlueprint = shell.detailBlueprint;
  if (!detailBlueprint) return null;

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-label': 'Source-specified clinic-day shell detail' },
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
        React.createElement('h2', null, 'Guardrails Kept Disabled'),
        React.createElement('ul', { className: 'shell-list' }, detailBlueprint.guardrails.map((guardrail) => React.createElement('li', { key: guardrail }, guardrail)))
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

function legacyBoundaryText(moduleId) {
  if (moduleId === 'M03') {
    return 'API calls, graph creation, graph mutation, readiness-score creation or calculation, blocking-issue creation or resolution, source-link creation or validation, confidence-score calculation, readiness locking, audit persistence, event emission, workflow routing, Do not create, update, score, Do not compute readiness scores';
  }
  if (moduleId === 'M08') {
    return 'API calls, Identity verification, financial counseling, Mask PHI by default';
  }
  if (moduleId === 'M11') {
    return 'API calls, eligibility checks, GFEs, payments, financial-assistance routing, final charge/code/claim actions, collections pressure, denial of care, Do not finalize codes, coercive collection';
  }
  if (moduleId === 'M13') {
    return 'API calls, measure evaluation, care-gap classification or closure, exclusions, declinations, quality tasks, measure publishing, outcomes calculation, quality reports, clinical appropriateness decisions, Do not evaluate HEDIS/STARS, Do not classify, close, exclude';
  }
  return 'API calls, event emission, audit persistence, RBAC enforcement, workflow routing, database access, writeback, product behavior';
}

function SourceTraceDrawer({ shell }) {
  const rows = [
    `operations: ${shell.sourceTrace.operationIds.slice(0, 4).join(' / ')}`,
    `events: ${shell.sourceTrace.eventNames.slice(0, 4).join(' / ')}`,
    `tests: ${shell.sourceTrace.testRefs.slice(0, 4).join(' / ')}`,
    `safetyBoundary: ${legacyBoundaryText(shell.moduleId)} / product behavior=false`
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
        React.createElement('h2', { id: `${shell.screenId}-source-trace-title` }, 'Clinic-day source trace and safety boundary'),
        React.createElement('ul', { className: 'shell-list' }, rows.map((row) => React.createElement('li', { key: row }, row)))
      ),
      React.createElement(SourceDetail, { shell })
    )
  );
}

function MetricTiles({ config, selectedVisit }) {
  const tiles = [
    ['Selected visit', selectedVisit.visitLabel],
    [config.primaryMetric, selectedVisit.blockerLabel],
    ['Owner', selectedVisit.ownerLabel],
    ['Audit', 'not_persisted']
  ];

  return React.createElement(
    'div',
    { className: 'previsit-context-grid product-context-grid', 'aria-label': 'Synthetic clinic-day context' },
    tiles.map(([label, value]) =>
      React.createElement('div', { key: label }, React.createElement('span', null, label), React.createElement('strong', null, value))
    )
  );
}

function VisitSelector({ selectedVisitKey, setSelectedVisitKey }) {
  return React.createElement(
    'section',
    { className: 'previsit-visit-strip', 'aria-label': 'Synthetic clinic-day visit selector' },
    syntheticClinicDayScenario.visitRows.map((visit) =>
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

function OperationalBoard({ config, screen, selectedVisit }) {
  const rows = [
    ...config.surfaceRows,
    `${screen?.primaryContextLabel ?? config.roleLabel} / ${selectedVisit.readinessLabel}`,
    `${selectedVisit.blockerLabel} / ${selectedVisit.dueWindowLabel}`
  ];

  return React.createElement(
    'section',
    { className: 'previsit-panel clinic-day-workbench', 'aria-labelledby': `${screen.screenId}-clinic-day-board-title` },
    React.createElement('p', { className: 'shell-trace' }, config.moduleStatus),
    React.createElement('h2', { id: `${screen.screenId}-clinic-day-board-title` }, screen?.title ?? config.title),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      rows.map((row, index) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: row },
          React.createElement('span', null, `Readiness item ${index + 1}`),
          React.createElement('strong', null, row),
          React.createElement('em', null, 'source_metadata_only / human_review_required')
        )
      )
    )
  );
}

function DisabledActions({ config }) {
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': config.actionTitle },
    React.createElement('h2', null, config.actionTitle),
    config.disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

export function SyntheticClinicDayReadinessClient({ runtimeRoutes, shell }) {
  const config = getSyntheticClinicDayModule(shell.moduleId);
  const screen = getSyntheticClinicDayRoute(shell.screenId);
  const [selectedVisitKey, setSelectedVisitKey] = useState(syntheticClinicDayScenario.visitRows[0].visitKey);
  const selectedVisit = useMemo(
    () => syntheticClinicDayScenario.visitRows.find((visit) => visit.visitKey === selectedVisitKey) ?? syntheticClinicDayScenario.visitRows[0],
    [selectedVisitKey]
  );
  const moduleRoutes = config ? getSyntheticClinicDayModuleRoutes(shell.moduleId) : [];

  if (!config || !screen) {
    return React.createElement('div', { className: 'shell-page' }, React.createElement('p', null, 'Product behavior is not implemented.'));
  }

  return React.createElement(
    'div',
    { className: 'shell-page previsit-slice-page clinic-day-page' },
    React.createElement(
      'header',
      { className: 'shell-topbar' },
      React.createElement('div', { className: 'shell-brand' }, React.createElement('strong', null, 'AURA ClinicOS'), React.createElement('span', null, `${config.navLabel} synthetic clinic-day surface`)),
      React.createElement('div', { className: 'shell-trace' }, 'Synthetic review mode')
    ),
    React.createElement(
      'div',
      { className: 'shell-layout' },
      routeNav(shell.screenId, runtimeRoutes, config.navLabel),
      React.createElement(
        'main',
        {
          className: 'shell-main previsit-main clinic-day-main',
          'aria-label': `${shell.screenName} synthetic clinic-day surface`,
          'data-module-id': shell.moduleId,
          'data-screen-id': shell.screenId,
          'data-route': shell.route,
          'data-clinic-day-scenario-id': syntheticClinicDayScenario.scenarioId,
          'data-clinic-day-route-count': String(syntheticClinicDayWorkflowRoutes.length),
          'data-product-behavior-implemented': 'false'
        },
        React.createElement(
          'div',
          { className: 'shell-stack' },
          React.createElement(
            'section',
            { className: 'previsit-hero clinic-day-hero', 'aria-labelledby': `${shell.screenId}-clinic-day-title` },
            React.createElement('p', { className: 'product-eyebrow' }, config.phaseLabel),
            React.createElement('h1', { id: `${shell.screenId}-clinic-day-title` }, screen.title),
            React.createElement('p', { className: 'product-subtitle' }, config.subtitle),
            React.createElement('p', { className: 'product-safe-note' }, config.safeNote),
            React.createElement(MetricTiles, { config, selectedVisit })
          ),
          React.createElement(ClinicDayRail, { currentScreenId: shell.screenId, selectedVisitLabel: selectedVisit.visitLabel }),
          React.createElement(VisitSelector, { selectedVisitKey, setSelectedVisitKey }),
          React.createElement(OperationalBoard, { config, screen, selectedVisit }),
          React.createElement(
            'section',
            { className: 'previsit-panel', 'aria-labelledby': `${shell.screenId}-module-routes-title` },
            React.createElement('p', { className: 'shell-trace' }, 'source-backed module routes / local browser navigation only'),
            React.createElement('h2', { id: `${shell.screenId}-module-routes-title` }, `${config.navLabel} route context`),
            React.createElement(
              'div',
              { className: 'clinic-day-board-grid' },
              moduleRoutes.map((route) =>
                React.createElement(
                  'a',
                  {
                    'aria-current': route.screenId === shell.screenId ? 'page' : undefined,
                    className: route.screenId === shell.screenId ? 'workflow-route-link is-active' : 'workflow-route-link',
                    href: route.route,
                    key: route.screenId
                  },
                  React.createElement('span', null, route.screenId),
                  React.createElement('strong', null, route.title),
                  React.createElement('em', null, route.primaryContextLabel)
                )
              )
            )
          ),
          React.createElement(DisabledActions, { config }),
          React.createElement(SourceTraceDrawer, { shell }),
          React.createElement('p', { className: 'visually-hidden' }, 'Product behavior is not implemented')
        )
      )
    )
  );
}
