'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import {
  getM03ReadinessGraphScreen,
  m03ReadinessGraphVerticalScenario
} from '../src/m03-readiness-graph-vertical-slice.mjs';
import { syntheticReadinessGraphRuntimeSafety, useSyntheticReadinessGraphStore } from '../src/state/useSyntheticReadinessGraphStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M03-S01': {
    title: 'Visit Readiness Graph Canvas',
    subtitle: 'See the synthetic readiness spine across PreVisit, FrontDesk, Work, Rooming, and NP review before tomorrow starts.'
  },
  'M03-S02': {
    title: 'Score Dissection Drawer',
    subtitle: 'Break readiness into clinical, revenue, quality, patient, flow, NP, and source-confidence labels without calculating scores.'
  },
  'M03-S03': {
    title: 'Patient-State Timeline',
    subtitle: 'Review timeline labels from prep through NP review without showing patient history or storing encounter state.'
  },
  'M03-S04': {
    title: 'Stop and Warning Logic Panel',
    subtitle: 'Surface synthetic stop and warning labels for human review without executing clinical, payer, or infection-control rules.'
  },
  'M03-S05': {
    title: 'Cross-Module Dependency View',
    subtitle: 'Connect M07, M08, M04, M16, and M17 dependencies as visibility labels without routing work or mutating graph state.'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'graph mutation=false',
  'score calculation=false',
  'readiness lock=false',
  'blocker resolution=false',
  'source validation=false',
  'task routing=false',
  'workflow routing=false',
  'event emission=false',
  'audit persistence=false',
  'database access=false',
  'writeback=false',
  'patient messaging=false',
  'AI execution=false',
  'product behavior=false'
];

const disabledActionLabels = [
  'calculate readiness disabled',
  'lock readiness disabled',
  'resolve blocker disabled',
  'create graph edge disabled',
  'validate source link disabled',
  'route task disabled',
  'emit event disabled',
  'write audit note disabled',
  'writeback disabled'
];

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'aura-module-route-nav', 'aria-label': 'M03 Readiness Graph product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Readiness Graph filters and local controls' },
    React.createElement(
      'label',
      null,
      'Readiness',
      React.createElement(
        'select',
        { value: state.readinessFilter, onChange: (event) => dispatch({ type: 'set_readiness_filter', readinessFilter: event.target.value }) },
        view.readinessOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All readiness states' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest risk' : option === 'owner' ? 'Owner' : 'Due window'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close readiness drawer' : 'Open readiness drawer')
  );
}

function VisitCard({ visit, selected, onSelect }) {
  const tone = readinessTone(visit.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(visit.visitKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, visit.dueWindowLabel),
      React.createElement(ReadinessBadge, { color: tone, label: readinessLabel(visit.effectiveReadinessLabel) })
    ),
    React.createElement('h2', null, visit.visitLabel),
    React.createElement('p', null, `${visit.primaryBlockerLabel} / ${visit.sourceStatusLabel}`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, visit.effectiveOwnerLabel),
      React.createElement(StatusChip, null, `score label ${visit.effectiveReadinessScoreLabel}`),
      React.createElement(StatusChip, null, visit.auditRef)
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'PreVisit'), React.createElement('dd', null, visit.dependencyLabels[0])),
      React.createElement('div', null, React.createElement('dt', null, 'FrontDesk'), React.createElement('dd', null, visit.dependencyLabels[1])),
      React.createElement('div', null, React.createElement('dt', null, 'Rooming'), React.createElement('dd', null, visit.dependencyLabels[2])),
      React.createElement('div', null, React.createElement('dt', null, 'NP review'), React.createElement('dd', null, visit.dependencyLabels[3])),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only')),
      React.createElement('div', null, React.createElement('dt', null, 'Lock'), React.createElement('dd', null, 'readiness lock disabled'))
    )
  );
}

function VisitGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Readiness Graph visit cards' },
    view.visits.map((visit) =>
      React.createElement(VisitCard, {
        key: visit.visitKey,
        visit,
        selected: visit.visitKey === view.selectedVisit.visitKey,
        onSelect: (visitKey) => dispatch({ type: 'select_visit', visitKey })
      })
    )
  );
}

function ReadinessDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'readiness-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected readiness detail'),
    React.createElement('h2', { id: 'readiness-drawer-heading' }, view.selectedVisit.visitLabel),
    React.createElement('p', null, `${view.selectedVisit.effectiveReadinessLabel} / score label ${view.selectedVisit.effectiveReadinessScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic readiness domain rows' },
      view.selectedDomainRows.map((domain) =>
        React.createElement(
          'article',
          { className: domain.reviewed ? 'aura-task-item is-complete' : 'aura-task-item', key: domain.domainKey, role: 'listitem' },
          React.createElement(
            'div',
            null,
            React.createElement('strong', null, domain.label),
            React.createElement('span', null, `${domain.statusLabel} / due ${domain.dueLabel}`)
          ),
          React.createElement('span', null, domain.ownerLabel),
          React.createElement(
            'button',
            { type: 'button', onClick: () => dispatch({ type: 'mark_domain_reviewed', visitKey: domain.visitKey, domainKey: domain.domainKey }), disabled: domain.reviewed },
            domain.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-inline-actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', visitKey: view.selectedVisit.visitKey, ownerLabel: 'Flow Captain' }) }, 'Assign Flow Captain locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_readiness_lane', visitKey: view.selectedVisit.visitKey, readinessLabel: 'readiness_yellow' }) }, 'Move to yellow locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_blocker', visitKey: view.selectedVisit.visitKey }) }, 'Add synthetic blocker'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_source_note', visitKey: view.selectedVisit.visitKey, label: 'Local source note' }) }, 'Add synthetic source note')
    )
  );
}

function DistributionPanel({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-readiness-distribution', 'aria-label': 'Readiness state distribution' },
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

function GraphCanvas({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm03-graph-canvas-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Dependency graph labels without graph mutation'),
    React.createElement('h2', { id: 'm03-graph-canvas-title' }, 'Synthetic readiness dependency spine'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      view.selectedVisit.dependencyLabels.map((label, index) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: label },
          React.createElement('span', null, `Dependency ${index + 1}`),
          React.createElement('strong', null, label),
          React.createElement('em', null, 'source_metadata_only / human_review_required'),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_source_reviewed', visitKey: view.selectedVisit.visitKey, sectionKey: `dependency-${index + 1}` }) }, 'Mark source reviewed locally')
        )
      )
    )
  );
}

function ScoreDissection({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm03-score-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Score breakdown labels without calculation'),
    React.createElement('h2', { id: 'm03-score-title' }, 'Synthetic readiness score dissection'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      view.selectedDomainRows.map((domain) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: domain.domainKey },
          React.createElement('h3', null, domain.label),
          React.createElement('p', null, `${domain.statusLabel} / ${domain.readinessLabel}`),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_domain_reviewed', visitKey: domain.visitKey, domainKey: domain.domainKey }), disabled: domain.reviewed }, domain.reviewed ? 'Reviewed locally' : 'Review domain locally')
        )
      )
    )
  );
}

function TimelinePanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm03-timeline-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Timeline labels without patient history'),
    React.createElement('h2', { id: 'm03-timeline-title' }, 'Synthetic patient-state timeline'),
    React.createElement(
      'ol',
      { className: 'workflow-compact-stepper', 'aria-label': 'Synthetic readiness timeline labels' },
      view.selectedTimelineRows.map((step) =>
        React.createElement(
          'li',
          { className: step.reviewed ? 'workflow-compact-phase is-active' : 'workflow-compact-phase', key: step.stepKey },
          React.createElement('span', null, step.moduleId),
          React.createElement('strong', null, step.label),
          React.createElement('em', null, step.sourceLabel),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_source_reviewed', visitKey: step.visitKey, sectionKey: step.stepKey }), disabled: step.reviewed }, step.reviewed ? 'Reviewed locally' : 'Review source locally')
        )
      )
    )
  );
}

function StopWarningPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-huddle-list', 'aria-label': 'Synthetic stop and warning labels' },
    view.blockers.map((blocker) => {
      const visit = view.allVisits.find((candidate) => candidate.visitKey === blocker.visitKey) ?? view.selectedVisit;
      return React.createElement(
        'article',
        { className: blocker.discussed ? 'aura-huddle-issue-card is-discussed' : 'aura-huddle-issue-card', key: blocker.blockerKey },
        React.createElement(
          'div',
          { className: 'aura-card-topline' },
          React.createElement('span', null, visit.dueWindowLabel),
          React.createElement(StatusChip, { tone: blocker.discussed ? 'green' : 'yellow' }, blocker.discussed ? 'Discussed locally' : 'human review required')
        ),
        React.createElement('h2', null, blocker.label),
        React.createElement('p', null, `${visit.visitLabel} / ${blocker.dependencyLabel}`),
        React.createElement('p', null, `${blocker.ownerLabel} / clinical stop logic disabled label / payer and infection caveat labels`),
        React.createElement(
          'button',
          { type: 'button', onClick: () => dispatch({ type: 'mark_blocker_discussed', blockerKey: blocker.blockerKey }), disabled: blocker.discussed },
          blocker.discussed ? 'Discussed locally' : 'Mark discussed locally'
        )
      );
    })
  );
}

function DependencyView({ view }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm03-dependency-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Cross-module blocker visibility without workflow routing'),
    React.createElement('h2', { id: 'm03-dependency-title' }, 'Synthetic cross-module dependency view'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      view.dependencyRows.map((row) =>
        React.createElement(
          'article',
          { className: `clinic-day-board-card aura-readiness-border-${readinessTone(row.readinessLabel)}`, key: row.dependencyKey },
          React.createElement('span', null, `${row.moduleId} / ${row.dueWindowLabel}`),
          React.createElement('strong', null, row.label),
          React.createElement('em', null, `${row.visitLabel} / ${row.auditRef}`)
        )
      )
    )
  );
}

function ScreenSpecificWorkbench({ shell, view, dispatch }) {
  if (shell.screenId === 'M03-S02') return React.createElement(ScoreDissection, { view, dispatch });
  if (shell.screenId === 'M03-S03') return React.createElement(TimelinePanel, { view, dispatch });
  if (shell.screenId === 'M03-S04') return React.createElement(StopWarningPanel, { view, dispatch });
  if (shell.screenId === 'M03-S05') return React.createElement(DependencyView, { view, dispatch });
  return React.createElement(GraphCanvas, { view, dispatch });
}

function StateCoveragePanel() {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm03-state-coverage-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'PHI-safe state coverage'),
    React.createElement('h2', { id: 'm03-state-coverage-title' }, 'Graph state coverage'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      m03ReadinessGraphVerticalScenario.statePack.map((state) =>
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
    { className: 'previsit-panel', 'aria-label': 'Source-specified M03 Readiness Graph detail' },
    React.createElement('p', { className: 'shell-trace' }, 'static source detail preserved in developer controls'),
    React.createElement('p', { className: 'visually-hidden' }, 'safetyBoundary: API calls=false / graph mutation=false / score calculation=false / readiness lock=false / blocker resolution=false / source validation=false / workflow routing=false / audit persistence=false / writeback=false / product behavior=false'),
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
        React.createElement('ul', { className: 'shell-list' }, detailBlueprint.guardrails.map((guardrail) => React.createElement('li', { key: guardrail }, guardrail)))
      )
    )
  );
}

function DisabledActionRail() {
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': 'Disabled Readiness Graph actions' },
    React.createElement('h2', null, 'Disabled Readiness Graph actions'),
    disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

export function M03ReadinessGraphVerticalSliceClient({ runtimeRoutes, shell }) {
  const screen = getM03ReadinessGraphScreen(shell.screenId);
  const screenPanel = m03ReadinessGraphVerticalScenario.screenPanels[shell.screenId];
  const copy = screenCopy[shell.screenId] ?? { title: shell.screenName, subtitle: 'Synthetic readiness graph product surface.' };
  const { state, view, dispatch } = useSyntheticReadinessGraphStore();

  return React.createElement(
    'div',
    {
      className: 'aura-product-module-page m03-readiness-product-page',
      'data-module-id': shell.moduleId,
      'data-screen-id': shell.screenId,
      'data-route': shell.route,
      'data-m03-product-ui-finalized': 'true',
      'data-static-shell-primary': 'false',
      'data-product-behavior-implemented': 'false',
      'data-m03-readiness-graph-scenario-id': m03ReadinessGraphVerticalScenario.scenarioId,
      'data-synthetic-readiness-graph-safety': JSON.stringify(syntheticReadinessGraphRuntimeSafety)
    },
    React.createElement(
      AuraProductShell,
      {
        eyebrow: 'AURA Readiness Graph',
        title: copy.title,
        subtitle: copy.subtitle,
        contextItems: [
          m03ReadinessGraphVerticalScenario.siteLabel,
          'Tomorrow readiness spine',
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
            sourceArtifacts: m03ReadinessGraphVerticalScenario.sourceArtifacts,
            testRefs: shell.sourceTrace.testRefs,
            disabledRuntimeFlags,
            buildPhase: 'Phase 1 Product UI Recovery / M03 full module review'
          }),
          React.createElement(SourceDetail, { shell })
        )
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('p', { className: 'visually-hidden' }, 'Synthetic readiness dependency spine'),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedVisit.visitLabel, variant: 'compact' }),
      React.createElement(
        'section',
        { className: 'aura-command-summary', 'aria-label': 'M03 Readiness Graph operational summary' },
        React.createElement(MetricCard, { label: 'Visible visits', value: `${view.allVisits.length}`, detail: 'Synthetic readiness labels only', tone: 'green' }),
        React.createElement(MetricCard, { label: 'Open blockers', value: `${view.openBlockerCount}`, detail: 'Human review labels', tone: view.openBlockerCount > 0 ? 'red' : 'green' }),
        React.createElement(MetricCard, { label: 'Reviewed domains', value: `${view.reviewedDomainCount}`, detail: 'Local demo state only', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'Source notes', value: `${view.sourceNoteCount}`, detail: 'No source validation runtime', tone: 'neutral' })
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(DistributionPanel, { view }),
      React.createElement(VisitGrid, { view, dispatch }),
      React.createElement(
        'section',
        { className: 'previsit-panel', 'aria-labelledby': 'm03-screen-role-title' },
        React.createElement('p', { className: 'aura-product-eyebrow' }, screenPanel?.roleLabel ?? 'source-backed labels only'),
        React.createElement('h2', { id: 'm03-screen-role-title' }, screenPanel?.title ?? screen?.title ?? shell.screenName),
        React.createElement(
          'div',
          { className: 'clinic-day-board-grid' },
          (screenPanel?.rows ?? []).map((row) =>
            React.createElement(
              'article',
              { className: 'clinic-day-board-card', key: row },
              React.createElement('span', null, 'Route-specific readiness content'),
              React.createElement('strong', null, row),
              React.createElement('em', null, 'synthetic label only')
            )
          )
        )
      ),
      React.createElement(ScreenSpecificWorkbench, { shell, view, dispatch }),
      state.drawerOpen ? React.createElement(ReadinessDrawer, { view, dispatch }) : null,
      React.createElement(StateCoveragePanel),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Synthetic Readiness Graph local action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        view.actionLog.map((entry) => React.createElement('p', { key: entry }, entry))
      ),
      React.createElement(DisabledActionRail, null),
      React.createElement('p', { className: 'visually-hidden' }, 'synthetic Readiness Graph product surface')
    )
  );
}
