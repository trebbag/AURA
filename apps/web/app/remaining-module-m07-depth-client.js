'use client';

import React, { useMemo, useState } from 'react';

import {
  getRemainingModuleM07DepthScenario,
  getRemainingModuleM07DepthScreen
} from '../src/remaining-module-m07-depth-slices.mjs';

function routeNav(currentScreenId, runtimeRoutes, scenario) {
  return React.createElement(
    'nav',
    { className: 'shell-nav product-route-nav', 'aria-label': `${scenario.title} synthetic full-module route navigation` },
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

  const sections = [
    ['Required Layout Zones', detailBlueprint.requiredLayoutZones],
    ['View Model Fields', detailBlueprint.viewModelFields],
    ['Guardrails Kept Disabled', detailBlueprint.guardrails],
    ['Data Requirements Kept Disabled', detailBlueprint.dataRequirements]
  ];

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-label': `${shell.moduleId} source detail` },
    React.createElement('p', { className: 'shell-trace' }, 'developer traceability preserved below product surface'),
    React.createElement(
      'div',
      { className: 'previsit-source-grid' },
      sections.map(([title, values]) =>
        React.createElement(
          'article',
          { key: title },
          React.createElement('h2', null, title),
          React.createElement('ul', { className: 'shell-list' }, values.map((value) => React.createElement('li', { key: value }, value)))
        )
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
      )
    )
  );
}

function TechnicalDrawer({ shell, scenario }) {
  const rows = [
    `operations: ${shell.sourceTrace.operationIds.slice(0, 5).join(' / ')}`,
    `events: ${shell.sourceTrace.eventNames.slice(0, 5).join(' / ')}`,
    `tests: ${shell.sourceTrace.testRefs.slice(0, 5).join(' / ') || 'source-backed test metadata only'}`,
    `safetyBoundary: API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / writeback=false / product behavior=false`,
    `SPEC_GAP: ${scenario.specGapId} / checkpoint ${scenario.checkpointSpecGapId}`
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
        { className: 'previsit-panel', 'aria-labelledby': `${shell.screenId}-m07-depth-source-title` },
        React.createElement('p', { className: 'shell-trace' }, 'source references are metadata only'),
        React.createElement('h2', { id: `${shell.screenId}-m07-depth-source-title` }, `${scenario.title} source trace and safety boundary`),
        React.createElement('ul', { className: 'shell-list' }, rows.map((row) => React.createElement('li', { key: row }, row)))
      ),
      React.createElement(SourceDetail, { shell })
    )
  );
}

function ProductHero({ shell, scenario, screen, selectedRecord }) {
  const tiles = [
    ['Selected packet', selectedRecord.workstreamLabel],
    ['Owner', selectedRecord.ownerLabel],
    ['Due window', selectedRecord.dueWindowLabel],
    ['Readiness', `${selectedRecord.readinessScore} / ${selectedRecord.stateLabel}`],
    ['Mode', scenario.productDepthLevel],
    ['Audit', 'not_persisted']
  ];

  return React.createElement(
    'section',
    { className: 'previsit-hero product-previsit-hero', 'aria-labelledby': `${shell.screenId}-m07-depth-title` },
    React.createElement('p', { className: 'product-eyebrow' }, `${scenario.title} / ${scenario.operatingModelLabel}`),
    React.createElement('h1', { id: `${shell.screenId}-m07-depth-title` }, screen.title),
    React.createElement('p', { className: 'product-subtitle' }, `${screen.productIntent}. ${scenario.productBrief}`),
    React.createElement(
      'div',
      { className: 'product-status-strip', 'aria-label': 'Synthetic product safety boundary' },
      ['Synthetic data', 'No PHI', 'Local UI only', 'No API calls', 'No persistence', 'Actions disabled', scenario.disabledRuntimeLabel].map((value) =>
        React.createElement('span', { className: 'product-status-chip', key: value }, value)
      )
    ),
    React.createElement(
      'div',
      { className: 'previsit-context-grid product-context-grid', 'aria-label': `${scenario.moduleId} selected product context` },
      tiles.map(([label, value]) => React.createElement('div', { key: label }, React.createElement('span', null, label), React.createElement('strong', null, value)))
    )
  );
}

function ProductPersonaPanel({ scenario }) {
  return React.createElement(
    'section',
    { className: 'product-service-mix', 'aria-label': `${scenario.moduleId} users and domains` },
    React.createElement('span', null, 'Product users'),
    React.createElement(
      'div',
      null,
      scenario.primaryUserLabels.map((label) => React.createElement('span', { className: 'service-mix-chip', key: label }, label))
    ),
    React.createElement('span', null, 'Readiness domains'),
    React.createElement(
      'div',
      null,
      scenario.readinessDomains.map((label) => React.createElement('span', { className: 'service-mix-chip', key: label }, label))
    )
  );
}

function RecordSelector({ scenario, selectedRecordKey, setSelectedRecordKey }) {
  return React.createElement(
    'section',
    { className: 'product-patient-grid', 'aria-label': `${scenario.moduleId} synthetic work packet selector` },
    scenario.workstreams.map((record) =>
      React.createElement(
        'button',
        {
          'aria-pressed': selectedRecordKey === record.workstreamKey,
          className: selectedRecordKey === record.workstreamKey ? 'product-patient-card is-selected' : 'product-patient-card',
          key: record.workstreamKey,
          onClick: () => setSelectedRecordKey(record.workstreamKey),
          type: 'button'
        },
        React.createElement('div', { className: 'patient-card-topline' }, React.createElement('span', null, record.dueWindowLabel), React.createElement('strong', null, `${record.readinessScore}`)),
        React.createElement('h2', null, record.workstreamLabel),
        React.createElement('p', null, record.ownerLabel),
        React.createElement(
          'div',
          { className: 'patient-card-meta' },
          React.createElement('span', { className: 'previsit-chip' }, record.priorityLabel),
          React.createElement('span', { className: 'previsit-chip' }, record.stateLabel),
          React.createElement('span', { className: 'previsit-chip' }, record.sourceStatusLabel)
        ),
        React.createElement('footer', null, React.createElement('span', null, record.blockerLabel), React.createElement('span', null, scenario.evidenceLabel))
      )
    )
  );
}

function StageFlow({ scenario, selectedRecord }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel clinic-day-workflow-rail', 'aria-labelledby': `${scenario.moduleId}-m07-depth-stage-title` },
    React.createElement('p', { className: 'product-eyebrow' }, 'synthetic full-module operating flow'),
    React.createElement('h2', { id: `${scenario.moduleId}-m07-depth-stage-title` }, `${selectedRecord.workstreamLabel} route-to-route review`),
    React.createElement(
      'div',
      { className: 'clinic-day-route-grid' },
      scenario.workflowStageLabels.map((stageLabel, index) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: stageLabel },
          React.createElement('span', null, `Stage ${index + 1}`),
          React.createElement('strong', null, stageLabel),
          React.createElement('em', null, `${scenario.readinessDomains[index % scenario.readinessDomains.length]} / ${scenario.moduleId}`)
        )
      )
    ),
    React.createElement('p', { className: 'product-safe-note' }, 'Local selection changes review context only. No state is persisted and no workflow is routed.')
  );
}

function RouteWorkbench({ scenario, screen, selectedRecord, selectedDomain, setSelectedDomain }) {
  const visibleRows =
    selectedDomain === 'all'
      ? screen.routeSpecificRows
      : screen.routeSpecificRows.filter((row) => row.domainLabel === selectedDomain);

  return React.createElement(
    'section',
    { className: 'product-workqueue', 'aria-labelledby': `${screen.screenId}-m07-depth-workbench-title` },
    React.createElement(
      'div',
      { className: 'product-panel-heading' },
      React.createElement(
        'div',
        null,
        React.createElement('p', { className: 'product-eyebrow' }, screen.routeLayoutLabel),
        React.createElement('h2', { id: `${screen.screenId}-m07-depth-workbench-title` }, screen.workbenchTitle)
      ),
      React.createElement(
        'div',
        { className: 'previsit-filter-row', 'aria-label': `${scenario.moduleId} local domain filters` },
        ['all', ...scenario.readinessDomains].map((domain) =>
          React.createElement(
            'button',
            {
              'aria-pressed': selectedDomain === domain,
              className: selectedDomain === domain ? 'previsit-filter is-active' : 'previsit-filter',
              key: domain,
              onClick: () => setSelectedDomain(domain),
              type: 'button'
            },
            domain
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'product-workqueue-layout' },
      React.createElement(
        'div',
        { className: 'product-task-table', role: 'list', 'aria-label': `${scenario.moduleId} route-specific product cards` },
        visibleRows.map((row) =>
          React.createElement(
            'article',
            { className: 'product-task-row', key: row.rowKey, role: 'listitem' },
            React.createElement('span', null, row.statusLabel),
            React.createElement('strong', null, row.label),
            React.createElement('small', null, row.ownerLabel),
            React.createElement('small', null, row.domainLabel),
            React.createElement('em', null, row.stageLabel)
          )
        )
      ),
      React.createElement(
        'aside',
        { className: 'product-task-detail', 'aria-label': `${scenario.moduleId} selected packet detail` },
        React.createElement('span', null, selectedRecord.priorityLabel),
        React.createElement('h3', null, selectedRecord.workstreamLabel),
        React.createElement('p', null, `${screen.primaryLocalControl} / ${screen.secondaryLocalControl}`),
        React.createElement('p', null, `${screen.safeStateLabel}. Local UI state only; refresh resets selection.`)
      )
    )
  );
}

function ReadinessBreakdown({ scenario, selectedRecord }) {
  return React.createElement(
    'section',
    { className: 'product-score-panel', 'aria-labelledby': `${scenario.moduleId}-m07-depth-score-title` },
    React.createElement(
      'div',
      { className: 'product-panel-heading' },
      React.createElement('div', null, React.createElement('p', { className: 'product-eyebrow' }, 'Synthetic readiness'), React.createElement('h2', { id: `${scenario.moduleId}-m07-depth-score-title` }, `${selectedRecord.workstreamLabel}: ${selectedRecord.readinessScore}`)),
      React.createElement('strong', { className: 'readiness-score-pill is-yellow' }, selectedRecord.stateLabel.replaceAll('_', ' '))
    ),
    React.createElement(
      'div',
      { className: 'score-breakdown-list' },
      scenario.readinessDomains.map((domain, index) =>
        React.createElement(
          'article',
          { className: 'score-breakdown-row is-yellow', key: domain },
          React.createElement('div', null, React.createElement('strong', null, domain), React.createElement('span', null, scenario.workflowStageLabels[index % scenario.workflowStageLabels.length])),
          React.createElement('meter', { max: 100, min: 0, value: Math.max(50, selectedRecord.readinessScore - index * 5), 'aria-label': `${domain} synthetic readiness score` }),
          React.createElement('em', null, `${Math.max(50, selectedRecord.readinessScore - index * 5)}`)
        )
      )
    )
  );
}

function StatePack({ scenario }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': `${scenario.moduleId}-m07-depth-state-title` },
    React.createElement('p', { className: 'shell-trace' }, 'PHI-safe state coverage'),
    React.createElement('h2', { id: `${scenario.moduleId}-m07-depth-state-title` }, `${scenario.title} state coverage`),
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
    { className: 'previsit-action-rail', 'aria-label': `Disabled ${scenario.moduleId} synthetic full-module actions` },
    React.createElement('h2', null, `Disabled ${scenario.moduleId} actions`),
    scenario.disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

function createRemainingModuleM07DepthClient(expectedModuleId) {
  return function RemainingModuleDepthClient({ runtimeRoutes, shell }) {
    const scenario = getRemainingModuleM07DepthScenario(expectedModuleId);
    const screen = getRemainingModuleM07DepthScreen(expectedModuleId, shell.screenId);
    const [selectedRecordKey, setSelectedRecordKey] = useState(scenario?.workstreams[0]?.workstreamKey ?? '');
    const [selectedDomain, setSelectedDomain] = useState('all');
    const selectedRecord = useMemo(
      () => scenario?.workstreams.find((record) => record.workstreamKey === selectedRecordKey) ?? scenario?.workstreams[0],
      [scenario, selectedRecordKey]
    );

    if (!scenario || !screen || !selectedRecord || shell.moduleId !== expectedModuleId) {
      return React.createElement('div', { className: 'shell-page' }, React.createElement('p', null, 'Product behavior is not implemented.'));
    }

    return React.createElement(
      'div',
      { className: 'shell-page previsit-slice-page clinic-day-page remaining-module-product-page' },
      React.createElement(
        'header',
        { className: 'shell-topbar' },
        React.createElement('div', { className: 'shell-brand' }, React.createElement('strong', null, 'AURA ClinicOS'), React.createElement('span', null, `${scenario.title} synthetic full-module synthetic slice`)),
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
            'aria-label': `${shell.screenName} synthetic full-module synthetic product surface`,
            'data-module-id': shell.moduleId,
            'data-screen-id': shell.screenId,
            'data-route': shell.route,
            [scenario.productMarker]: 'true',
            'data-synthetic-full-module-ui': 'true',
            'data-module-depth-client': expectedModuleId,
            'data-spec-gap-id': scenario.specGapId,
            'data-product-depth-level': scenario.productDepthLevel,
            'data-product-behavior-implemented': 'false'
          },
          React.createElement(
            'div',
            { className: 'shell-stack' },
            React.createElement(ProductHero, { shell, scenario, screen, selectedRecord }),
            React.createElement(ProductPersonaPanel, { scenario }),
            React.createElement(RecordSelector, { scenario, selectedRecordKey, setSelectedRecordKey }),
            React.createElement(StageFlow, { scenario, selectedRecord }),
            React.createElement(ReadinessBreakdown, { scenario, selectedRecord }),
            React.createElement(RouteWorkbench, { scenario, screen, selectedRecord, selectedDomain, setSelectedDomain }),
            React.createElement(StatePack, { scenario }),
            React.createElement(DisabledActions, { scenario }),
            React.createElement(TechnicalDrawer, { shell, scenario }),
            React.createElement('p', { className: 'visually-hidden' }, 'Product behavior is not implemented')
          )
        )
      )
    );
  };
}

export const M00AdminStudioDepthClient = createRemainingModuleM07DepthClient('M00');
export const M01TrustDepthClient = createRemainingModuleM07DepthClient('M01');
export const M02FlowRtlsDepthClient = createRemainingModuleM07DepthClient('M02');
export const M18PatientConciergeDepthClient = createRemainingModuleM07DepthClient('M18');
export const M20AssetOpsDepthClient = createRemainingModuleM07DepthClient('M20');
export const M22IntelligenceDepthClient = createRemainingModuleM07DepthClient('M22');
export const M23CopilotDepthClient = createRemainingModuleM07DepthClient('M23');
export const M24GovernDepthClient = createRemainingModuleM07DepthClient('M24');
export const M25IntegrateDepthClient = createRemainingModuleM07DepthClient('M25');
export const M26DataDepthClient = createRemainingModuleM07DepthClient('M26');
export const M27VirtualCareDepthClient = createRemainingModuleM07DepthClient('M27');
export const M28RulesStudioDepthClient = createRemainingModuleM07DepthClient('M28');
export const M29ExcellenceDepthClient = createRemainingModuleM07DepthClient('M29');
export const M30PlaybookDepthClient = createRemainingModuleM07DepthClient('M30');
export const M31SpecialtyPackDepthClient = createRemainingModuleM07DepthClient('M31');
export const M32SupervisionDepthClient = createRemainingModuleM07DepthClient('M32');
export const M33ValueBasedDepthClient = createRemainingModuleM07DepthClient('M33');
export const M34DeveloperPlatformDepthClient = createRemainingModuleM07DepthClient('M34');
export const M35SecurityOpsDepthClient = createRemainingModuleM07DepthClient('M35');
