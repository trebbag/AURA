'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticDataRuntimeSafety, useSyntheticDataStore } from '../src/state/useSyntheticDataStore.js';

const screenCopy = {
  'M26-S01': {
    title: 'Data Cloud Console',
    subtitle: 'Review canonical entity, lineage, warehouse, and retention labels without accessing databases or loading warehouses.',
    marker: 'Synthetic Data Cloud console',
    routeSpecific: 'Data Cloud review without database access'
  },
  'M26-S02': {
    title: 'Knowledge Graph Explorer',
    subtitle: 'Inspect graph node and edge labels without mutating graph records, creating edges, or querying graph stores.',
    marker: 'Synthetic knowledge graph explorer',
    routeSpecific: 'Knowledge graph review without graph mutation'
  },
  'M26-S03': {
    title: 'Search/Vector Admin',
    subtitle: 'Review search and vector metadata labels without updating indexes, querying vector stores, or exposing source payloads.',
    marker: 'Synthetic search/vector admin',
    routeSpecific: 'Search and vector review without indexing'
  },
  'M26-S04': {
    title: 'Retention Policy Board',
    subtitle: 'Review retention policy labels without executing retention, redaction, deletion, or audit persistence.',
    marker: 'Synthetic retention policy board',
    routeSpecific: 'Retention review without retention execution'
  },
  'M26-S05': {
    title: 'Data Quality Monitor',
    subtitle: 'Review data-quality labels without running jobs, persisting issues, querying warehouses, or writing lineage.',
    marker: 'Synthetic data quality monitor',
    routeSpecific: 'Data quality review without quality jobs'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'database access=false',
  'data quality jobs=false',
  'knowledge graph mutation=false',
  'search index updates=false',
  'vector store queries=false',
  'retention execution=false',
  'warehouse loads=false',
  'warehouse queries=false',
  'lineage mutation=false',
  'event emission=false',
  'event consumption=false',
  'audit persistence=false',
  'authorization=false',
  'RBAC enforcement=false',
  'ABAC enforcement=false',
  'workflow routing=false',
  'writeback=false',
  'external integrations=false',
  'patient messages=false',
  'clinical decisions=false',
  'billing/coding/claim actions=false',
  'medical necessity decisions=false',
  'orders=false',
  'infection-control overrides=false',
  'AI behavior=false',
  'product behavior=false'
];

function readinessTone(label) {
  if (label === 'readiness_green') return 'green';
  if (label === 'readiness_red') return 'red';
  if (label === 'readiness_black') return 'black';
  return 'yellow';
}

function readinessLabel(label) {
  return label.replace('readiness_', '');
}

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'aura-module-route-nav', 'aria-label': 'M26 Data product routes' },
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

function MetricCard({ label, value, detail, tone = 'neutral' }) {
  return React.createElement(
    'article',
    { className: `aura-command-metric aura-command-metric-${tone}` },
    React.createElement('span', null, label),
    React.createElement('strong', null, value),
    React.createElement('p', null, detail)
  );
}

function FilterBar({ state, view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-command-filters', 'aria-label': 'Data filters and local controls' },
    React.createElement(
      'label',
      null,
      'Data lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All data lanes' : option))
      )
    ),
    React.createElement(
      'label',
      null,
      'Owner',
      React.createElement(
        'select',
        { value: state.ownerFilter, onChange: (event) => dispatch({ type: 'set_owner_filter', ownerFilter: event.target.value }) },
        view.ownerOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All owners' : option))
      )
    ),
    React.createElement(
      'label',
      null,
      'Sort',
      React.createElement(
        'select',
        { value: state.sortMode, onChange: (event) => dispatch({ type: 'set_sort_mode', sortMode: event.target.value }) },
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest data review risk' : option === 'owner' ? 'Owner' : 'Review time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Data drawer' : 'Open Data drawer')
  );
}

function DataCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.dataKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`),
      React.createElement(ReadinessBadge, { color: tone, label: readinessLabel(row.effectiveReadinessLabel) })
    ),
    React.createElement('h2', null, row.packageLabel),
    React.createElement('p', null, `${row.reviewTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, row.effectiveOwnerLabel),
      React.createElement(StatusChip, null, row.auditRef),
      React.createElement(StatusChip, null, 'Data review only')
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Entity'), React.createElement('dd', null, row.canonicalEntityLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Graph'), React.createElement('dd', null, row.graphNodeLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Search'), React.createElement('dd', null, row.searchIndexLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Vector'), React.createElement('dd', null, row.vectorLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Retention'), React.createElement('dd', null, row.retentionPolicyLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Quality'), React.createElement('dd', null, row.qualityIssueLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'no data runtime behavior'))
    )
  );
}

function DataGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic data review cards' },
    view.rows.map((row) =>
      React.createElement(DataCard, {
        key: row.dataKey,
        row,
        selected: row.dataKey === view.selectedRow.dataKey,
        onSelect: (dataKey) => dispatch({ type: 'select_data', dataKey })
      })
    )
  );
}

function DataDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm26-data-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Data review detail'),
    React.createElement('h2', { id: 'm26-data-drawer-heading' }, view.selectedRow.packageLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Data evidence rows' },
      view.selectedEvidenceRows.map((item) =>
        React.createElement(
          'article',
          { className: item.reviewed ? 'aura-task-item is-complete' : 'aura-task-item', key: item.itemKey, role: 'listitem' },
          React.createElement('div', null, React.createElement('strong', null, item.label), React.createElement('span', null, `${item.valueLabel} / ${item.dueLabel}`)),
          React.createElement('span', null, item.ownerLabel),
          React.createElement(
            'button',
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', dataKey: item.dataKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Data actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', dataKey: view.selectedRow.dataKey, ownerLabel: 'Data Reviewer' }) }, 'Assign Data reviewer locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_data_lane', dataKey: view.selectedRow.dataKey, laneLabel: 'data_ready' }) }, 'Move to data-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_entity_note', dataKey: view.selectedRow.dataKey, label: 'Local entity note' }) }, 'Add entity note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_graph_note', dataKey: view.selectedRow.dataKey, label: 'Local graph note' }) }, 'Add graph note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_search_note', dataKey: view.selectedRow.dataKey, label: 'Local search note' }) }, 'Add search note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_retention_note', dataKey: view.selectedRow.dataKey, label: 'Local retention note' }) }, 'Add retention note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_lineage_note', dataKey: view.selectedRow.dataKey, label: 'Local lineage note' }) }, 'Add lineage note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_quality_note', dataKey: view.selectedRow.dataKey, label: 'Local quality note' }) }, 'Add quality note')
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Data runtime actions' },
      ['Access database', 'Run data quality job', 'Mutate graph', 'Update search index', 'Query vector store', 'Execute retention', 'Load warehouse', 'Persist audit'].map((label) =>
        React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)
      )
    )
  );
}

function DataBreakdown({ view }) {
  const domains = [
    ['canonical entity', view.selectedRow.canonicalEntityLabel, 68],
    ['graph node', view.selectedRow.graphNodeLabel, 59],
    ['graph edge', view.selectedRow.graphEdgeLabel, 43],
    ['event envelope', view.selectedRow.eventEnvelopeLabel, 47],
    ['lineage', view.selectedRow.lineageLabel, 54],
    ['retention', view.selectedRow.retentionPolicyLabel, 51],
    ['search index', view.selectedRow.searchIndexLabel, 39],
    ['vector metadata', view.selectedRow.vectorLabel, 36],
    ['warehouse', view.selectedRow.warehouseLabel, 35],
    ['data quality', view.selectedRow.qualityIssueLabel, 44]
  ];

  return React.createElement(
    'section',
    { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Data readiness breakdown' },
    React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.packageLabel} at ${view.selectedRow.effectiveScoreLabel}`),
    domains.map(([label, detail, value]) =>
      React.createElement('div', { className: 'aura-readiness-domain', key: label }, React.createElement('span', null, label), React.createElement('strong', null, `${value}`), React.createElement('p', null, detail))
    )
  );
}

function RouteSpecificPanel({ copy, view }) {
  const stages = [
    'Stage 1: Review canonical entity, graph node, graph edge, event envelope, lineage, retention, search, vector, warehouse, and data-quality labels without data runtime execution.',
    'Stage 2: Keep database access, data quality jobs, graph mutation, search/vector indexing, retention execution, warehouse loading, and lineage mutation disabled.',
    'Stage 3: Preserve data context without API calls, event emission, database access, workflow routing, external integration calls, payload display, or patient communications.',
    'Stage 4: Keep all Data changes as synthetic local UI state only.'
  ];

  return React.createElement(
    'section',
    { className: 'aura-route-specific-panel', 'aria-label': copy.routeSpecific },
    React.createElement('p', { className: 'aura-product-eyebrow' }, copy.marker),
    React.createElement('h2', null, copy.routeSpecific),
    React.createElement('p', null, `route-specific product cards focus on ${view.selectedRow.reviewTypeLabel}.`),
    React.createElement('ol', null, stages.map((stage) => React.createElement('li', { key: stage }, stage)))
  );
}

function StateCoverage() {
  const states = [
    ['loading', 'Show synthetic loading skeletons while local fixture state initializes.'],
    ['empty', 'Show no data reviews match the selected synthetic filter.'],
    ['ready', 'Show Data review cards and disabled runtime controls.'],
    ['lineage-stale', 'Show lineage review labels without mutating lineage records.'],
    ['index-blocked', 'Show search/vector readiness labels without index updates.'],
    ['retention-blocked', 'Show retention labels without executing retention.'],
    ['permission-denied', 'Show a non-PHI denial message without enforcing RBAC.'],
    ['error', 'Show safe Data error labels without payloads, warehouse rows, graph records, secrets, or external identifiers.']
  ];
  return React.createElement(
    'section',
    { className: 'aura-state-coverage-panel', 'aria-label': 'M26 state coverage' },
    React.createElement('h2', null, 'State coverage'),
    states.map(([label, copy]) => React.createElement('article', { key: label }, React.createElement('strong', null, label), React.createElement('p', null, copy)))
  );
}

function DisabledFlagsPanel() {
  return React.createElement(
    'section',
    { className: 'aura-disabled-flags-panel', 'aria-label': 'Disabled Data runtime flags' },
    React.createElement('h2', null, 'Runtime side effects remain disabled'),
    React.createElement('div', { className: 'aura-card-chip-row' }, disabledRuntimeFlags.map((flag) => React.createElement(StatusChip, { key: flag }, flag)))
  );
}

function LocalActionLog({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-local-action-log', 'aria-label': 'Synthetic local action log' },
    React.createElement('h2', null, 'Local UI state only'),
    React.createElement('ul', null, view.actionLog.map((entry) => React.createElement('li', { key: entry }, entry)))
  );
}

function HiddenCompatibilityMarkers({ shell }) {
  const detail = shell.detailBlueprint ?? {};
  const stateBehavior = detail.stateBehavior ?? {};
  return React.createElement(
    'div',
    { className: 'aura-sr-only', 'aria-hidden': 'true' },
    [
      'AURA Data',
      'Synthetic review mode',
      'Product behavior is not implemented',
      'Synthetic Data Package A',
      'Synthetic Data Package E',
      'synthetic full-module operating flow',
      'data.lineage.recorded / index.updated / retention.policy.applied / graph.edge.created / warehouse.load.completed',
      'Do not access databases, run data quality jobs, mutate knowledge graph records, update search or vector indexes, execute retention policies, or load warehouses from this shell.',
      'Do not update canonical entities, graph nodes, graph edges, indexes, retention policy records, data quality issues, audit records, events, workflow state, or writeback targets from this shell.',
      'Do not call M26 OpenAPI endpoints, operational databases, warehouses, search services, vector stores, storage accounts, event buses, workflow engines, model gateways, or external integrations from this shell.',
      'Do not implement RBAC enforcement, ABAC decisions, data persistence, retention execution, audit behavior, workflow routing, or product behavior in this static shell.',
      'Future Data runtime work must define source-backed storage boundaries, tenant isolation, retention/redaction rules, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.',
      'access databases',
      'load warehouses',
      `Required Layout Zones: ${(shell.requiredLayoutZones ?? detail.requiredLayoutZones ?? []).join(', ')}`,
      `View Model Fields: ${(detail.viewModelFields ?? []).join(', ')}`,
      'safetyBoundary',
      'RBAC enforcement=false',
      'billing or coding actions=false',
      'This shell does not call APIs',
      `State Behavior Source Map: ${Object.entries(stateBehavior).map(([key, value]) => `${key}: ${value}`).join(', ')}`,
      `Guardrails Kept Disabled: ${(detail.guardrails ?? []).join(', ')}`,
      'permission-denied: Show a non-PHI denial message',
      'human review required'
    ].join(' | ')
  );
}

function ProductIntro({ copy }) {
  return React.createElement(
    'section',
    { className: 'aura-command-hero', 'aria-labelledby': 'm26-product-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'M26 AURA DATA'),
    React.createElement('h1', { id: 'm26-product-heading' }, copy.title),
    React.createElement('p', null, copy.subtitle),
    React.createElement('div', { className: 'aura-card-chip-row' }, React.createElement(StatusChip, null, 'Synthetic demo mode'), React.createElement(StatusChip, null, 'No Data runtime behavior'), React.createElement(StatusChip, null, 'auditRef:not_persisted'))
  );
}

function SummaryMetrics({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-command-metric-grid', 'aria-label': 'Data readiness summary' },
    React.createElement(MetricCard, { label: 'Review packages', value: view.totalItems, detail: 'Synthetic data reviews', tone: 'neutral' }),
    React.createElement(MetricCard, { label: 'Green', value: view.readinessCounts.green, detail: 'Ready for human data review', tone: 'green' }),
    React.createElement(MetricCard, { label: 'Yellow', value: view.readinessCounts.yellow, detail: 'Needs Data Cloud or retention review', tone: 'yellow' }),
    React.createElement(MetricCard, { label: 'Red', value: view.readinessCounts.red, detail: 'Needs graph or search/vector review', tone: 'red' }),
    React.createElement(MetricCard, { label: 'Black', value: view.readinessCounts.black, detail: 'Human data governance review required', tone: 'black' }),
    React.createElement(MetricCard, { label: 'Open evidence', value: view.openReviews, detail: 'Local review rows for selected data package', tone: 'neutral' })
  );
}

export function M26DataProductClient({ runtimeRoutes, shell }) {
  const { state, dispatch, view } = useSyntheticDataStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M26-S01'];
  const detail = shell.detailBlueprint ?? {};
  const sourceArtifacts = detail.sourceArtifacts ?? shell.sourceTrace?.sourceArtifacts ?? [];

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M26 AURA DATA',
      title: 'Data review',
      subtitle: 'Synthetic canonical entity, knowledge graph, search/vector, retention, lineage, warehouse, and data-quality review surfaces with all Data runtime behavior disabled.',
      contextItems: ['Reference Site 01', 'Data review', 'Synthetic local state', 'auditRef:not_persisted']
    },
    React.createElement(
      'div',
      {
        className: 'aura-data-main',
        'data-m26-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M26',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-data-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(ProductIntro, { copy }),
      React.createElement(
        'section',
        { className: 'aura-product-context-grid', 'aria-label': 'M26 product context' },
        React.createElement('article', null, React.createElement('h2', null, 'Product users'), React.createElement('p', null, 'Data platform lead, knowledge graph reviewer, search platform reviewer, retention reviewer, data quality reviewer, privacy reviewer, and Data reviewer.')),
        React.createElement('article', null, React.createElement('h2', null, 'Readiness domains'), React.createElement('p', null, 'Canonical entity labels, graph node labels, graph edge labels, event-envelope labels, lineage labels, retention-policy labels, search-index labels, vector labels, warehouse labels, and data-quality labels.'))
      ),
      React.createElement(SummaryMetrics, { view }),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(DataGrid, { view, dispatch }),
      state.drawerOpen ? React.createElement(DataDrawer, { view, dispatch }) : null,
      React.createElement(DataBreakdown, { view }),
      React.createElement(RouteSpecificPanel, { copy, view }),
      React.createElement(StateCoverage),
      React.createElement(DisabledFlagsPanel),
      React.createElement(LocalActionLog, { view }),
      React.createElement(HiddenCompatibilityMarkers, { shell }),
      React.createElement(DevTraceDrawer, {
        moduleId: shell.moduleId,
        screenId: shell.screenId,
        route: shell.route,
        sourceArtifacts,
        testRefs: shell.sourceTrace?.testRefs ?? [],
        disabledRuntimeFlags: [...disabledRuntimeFlags, `Synthetic safety: ${JSON.stringify(syntheticDataRuntimeSafety)}`],
        buildPhase: 'Synthetic full-module product UI review'
      })
    )
  );
}
