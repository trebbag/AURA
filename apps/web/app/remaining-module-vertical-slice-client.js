'use client';

import React, { useMemo, useState } from 'react';

import {
  getRemainingModuleVerticalSliceScenario,
  getRemainingModuleVerticalSliceScreen
} from '../src/remaining-module-vertical-slices.mjs';

function routeNav(currentScreenId, runtimeRoutes, scenario) {
  return React.createElement(
    'nav',
    { className: 'shell-nav', 'aria-label': `${scenario.title} product vertical slice navigation` },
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
    React.createElement('p', { className: 'shell-trace' }, 'static source detail preserved for developer review'),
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
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Data Requirements Kept Disabled'),
        React.createElement('ul', { className: 'shell-list' }, detailBlueprint.dataRequirements.map((requirement) => React.createElement('li', { key: requirement }, requirement)))
      )
    )
  );
}

function SourceTrace({ shell, scenario }) {
  const rows = [
    `operations: ${shell.sourceTrace.operationIds.slice(0, 5).join(' / ')}`,
    `events: ${shell.sourceTrace.eventNames.slice(0, 5).join(' / ')}`,
    `tests: ${shell.sourceTrace.testRefs.slice(0, 5).join(' / ') || 'source-backed test metadata only'}`,
    `safetyBoundary: API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / writeback=false / product behavior=false`,
    `SPEC_GAP: ${scenario.specGapId}`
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

function ContextTiles({ scenario, screenPanel, selectedWorkstream }) {
  const tiles = [
    ['Selected workstream', selectedWorkstream.workstreamLabel],
    ['Owner', selectedWorkstream.ownerLabel],
    ['Due window', selectedWorkstream.dueWindowLabel],
    ['Readiness', `${selectedWorkstream.readinessScore} / ${selectedWorkstream.stateLabel}`],
    ['Screen role', screenPanel?.roleLabel ?? scenario.moduleFocus],
    ['Audit', 'not_persisted']
  ];

  return React.createElement(
    'div',
    { className: 'previsit-context-grid product-context-grid', 'aria-label': `Synthetic ${scenario.moduleId} context` },
    tiles.map(([label, value]) => React.createElement('div', { key: label }, React.createElement('span', null, label), React.createElement('strong', null, value)))
  );
}

function ModuleTeamPanel({ scenario }) {
  return React.createElement(
    'section',
    { className: 'product-service-mix', 'aria-label': `${scenario.moduleId} product users and readiness domains` },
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

function ProductReadinessTiles({ scenario, selectedWorkstream }) {
  const domainRows = scenario.readinessDomains.map((domain, index) => ({
    domain,
    score: Math.max(55, selectedWorkstream.readinessScore - index * 6),
    status: index === 0 ? 'ready' : index === 1 ? 'watch' : index === 2 ? 'review' : 'held',
    detail: scenario.workflowStageLabels[index % scenario.workflowStageLabels.length]
  }));

  return React.createElement(
    'section',
    { className: 'product-score-panel', 'aria-labelledby': `${scenario.moduleId}-readiness-depth-title` },
    React.createElement(
      'div',
      { className: 'product-panel-heading' },
      React.createElement(
        'div',
        null,
        React.createElement('p', { className: 'product-eyebrow' }, `${scenario.moduleId} readiness`),
        React.createElement('h2', { id: `${scenario.moduleId}-readiness-depth-title` }, `${selectedWorkstream.workstreamLabel}: ${selectedWorkstream.readinessScore}`)
      ),
      React.createElement('strong', { className: 'readiness-score-pill is-yellow' }, selectedWorkstream.stateLabel.replaceAll('_', ' '))
    ),
    React.createElement(
      'div',
      { className: 'score-breakdown-list' },
      domainRows.map((row) =>
        React.createElement(
          'article',
          { className: 'score-breakdown-row is-yellow', key: row.domain },
          React.createElement('div', null, React.createElement('strong', null, row.domain), React.createElement('span', null, row.detail)),
          React.createElement('meter', { max: 100, min: 0, value: row.score, 'aria-label': `${row.domain} synthetic readiness score ${row.score}` }),
          React.createElement('em', null, `${row.score} / ${row.status}`)
        )
      )
    )
  );
}

function WorkstreamSelector({ scenario, selectedWorkstreamKey, setSelectedWorkstreamKey }) {
  return React.createElement(
    'section',
    { className: 'previsit-visit-strip', 'aria-label': `Synthetic ${scenario.moduleId} workstream selector` },
    scenario.workstreams.map((workstream) =>
      React.createElement(
        'button',
        {
          'aria-pressed': selectedWorkstreamKey === workstream.workstreamKey,
          className: selectedWorkstreamKey === workstream.workstreamKey ? 'previsit-visit-card is-selected' : 'previsit-visit-card',
          key: workstream.workstreamKey,
          onClick: () => setSelectedWorkstreamKey(workstream.workstreamKey),
          type: 'button'
        },
        React.createElement('span', null, workstream.dueWindowLabel),
        React.createElement('strong', null, workstream.workstreamLabel),
        React.createElement('em', null, workstream.ownerLabel),
        React.createElement('small', null, `${workstream.readinessScore} / ${workstream.stateLabel}`),
        React.createElement('small', null, `${workstream.priorityLabel} / ${workstream.sourceStatusLabel}`)
      )
    )
  );
}

function OperatingSpine({ scenario, selectedWorkstream }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel clinic-day-workflow-rail', 'aria-label': `${scenario.moduleId} operating spine` },
    React.createElement('p', { className: 'product-eyebrow' }, 'AURA operating spine'),
    React.createElement('h2', null, `${selectedWorkstream.workstreamLabel} product context`),
    React.createElement(
      'div',
      { className: 'clinic-day-route-grid' },
      scenario.workflowStageLabels.map((label, index) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: label },
          React.createElement('span', null, `Stage ${index + 1}`),
          React.createElement('strong', null, label),
          React.createElement('em', null, `${scenario.readinessDomains[index % scenario.readinessDomains.length]} / ${scenario.moduleId}`)
        )
      )
    ),
    React.createElement(
      'p',
      { className: 'product-safe-note' },
      'Synthetic review mode. Links and selections change the browser view only; no state is persisted, no workflow is routed, and product behavior is disabled.'
    )
  );
}

function WorkbenchPanel({ scenario, screenPanel, selectedWorkstream }) {
  const enrichedRows = (screenPanel?.rows ?? []).map((row, index) => ({
    row,
    owner: scenario.primaryUserLabels[index % scenario.primaryUserLabels.length],
    domain: scenario.readinessDomains[index % scenario.readinessDomains.length],
    stage: scenario.workflowStageLabels[index % scenario.workflowStageLabels.length]
  }));

  return React.createElement(
    'section',
    { className: 'previsit-panel clinic-day-workbench', 'aria-labelledby': `${scenario.moduleId}-workbench-title` },
    React.createElement('p', { className: 'shell-trace' }, screenPanel?.roleLabel ?? scenario.moduleFocus),
    React.createElement('h2', { id: `${scenario.moduleId}-workbench-title` }, screenPanel?.title ?? scenario.title),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      enrichedRows.map((item, index) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: item.row },
          React.createElement('span', null, `Product item ${index + 1}`),
          React.createElement('strong', null, item.row),
          React.createElement('em', null, `${item.owner} / ${item.domain}`),
          React.createElement('small', null, `${item.stage} / ${selectedWorkstream.sourceStatusLabel} / ${selectedWorkstream.stateLabel}`)
        )
      )
    ),
    React.createElement(
      'aside',
      { className: 'product-task-detail', 'aria-label': `${scenario.moduleId} selected workstream detail` },
      React.createElement('span', null, selectedWorkstream.priorityLabel),
      React.createElement('h3', null, selectedWorkstream.workstreamLabel),
      React.createElement('p', null, selectedWorkstream.blockerLabel),
      React.createElement('p', null, 'Local UI state only. Refresh resets selection. No live workflow, writeback, audit persistence, API call, or product behavior is performed.')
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

export function RemainingModuleVerticalSliceClient({ runtimeRoutes, shell }) {
  const scenario = getRemainingModuleVerticalSliceScenario(shell.moduleId);
  const screen = getRemainingModuleVerticalSliceScreen(shell.moduleId, shell.screenId);
  const [selectedWorkstreamKey, setSelectedWorkstreamKey] = useState(scenario?.workstreams[0]?.workstreamKey ?? '');
  const selectedWorkstream = useMemo(
    () => scenario?.workstreams.find((workstream) => workstream.workstreamKey === selectedWorkstreamKey) ?? scenario?.workstreams[0],
    [scenario, selectedWorkstreamKey]
  );
  const screenPanel = scenario?.screenPanels[shell.screenId];

  if (!scenario || !screen || !selectedWorkstream) {
    return React.createElement('div', { className: 'shell-page' }, React.createElement('p', null, 'Product behavior is not implemented.'));
  }

  return React.createElement(
    'div',
    { className: 'shell-page previsit-slice-page clinic-day-page remaining-module-product-page' },
    React.createElement(
      'header',
      { className: 'shell-topbar' },
      React.createElement('div', { className: 'shell-brand' }, React.createElement('strong', null, 'AURA ClinicOS'), React.createElement('span', null, `${scenario.title} synthetic product slice`)),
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
          'data-remaining-module-vertical-slice-id': scenario.scenarioId,
          'data-product-behavior-implemented': 'false'
        },
        React.createElement(
          'div',
          { className: 'shell-stack' },
          React.createElement(
            'section',
            { className: 'previsit-hero clinic-day-hero', 'aria-labelledby': `${shell.screenId}-remaining-title` },
            React.createElement('p', { className: 'product-eyebrow' }, scenario.title),
            React.createElement('h1', { id: `${shell.screenId}-remaining-title` }, screen.title),
            React.createElement('p', { className: 'product-subtitle' }, scenario.productBrief),
            React.createElement(
              'p',
              { className: 'product-safe-note' },
              'Synthetic review mode only. Local selection is allowed; live systems, finalization, routing, writeback, audit persistence, and product behavior remain disabled.'
            ),
            React.createElement(ContextTiles, { scenario, screenPanel, selectedWorkstream })
          ),
          React.createElement(ModuleTeamPanel, { scenario }),
          React.createElement(OperatingSpine, { scenario, selectedWorkstream }),
          React.createElement(WorkstreamSelector, { scenario, selectedWorkstreamKey, setSelectedWorkstreamKey }),
          React.createElement(ProductReadinessTiles, { scenario, selectedWorkstream }),
          React.createElement(WorkbenchPanel, { scenario, screenPanel, selectedWorkstream }),
          React.createElement(StatePackPanel, { scenario }),
          React.createElement(DisabledActions, { scenario }),
          React.createElement(TechnicalDrawer, { shell, scenario }),
          React.createElement('p', { className: 'visually-hidden' }, 'Product behavior is not implemented')
        )
      )
    )
  );
}
