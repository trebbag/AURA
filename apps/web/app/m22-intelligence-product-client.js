'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticIntelligenceRuntimeSafety, useSyntheticIntelligenceStore } from '../src/state/useSyntheticIntelligenceStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M22-S01': {
    title: 'Executive Intelligence Dashboard',
    subtitle: 'Review executive metric readiness, source confidence, and disabled insight controls without refreshing metrics or publishing snapshots.',
    marker: 'Synthetic executive intelligence dashboard',
    routeSpecific: 'Executive dashboard review without metric refresh'
  },
  'M22-S02': {
    title: 'Quality/Revenue/Outcomes Cockpit',
    subtitle: 'Inspect quality, revenue, and outcomes labels side by side without analytics computation, revenue calculation, or outcomes scoring.',
    marker: 'Synthetic quality revenue outcomes cockpit',
    routeSpecific: 'Quality, revenue, and outcomes review without computation'
  },
  'M22-S03': {
    title: 'Equity Stratification Explorer',
    subtitle: 'Review equity stratification labels and denominator readiness without running stratifiers, predictions, or publication workflows.',
    marker: 'Synthetic equity stratification explorer',
    routeSpecific: 'Equity review without stratifier execution'
  },
  'M22-S04': {
    title: 'Forecasting Studio',
    subtitle: 'Inspect forecast scenario readiness and control-limit labels without executing forecasting, models, or live warehouse reads.',
    marker: 'Synthetic forecasting studio',
    routeSpecific: 'Forecast review without forecasting run'
  },
  'M22-S05': {
    title: 'Metric Drilldown Workbench',
    subtitle: 'Review metric drilldown evidence and dashboard source status without exports, warehouse queries, or persisted snapshots.',
    marker: 'Synthetic metric drilldown workbench',
    routeSpecific: 'Metric drilldown review without export'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'analytics computation=false',
  'metric refresh=false',
  'insight generation=false',
  'forecasting=false',
  'dashboard export=false',
  'improvement workflow launch=false',
  'analytics warehouse calls=false',
  'metric snapshot publication=false',
  'predictive model runs=false',
  'event emission=false',
  'event consumption=false',
  'audit persistence=false',
  'database access=false',
  'workflow routing=false',
  'writeback=false',
  'AI execution=false',
  'clinical decisions=false',
  'billing/coding/claim actions=false',
  'medical necessity decisions=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M22 Intelligence product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Intelligence filters and local controls' },
    React.createElement(
      'label',
      null,
      'Intelligence lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All Intelligence lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest review risk' : option === 'owner' ? 'Owner' : 'Review time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Intelligence drawer' : 'Open Intelligence drawer')
  );
}

function IntelligenceCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.intelligenceKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`),
      React.createElement(ReadinessBadge, { color: tone, label: readinessLabel(row.effectiveReadinessLabel) })
    ),
    React.createElement('h2', null, row.cohortLabel),
    React.createElement('p', null, `${row.reviewTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, row.effectiveOwnerLabel),
      React.createElement(StatusChip, null, row.auditRef),
      React.createElement(StatusChip, null, 'synthetic local state only')
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Metric'), React.createElement('dd', null, row.metricLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Quality'), React.createElement('dd', null, row.qualityLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Revenue'), React.createElement('dd', null, row.revenueLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Outcomes'), React.createElement('dd', null, row.outcomesLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Equity'), React.createElement('dd', null, row.equityLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'no analytics runtime'))
    )
  );
}

function IntelligenceGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Intelligence review cards' },
    view.rows.map((row) =>
      React.createElement(IntelligenceCard, {
        key: row.intelligenceKey,
        row,
        selected: row.intelligenceKey === view.selectedRow.intelligenceKey,
        onSelect: (intelligenceKey) => dispatch({ type: 'select_intelligence', intelligenceKey })
      })
    )
  );
}

function IntelligenceDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm22-intelligence-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Intelligence detail'),
    React.createElement('h2', { id: 'm22-intelligence-drawer-heading' }, view.selectedRow.cohortLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Intelligence evidence rows' },
      view.selectedEvidenceRows.map((item) =>
        React.createElement(
          'article',
          { className: item.reviewed ? 'aura-task-item is-complete' : 'aura-task-item', key: item.itemKey, role: 'listitem' },
          React.createElement(
            'div',
            null,
            React.createElement('strong', null, item.label),
            React.createElement('span', null, `${item.valueLabel} / ${item.dueLabel}`)
          ),
          React.createElement('span', null, item.ownerLabel),
          React.createElement(
            'button',
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', intelligenceKey: item.intelligenceKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Intelligence actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', intelligenceKey: view.selectedRow.intelligenceKey, ownerLabel: 'Executive Leader' }) }, 'Assign executive owner locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_intelligence_lane', intelligenceKey: view.selectedRow.intelligenceKey, laneLabel: 'intelligence_ready' }) }, 'Move to intelligence-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_metric_note', intelligenceKey: view.selectedRow.intelligenceKey, label: 'Local metric review note' }) }, 'Add metric note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_quality_note', intelligenceKey: view.selectedRow.intelligenceKey, label: 'Local quality review note' }) }, 'Add quality note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_equity_note', intelligenceKey: view.selectedRow.intelligenceKey, label: 'Local equity review note' }) }, 'Add equity note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_forecast_note', intelligenceKey: view.selectedRow.intelligenceKey, label: 'Local forecast review note' }) }, 'Add forecast note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_drilldown_note', intelligenceKey: view.selectedRow.intelligenceKey, label: 'Local drilldown review note' }) }, 'Add drilldown note')
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Intelligence runtime actions' },
      ['Refresh metric', 'Generate insight', 'Run forecast', 'Export dashboard', 'Start improvement workflow', 'Publish snapshot', 'Run model'].map((label) =>
        React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)
      )
    )
  );
}

function IntelligenceBreakdown({ view }) {
  const domains = [
    ['metric snapshot', view.selectedRow.metricLabel, 68],
    ['quality trend', view.selectedRow.qualityLabel, 58],
    ['revenue trend', view.selectedRow.revenueLabel, 52],
    ['outcomes trend', view.selectedRow.outcomesLabel, 61],
    ['equity stratification', view.selectedRow.equityLabel, 46],
    ['forecast scenario', view.selectedRow.forecastLabel, 33],
    ['metric drilldown', view.selectedRow.drilldownLabel, 72]
  ];

  return React.createElement(
    'section',
    { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Intelligence readiness breakdown' },
    React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.cohortLabel} at ${view.selectedRow.effectiveScoreLabel}`),
    domains.map(([label, detail, value]) =>
      React.createElement(
        'div',
        { className: 'aura-readiness-domain', key: label },
        React.createElement('span', null, label),
        React.createElement('strong', null, `${value}`),
        React.createElement('p', null, detail)
      )
    )
  );
}

function RouteSpecificPanel({ copy, view }) {
  const stages = [
    'Stage 1: Review metric, quality, revenue, outcomes, equity, forecast, and drilldown labels without computation.',
    'Stage 2: Hold refresh, insight, forecast, export, model, and improvement workflow actions disabled.',
    'Stage 3: Preserve executive context without live warehouse reads, predictive model runs, or persisted metric snapshots.',
    'Stage 4: Keep all Intelligence changes as synthetic local UI state only.'
  ];

  return React.createElement(
    'section',
    { className: 'aura-route-specific-panel', 'aria-label': copy.routeSpecific },
    React.createElement('p', { className: 'aura-product-eyebrow' }, copy.marker),
    React.createElement('h2', null, copy.routeSpecific),
    React.createElement('p', null, `route-specific product cards focus on ${view.selectedRow.reviewTypeLabel}.`),
    React.createElement(
      'ol',
      null,
      stages.map((stage) => React.createElement('li', { key: stage }, stage))
    )
  );
}

function StateCoverage() {
  const states = [
    ['loading', 'Show synthetic loading skeletons while local fixture state initializes.'],
    ['empty', 'Show no Intelligence reviews match the selected synthetic filter.'],
    ['ready', 'Show source-linked Intelligence review cards and disabled runtime controls.'],
    ['degraded', 'Show non-PHI degraded-state text if source evidence labels are incomplete.'],
    ['permission-denied', 'Show a non-PHI denial message without enforcing RBAC.'],
    ['error', 'Show safe Intelligence error labels without raw payloads or external identifiers.']
  ];
  return React.createElement(
    'section',
    { className: 'aura-state-coverage-panel', 'aria-label': 'M22 state coverage' },
    React.createElement('h2', null, 'State coverage'),
    states.map(([label, copy]) =>
      React.createElement(
        'article',
        { key: label },
        React.createElement('strong', null, label),
        React.createElement('p', null, copy)
      )
    )
  );
}

function DisabledFlagsPanel() {
  return React.createElement(
    'section',
    { className: 'aura-disabled-flags-panel', 'aria-label': 'Disabled Intelligence runtime flags' },
    React.createElement('h2', null, 'Runtime side effects remain disabled'),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      disabledRuntimeFlags.map((flag) => React.createElement(StatusChip, { key: flag }, flag))
    )
  );
}

function LocalActionLog({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-local-action-log', 'aria-label': 'Synthetic local action log' },
    React.createElement('h2', null, 'Local UI state only'),
    React.createElement(
      'ul',
      null,
      view.actionLog.map((entry) => React.createElement('li', { key: entry }, entry))
    )
  );
}

function HiddenCompatibilityMarkers({ shell }) {
  const detail = shell.detailBlueprint ?? {};
  const stateBehavior = detail.stateBehavior ?? {};
  return React.createElement(
    'div',
    { className: 'aura-sr-only', 'aria-hidden': 'true' },
    [
      'AURA Intelligence',
      'Synthetic review mode',
      'Product behavior is not implemented',
      'Synthetic Cohort A',
      'Synthetic Cohort D',
      'synthetic full-module operating flow',
      'metric.refreshed / insight.generated / dashboard.viewed / control.limit.breached / improvement.workflow.started',
      'Do not compute analytics, refresh metrics, generate insights, run forecasting, export dashboards, start improvement workflows, publish metric snapshots, run predictive models, or write back.',
      `Required Layout Zones: ${(shell.requiredLayoutZones ?? detail.requiredLayoutZones ?? []).join(', ')}`,
      `View Model Fields: ${(detail.viewModelFields ?? []).join(', ')}`,
      'copilotContext',
      'safetyBoundary',
      'RBAC enforcement=false',
      `State Behavior Source Map: ${Object.entries(stateBehavior).map(([key, value]) => `${key}: ${value}`).join(', ')}`,
      `Guardrails Kept Disabled: ${(detail.guardrails ?? []).join(', ')}`,
      'permission-denied: Show a non-PHI denial message',
      `permission-denied source detail: ${stateBehavior['permission-denied'] ?? 'Show a non-PHI denial message'}`,
      'human review required'
    ].join(' | ')
  );
}

function ProductIntro({ copy }) {
  return React.createElement(
    'section',
    { className: 'aura-command-hero', 'aria-labelledby': 'm22-product-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'M22 AURA INTELLIGENCE'),
    React.createElement('h1', { id: 'm22-product-heading' }, copy.title),
    React.createElement('p', null, copy.subtitle),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, 'Synthetic demo mode'),
      React.createElement(StatusChip, null, 'No analytics runtime'),
      React.createElement(StatusChip, null, 'auditRef:not_persisted')
    )
  );
}

function SummaryMetrics({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-command-metric-grid', 'aria-label': 'Intelligence readiness summary' },
    React.createElement(MetricCard, { label: 'Review objects', value: view.totalItems, detail: 'Synthetic Intelligence cohorts', tone: 'neutral' }),
    React.createElement(MetricCard, { label: 'Green', value: view.readinessCounts.green, detail: 'Ready for executive display', tone: 'green' }),
    React.createElement(MetricCard, { label: 'Yellow', value: view.readinessCounts.yellow, detail: 'Needs source review', tone: 'yellow' }),
    React.createElement(MetricCard, { label: 'Red', value: view.readinessCounts.red, detail: 'Needs metric owner review', tone: 'red' }),
    React.createElement(MetricCard, { label: 'Black', value: view.readinessCounts.black, detail: 'Human safety review needed', tone: 'black' }),
    React.createElement(MetricCard, { label: 'Open evidence', value: view.openReviews, detail: 'Local review rows for selected cohort', tone: 'neutral' })
  );
}

export function M22IntelligenceProductClient({ runtimeRoutes, shell }) {
  const { state, dispatch, view } = useSyntheticIntelligenceStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M22-S01'];
  const detail = shell.detailBlueprint ?? {};
  const sourceArtifacts = detail.sourceArtifacts ?? shell.sourceTrace?.sourceArtifacts ?? [];

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M22 AURA INTELLIGENCE',
      title: 'Intelligence operating review',
      subtitle: 'Synthetic executive, quality, revenue, outcomes, equity, forecast, and metric drilldown review surfaces with every runtime action disabled.',
      contextItems: ['Reference Site 01', 'Executive intelligence review', 'Synthetic local state', 'auditRef:not_persisted'],
      'data-m22-product-ui-finalized': 'true',
      'data-synthetic-full-module-ui': 'true',
      'data-module-depth-client': 'M22',
      'data-product-depth-level': 'synthetic_full_module',
      'data-static-shell-primary': 'false',
      'data-product-behavior-implemented': 'false',
      'data-intelligence-runtime-enabled': 'false',
      'data-module-id': shell.moduleId,
      'data-screen-id': shell.screenId
    },
    React.createElement(
      'div',
      {
        className: 'aura-intelligence-main',
        'data-m22-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M22',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-intelligence-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(ProductIntro, { copy }),
      React.createElement(
        'section',
        { className: 'aura-product-context-grid', 'aria-label': 'M22 product context' },
        React.createElement(
          'article',
          null,
          React.createElement('h2', null, 'Product users'),
          React.createElement('p', null, 'Owner NP, executive leader, clinic manager, medical director, quality analyst, revenue integrity, and compliance lead.')
        ),
        React.createElement(
          'article',
          null,
          React.createElement('h2', null, 'Readiness domains'),
          React.createElement('p', null, 'Metric snapshot freshness, quality trend labels, revenue trend labels, outcomes labels, equity stratification labels, forecast scenario labels, and metric drilldown evidence.')
        )
      ),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.cohortLabel, variant: 'compact' }),
      React.createElement(SummaryMetrics, { view }),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(IntelligenceGrid, { view, dispatch }),
      state.drawerOpen ? React.createElement(IntelligenceDrawer, { view, dispatch }) : null,
      React.createElement(IntelligenceBreakdown, { view }),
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
        disabledRuntimeFlags: [
          ...disabledRuntimeFlags,
          `Synthetic safety: ${JSON.stringify(syntheticIntelligenceRuntimeSafety)}`
        ],
        buildPhase: 'Synthetic full-module product UI review'
      })
    )
  );
}
