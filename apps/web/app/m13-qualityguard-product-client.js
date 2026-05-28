'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { getM13SyntheticQualityGuardScreen, m13SyntheticQualityGuardScenario } from '../src/m13-synthetic-qualityguard-slice.mjs';
import { syntheticQualityGuardRuntimeSafety, useSyntheticQualityGuardStore } from '../src/state/useSyntheticQualityGuardStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M13-S01': {
    title: 'QualityGuard Registry',
    subtitle: 'Review synthetic quality-readiness packets and source labels without evaluating measures, closing gaps, or publishing reports.'
  },
  'M13-S02': {
    title: 'Care-Gap Workbench',
    subtitle: 'Prepare care-gap context for staff and NP review only. No gap is classified, closed, excluded, or routed.'
  },
  'M13-S03': {
    title: 'Measure Definition Studio',
    subtitle: 'Inspect measure draft boundaries and source metadata without configuration simulation, version publishing, or score calculation.'
  },
  'M13-S04': {
    title: 'Structured Exclusion Panel',
    subtitle: 'Show exclusion placeholders and human-review requirements without recording exclusions, declinations, or clinical appropriateness.'
  },
  'M13-S05': {
    title: 'Outcome Trend Explorer',
    subtitle: 'Show trend scaffolding and source freshness labels without refreshing metrics, calculating quality scores, or exporting reports.'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'event emission=false',
  'measure evaluation=false',
  'care-gap classification=false',
  'quality task creation=false',
  'exclusion recording=false',
  'declination recording=false',
  'care-gap closure=false',
  'measure publishing=false',
  'quality score calculation=false',
  'registry export=false',
  'quality report submission=false',
  'quality outreach=false',
  'clinical appropriateness determination=false',
  'audit persistence=false',
  'database access=false',
  'workflow routing=false',
  'writeback=false',
  'patient messaging=false',
  'AI execution=false',
  'product behavior=false'
];

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'aura-module-route-nav', 'aria-label': 'M13 QualityGuard product routes' },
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

function readinessTone(label) {
  if (label === 'readiness_green') return 'green';
  if (label === 'readiness_red') return 'red';
  if (label === 'readiness_black') return 'black';
  return 'yellow';
}

function readinessLabel(label) {
  return label.replace('readiness_', '');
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
    { className: 'aura-command-filters', 'aria-label': 'QualityGuard filters and local controls' },
    React.createElement(
      'label',
      null,
      'Quality lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All quality lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest quality risk' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close quality drawer' : 'Open quality drawer')
  );
}

function QualityCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.qualityKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`),
      React.createElement(ReadinessBadge, { color: tone, label: readinessLabel(row.effectiveReadinessLabel) })
    ),
    React.createElement('h2', null, row.visitLabel),
    React.createElement('p', null, `${row.visitTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, row.effectiveOwnerLabel),
      React.createElement(StatusChip, null, row.npOwnerLabel),
      React.createElement(StatusChip, null, row.auditRef)
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Measure'), React.createElement('dd', null, row.measureContextLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Care gap'), React.createElement('dd', null, row.careGapLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Exclusion'), React.createElement('dd', null, row.exclusionLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Trend'), React.createElement('dd', null, row.trendLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Source'), React.createElement('dd', null, row.sourceStatusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function QualityGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic QualityGuard readiness cards' },
    view.rows.map((row) =>
      React.createElement(QualityCard, {
        key: row.qualityKey,
        row,
        selected: row.qualityKey === view.selectedRow.qualityKey,
        onSelect: (qualityKey) => dispatch({ type: 'select_quality_item', qualityKey })
      })
    )
  );
}

function QualityDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm13-quality-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected quality readiness detail'),
    React.createElement('h2', { id: 'm13-quality-drawer-heading' }, view.selectedRow.visitLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveQualityScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic QualityGuard evidence rows' },
      view.selectedEvidenceRows.map((item) =>
        React.createElement(
          'article',
          { className: item.reviewed ? 'aura-task-item is-complete' : 'aura-task-item', key: item.itemKey, role: 'listitem' },
          React.createElement(
            'div',
            null,
            React.createElement('strong', null, item.label),
            React.createElement('span', null, `${item.valueLabel} / due ${item.dueLabel}`)
          ),
          React.createElement('span', null, item.ownerLabel),
          React.createElement(
            'button',
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', qualityKey: item.qualityKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-inline-actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', qualityKey: view.selectedRow.qualityKey, ownerLabel: 'Quality Lead' }) }, 'Assign Quality Lead locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_quality_lane', qualityKey: view.selectedRow.qualityKey, laneLabel: 'gap_review' }) }, 'Move to gap review locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_gap_note', qualityKey: view.selectedRow.qualityKey, label: 'Local care-gap review note' }) }, 'Add care-gap note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_exclusion_note', qualityKey: view.selectedRow.qualityKey, label: 'Local exclusion review note' }) }, 'Add exclusion note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_trend_note', qualityKey: view.selectedRow.qualityKey, label: 'Local trend review note' }) }, 'Add trend note')
    )
  );
}

function DistributionPanel({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-readiness-distribution', 'aria-label': 'QualityGuard readiness distribution' },
    view.readinessDistribution.map((item) =>
      React.createElement(
        'article',
        { key: item.readinessLabel },
        React.createElement(ReadinessBadge, { color: readinessTone(item.readinessLabel), label: readinessLabel(item.readinessLabel) }),
        React.createElement('strong', null, `${item.count}`)
      )
    )
  );
}

function RegistryPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm13-registry-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Measure context registry without determination'),
    React.createElement('h2', { id: 'm13-registry-title' }, 'Synthetic QualityGuard registry'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      view.laneDistribution.map((lane) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: lane.laneLabel },
          React.createElement('span', null, 'Quality lane'),
          React.createElement('strong', null, lane.laneLabel),
          React.createElement('em', null, `${lane.count} synthetic visits`),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', qualityKey: view.selectedRow.qualityKey, sectionKey: lane.laneLabel }) }, 'Mark lane reviewed locally')
        )
      )
    )
  );
}

function CareGapPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm13-care-gap-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Care-gap review without classification'),
    React.createElement('h2', { id: 'm13-care-gap-title' }, 'Synthetic care-gap workbench'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      [view.selectedRow.careGapLabel, 'visit readiness dependency label', 'NP review needed label', 'classify and close gap disabled'].map((label) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: label },
          React.createElement('span', null, 'Care-gap context'),
          React.createElement('strong', null, label),
          React.createElement('em', null, 'human review required')
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_gap_note', qualityKey: view.selectedRow.qualityKey, label: 'Local care-gap context note' }) }, 'Add care-gap note locally')
  );
}

function MeasurePanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm13-measure-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Measure draft boundary'),
    React.createElement('h2', { id: 'm13-measure-title' }, 'Synthetic measure definition studio'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      ['measureContextLabel', 'sourceStatusLabel', 'crossModuleLabel', 'trendLabel'].map((field) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: field },
          React.createElement('h3', null, field),
          React.createElement('p', null, view.selectedRow[field]),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', qualityKey: view.selectedRow.qualityKey, sectionKey: field }) }, 'Review locally')
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_measure_note', qualityKey: view.selectedRow.qualityKey, label: 'Local measure boundary note' }) }, 'Add measure note locally')
  );
}

function ExclusionPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm13-exclusion-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Exclusion placeholder without recording'),
    React.createElement('h2', { id: 'm13-exclusion-title' }, 'Synthetic structured exclusion review'),
    React.createElement(
      'ol',
      { className: 'workflow-compact-stepper', 'aria-label': 'Structured exclusion review boundary steps' },
      ['Exclusion evidence label only', 'Human review state label', 'Audit not persisted', 'Record exclusion disabled'].map((step) =>
        React.createElement(
          'li',
          { className: 'workflow-compact-phase', key: step },
          React.createElement('span', null, 'Review'),
          React.createElement('strong', null, step),
          React.createElement('em', null, view.selectedRow.visitLabel)
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_exclusion_note', qualityKey: view.selectedRow.qualityKey, label: 'Local exclusion placeholder note' }) }, 'Add exclusion note locally')
  );
}

function TrendPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-huddle-list', 'aria-label': 'Synthetic outcome trend explorer' },
    [view.selectedRow.trendLabel, 'registry context label', 'no quality score calculation', 'export report disabled'].map((label, index) =>
      React.createElement(
        'article',
        { className: 'aura-huddle-issue-card', key: label },
        React.createElement(
          'div',
          { className: 'aura-card-topline' },
          React.createElement('span', null, `Trend item ${index + 1}`),
          React.createElement(StatusChip, { tone: 'yellow' }, 'human review required')
        ),
        React.createElement('h2', null, label),
        React.createElement('p', null, `${view.selectedRow.visitLabel} / ${view.selectedRow.effectiveOwnerLabel}`),
        React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_trend_note', qualityKey: view.selectedRow.qualityKey, label: 'Local outcome trend note' }) }, 'Add local trend note')
      )
    )
  );
}

function ScreenSpecificWorkbench({ shell, view, dispatch }) {
  if (shell.screenId === 'M13-S02') return React.createElement(CareGapPanel, { view, dispatch });
  if (shell.screenId === 'M13-S03') return React.createElement(MeasurePanel, { view, dispatch });
  if (shell.screenId === 'M13-S04') return React.createElement(ExclusionPanel, { view, dispatch });
  if (shell.screenId === 'M13-S05') return React.createElement(TrendPanel, { view, dispatch });
  return React.createElement(RegistryPanel, { view, dispatch });
}

function StateCoveragePanel() {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm13-state-coverage-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'PHI-safe state coverage'),
    React.createElement('h2', { id: 'm13-state-coverage-title' }, 'QualityGuard state coverage'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      m13SyntheticQualityGuardScenario.statePack.map((state) =>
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

function SourceDetail({ shell }) {
  const detailBlueprint = shell.detailBlueprint;
  if (!detailBlueprint) return null;

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-label': 'Source-specified M13 QualityGuard detail' },
    React.createElement('p', { className: 'shell-trace' }, 'static source detail preserved in developer controls'),
    React.createElement('p', { className: 'visually-hidden' }, 'safetyBoundary: API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / measure evaluation=false / care-gap classification=false / exclusion recording=false / quality score calculation=false / quality report submission=false / writeback=false / product behavior=false'),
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
      )
    )
  );
}

function DisabledActionRail() {
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': 'Disabled QualityGuard actions' },
    React.createElement('h2', null, 'Disabled QualityGuard actions'),
    m13SyntheticQualityGuardScenario.disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

export function M13QualityGuardProductClient({ runtimeRoutes, shell }) {
  const screen = getM13SyntheticQualityGuardScreen(shell.screenId);
  const screenPanel = m13SyntheticQualityGuardScenario.screenPanels[shell.screenId];
  const copy = screenCopy[shell.screenId] ?? { title: shell.screenName, subtitle: 'Synthetic QualityGuard product surface.' };
  const { state, view, dispatch } = useSyntheticQualityGuardStore();

  return React.createElement(
    'div',
    {
      className: 'aura-product-module-page m13-qualityguard-product-page',
      'data-module-id': shell.moduleId,
      'data-screen-id': shell.screenId,
      'data-route': shell.route,
      'data-m13-product-ui-finalized': 'true',
      'data-static-shell-primary': 'false',
      'data-product-behavior-implemented': 'false',
      'data-m13-qualityguard-scenario-id': m13SyntheticQualityGuardScenario.scenarioId,
      'data-synthetic-qualityguard-safety': JSON.stringify(syntheticQualityGuardRuntimeSafety)
    },
    React.createElement(
      AuraProductShell,
      {
        eyebrow: 'AURA QualityGuard',
        title: copy.title,
        subtitle: copy.subtitle,
        contextItems: [
          m13SyntheticQualityGuardScenario.siteLabel,
          'Tomorrow quality readiness',
          'Synthetic local state',
          'auditRef:not_persisted'
        ],
        trace: React.createElement(
          React.Fragment,
          null,
          React.createElement(DevTraceDrawer, {
            moduleId: shell.moduleId,
            screenId: shell.screenId,
            route: shell.route,
            sourceArtifacts: m13SyntheticQualityGuardScenario.sourceArtifacts,
            testRefs: shell.sourceTrace.testRefs,
            disabledRuntimeFlags,
            buildPhase: 'Phase 2 Product UI Recovery / M13 full module review'
          }),
          React.createElement(SourceDetail, { shell })
        )
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('p', { className: 'visually-hidden' }, 'Synthetic review mode'),
      React.createElement('p', { className: 'visually-hidden' }, 'Synthetic QualityGuard readiness board'),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.visitLabel, variant: 'compact' }),
      React.createElement(
        'section',
        { className: 'aura-command-summary', 'aria-label': 'M13 QualityGuard operational summary' },
        React.createElement(MetricCard, { label: 'Synthetic visits', value: `${view.allRows.length}`, detail: 'Quality labels only', tone: 'green' }),
        React.createElement(MetricCard, { label: 'Open quality risk', value: `${view.openQualityRiskCount}`, detail: 'Human review labels', tone: view.openQualityRiskCount > 0 ? 'red' : 'green' }),
        React.createElement(MetricCard, { label: 'Evidence reviewed', value: `${view.reviewedEvidenceCount}`, detail: 'Local demo state only', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'Trend notes', value: `${view.trendNoteCount}`, detail: 'No outcome calculation', tone: 'neutral' })
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(DistributionPanel, { view }),
      React.createElement(QualityGrid, { view, dispatch }),
      React.createElement(
        'section',
        { className: 'previsit-panel', 'aria-labelledby': 'm13-screen-role-title' },
        React.createElement('p', { className: 'aura-product-eyebrow' }, screenPanel?.roleLabel ?? 'source-backed labels only'),
        React.createElement('h2', { id: 'm13-screen-role-title' }, screenPanel?.title ?? screen?.title ?? shell.screenName),
        React.createElement(
          'div',
          { className: 'clinic-day-board-grid' },
          (screenPanel?.rows ?? []).map((row) =>
            React.createElement(
              'article',
              { className: 'clinic-day-board-card', key: row },
              React.createElement('span', null, 'Route-specific QualityGuard content'),
              React.createElement('strong', null, row),
              React.createElement('em', null, 'synthetic label only')
            )
          )
        )
      ),
      React.createElement(ScreenSpecificWorkbench, { shell, view, dispatch }),
      state.drawerOpen ? React.createElement(QualityDrawer, { view, dispatch }) : null,
      React.createElement(StateCoveragePanel),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Synthetic QualityGuard local action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        view.actionLog.map((entry) => React.createElement('p', { key: entry }, entry))
      ),
      React.createElement(DisabledActionRail, null),
      React.createElement('p', { className: 'visually-hidden' }, 'synthetic QualityGuard product surface')
    )
  );
}
