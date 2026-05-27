'use client';

import React, { useMemo, useState } from 'react';

import {
  m07M16M17SyntheticHandoffBridge,
  m07SyntheticPreVisitHandoffPreview
} from '../src/m07-synthetic-previsit-slice.mjs';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

function routeNav(currentScreenId, runtimeRoutes, moduleLabel) {
  return React.createElement(
    'nav',
    { className: 'shell-nav', 'aria-label': `${moduleLabel} workflow navigation` },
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

function BridgeHeader({ moduleLabel, shell, selectedVisit }) {
  return React.createElement(
    'section',
    { className: 'previsit-hero', 'aria-labelledby': `${shell.screenId}-bridge-title` },
    React.createElement('p', { className: 'product-eyebrow' }, 'Handoff bridge'),
    React.createElement('h1', { id: `${shell.screenId}-bridge-title` }, shell.screenName),
    React.createElement(
      'p',
      { className: 'product-subtitle' },
      `${moduleLabel} receives the M07 draft handoff as read-only synthetic context so reviewers can see how prep work carries into rooming and NP review.`
    ),
    React.createElement(
      'p',
      { className: 'product-safe-note' },
      'Synthetic review mode: Do not complete rooming. Do not diagnose. Acknowledgement, handoff finalization, rooming completion, vitals recording, screening, standing orders, writeback, audit persistence, API calls, messages, workflow routing, clinical decisions, billing actions, and AI remain disabled.'
    ),
    React.createElement(
      'div',
      { className: 'previsit-context-grid product-context-grid', 'aria-label': 'Synthetic bridge context' },
      React.createElement('div', null, React.createElement('span', null, 'Bridge'), React.createElement('strong', null, 'PreVisit handoff')),
      React.createElement('div', null, React.createElement('span', null, 'Selected visit'), React.createElement('strong', null, selectedVisit.visitLabel)),
      React.createElement('div', null, React.createElement('span', null, 'Handoff status'), React.createElement('strong', null, selectedVisit.handoffStatus)),
      React.createElement('div', null, React.createElement('span', null, 'Audit'), React.createElement('strong', null, m07SyntheticPreVisitHandoffPreview.auditRef))
    ),
    React.createElement(
      'div',
      { className: 'product-status-strip', 'aria-label': 'Review boundary' },
      ['Local only', 'No PHI', 'No final handoff', 'No writeback'].map((value) => React.createElement('span', { className: 'product-status-chip', key: value }, value))
    )
  );
}

function BridgeVisitSelector({ selectedVisitKey, onSelectVisit }) {
  return React.createElement(
    'section',
    { className: 'previsit-visit-strip', 'aria-label': 'Read-only synthetic handoff visit selector' },
    m07SyntheticPreVisitHandoffPreview.visitSummaries.map((visit) =>
      React.createElement(
        'button',
        {
          'aria-pressed': selectedVisitKey === visit.visitKey,
          className: selectedVisitKey === visit.visitKey ? 'previsit-visit-card is-selected' : 'previsit-visit-card',
          key: visit.visitKey,
          onClick: () => onSelectVisit(visit.visitKey),
          type: 'button'
        },
        React.createElement('span', null, visit.handoffStatus),
        React.createElement('strong', null, visit.visitLabel),
        React.createElement('em', null, visit.visitTypeLabel),
        React.createElement('small', null, `${visit.ownerLabel} / ${visit.reviewRequirement}`)
      )
    )
  );
}

function BridgeHandoffSections({ selectedVisit }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'bridge-handoff-sections-title' },
    React.createElement('p', { className: 'shell-trace' }, 'source-linked handoff preview / not finalized'),
    React.createElement('h2', { id: 'bridge-handoff-sections-title' }, 'Synthetic handoff bridge sections'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      m07SyntheticPreVisitHandoffPreview.bridgeSections.map((section) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: section.sectionId },
          React.createElement('h3', null, section.title),
          React.createElement(
            'ul',
            { className: 'shell-list' },
            section.rows.map((row) => React.createElement('li', { key: row }, row))
          )
        )
      ),
      React.createElement(
        'article',
        { className: 'previsit-handoff-section' },
        React.createElement('h3', null, 'Selected visit review labels'),
        React.createElement(
          'ul',
          { className: 'shell-list' },
          [
            `${selectedVisit.visitLabel}: ${selectedVisit.readinessLabel}`,
            `blockers: ${selectedVisit.blockerCount}`,
            `tasks: ${selectedVisit.taskCount}`,
            `lock: ${selectedVisit.lockStatus}`
          ].map((row) => React.createElement('li', { key: row }, row))
        )
      )
    )
  );
}

function BridgeStatePack() {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'bridge-state-pack-title' },
    React.createElement('p', { className: 'shell-trace' }, 'static state pack / PHI-safe labels only'),
    React.createElement('h2', { id: 'bridge-state-pack-title' }, 'Bridge loading, empty, error, degraded, permission, and review states'),
    React.createElement(
      'div',
      { className: 'previsit-huddle-grid' },
      m07M16M17SyntheticHandoffBridge.statePack.map((state) =>
        React.createElement(
          'article',
          { className: 'previsit-huddle-card', key: state.stateKey },
          React.createElement('span', null, state.stateKey),
          React.createElement('strong', null, state.label),
          React.createElement('p', null, state.screenBehavior)
        )
      )
    )
  );
}

function BridgeDisabledActions() {
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': 'Disabled handoff bridge actions' },
    React.createElement('h2', null, 'Disabled handoff bridge actions'),
    m07SyntheticPreVisitHandoffPreview.forbiddenRuntimeActions.map((label) =>
      React.createElement('button', { disabled: true, key: label, type: 'button' }, label)
    )
  );
}

function BridgeSourceTrace({ shell }) {
  const sourceTraceRows = [
    `operations: ${shell.sourceTrace.operationIds.slice(0, 4).join(' / ')}`,
    `events: ${shell.sourceTrace.eventNames.slice(0, 4).join(' / ')}`,
    `tests: ${shell.sourceTrace.testRefs.slice(0, 4).join(' / ')}`,
    'safetyBoundary: API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / writeback=false / product behavior=false'
  ];

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'bridge-source-trace-title' },
    React.createElement('p', { className: 'shell-trace' }, 'source references are metadata only'),
    React.createElement('h2', { id: 'bridge-source-trace-title' }, 'Bridge source trace and safety boundary'),
    React.createElement(
      'ul',
      { className: 'shell-list' },
      sourceTraceRows.map((row) => React.createElement('li', { key: row }, row))
    )
  );
}

function BridgeStaticSourceDetail({ shell }) {
  const detailBlueprint = shell.detailBlueprint;
  if (!detailBlueprint) return null;

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-label': 'Source-specified bridge shell detail' },
    React.createElement('p', { className: 'shell-trace' }, 'static source detail preserved'),
    React.createElement(
      'div',
      { className: 'previsit-source-grid' },
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Required Layout Zones'),
        React.createElement(
          'ul',
          { className: 'shell-list' },
          detailBlueprint.requiredLayoutZones.map((zone) => React.createElement('li', { key: zone }, zone))
        )
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'View Model Fields'),
        React.createElement(
          'ul',
          { className: 'shell-list' },
          detailBlueprint.viewModelFields.map((field) => React.createElement('li', { key: field }, field))
        )
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'State Behavior Source Map'),
        React.createElement(
          'ul',
          { className: 'shell-list' },
          shell.states.map((state) =>
            React.createElement('li', { key: `bridge-state-${state.stateKey}` }, `${state.stateKey}: ${detailBlueprint.stateBehavior[state.stateKey]}`)
          )
        )
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Source Action Surface'),
        React.createElement(
          'ul',
          { className: 'shell-list' },
          shell.actionSurface.primaryActions.map((action) => React.createElement('li', { key: `bridge-action-${action}` }, `${action} disabled`))
        )
      )
    )
  );
}

function BridgeTechnicalDrawer({ shell }) {
  return React.createElement(
    'details',
    { className: 'product-technical-drawer' },
    React.createElement('summary', null, 'Source trace and implementation controls'),
    React.createElement(
      'div',
      { className: 'product-technical-stack' },
      React.createElement(BridgeSourceTrace, { shell }),
      React.createElement(BridgeStaticSourceDetail, { shell })
    )
  );
}

export function SyntheticHandoffBridgeClient({ moduleLabel, runtimeRoutes, shell }) {
  const [selectedVisitKey, setSelectedVisitKey] = useState(m07SyntheticPreVisitHandoffPreview.visitSummaries[0].visitKey);
  const selectedVisit = useMemo(
    () => m07SyntheticPreVisitHandoffPreview.visitSummaries.find((visit) => visit.visitKey === selectedVisitKey) ?? m07SyntheticPreVisitHandoffPreview.visitSummaries[0],
    [selectedVisitKey]
  );

  return React.createElement(
    'div',
    { className: 'shell-page previsit-slice-page synthetic-handoff-bridge-page' },
    React.createElement(
      'header',
      { className: 'shell-topbar' },
      React.createElement(
        'div',
        { className: 'shell-brand' },
        React.createElement('strong', null, 'AURA ClinicOS'),
        React.createElement('span', null, `${shell.moduleId} ${moduleLabel} synthetic handoff bridge`)
      ),
      React.createElement('div', { className: 'shell-trace' }, 'Synthetic review mode')
    ),
    React.createElement(
      'div',
      { className: 'shell-layout' },
      routeNav(shell.screenId, runtimeRoutes, moduleLabel),
      React.createElement(
        'main',
        {
          className: 'shell-main previsit-main',
          'aria-label': `${shell.screenName} synthetic handoff bridge`,
          'data-bridge-id': m07M16M17SyntheticHandoffBridge.bridgeId,
          'data-module-id': shell.moduleId,
          'data-screen-id': shell.screenId,
          'data-route': shell.route,
          'data-local-selection-persists': 'false',
          'data-product-behavior-implemented': 'false'
        },
          React.createElement(
            'div',
            { className: 'shell-stack' },
          React.createElement(BridgeHeader, { moduleLabel, shell, selectedVisit }),
          React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: selectedVisit.visitLabel }),
          React.createElement(BridgeVisitSelector, { selectedVisitKey, onSelectVisit: setSelectedVisitKey }),
          React.createElement(BridgeHandoffSections, { selectedVisit }),
          React.createElement(BridgeStatePack),
          React.createElement(BridgeTechnicalDrawer, { shell }),
          React.createElement(BridgeDisabledActions)
        )
      )
    )
  );
}
