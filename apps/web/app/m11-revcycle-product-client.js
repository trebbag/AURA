'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import {
  getM11SyntheticRevCycleScreen,
  m11SyntheticRevCycleScenario
} from '../src/m11-synthetic-revcycle-slice.mjs';
import { syntheticRevCycleRuntimeSafety, useSyntheticRevCycleStore } from '../src/state/useSyntheticRevCycleStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M11-S01': {
    title: 'Revenue Readiness Board',
    subtitle: 'Review synthetic eligibility, benefits, estimates, responsibility, and assistance labels before check-in without calling payers or finalizing revenue actions.'
  },
  'M11-S02': {
    title: 'Estimate and GFE Workbench',
    subtitle: 'Prepare estimate and GFE readiness labels as draft context only. No calculation, generation, sending, or payer notice decisioning runs.'
  },
  'M11-S03': {
    title: 'Patient Responsibility Panel',
    subtitle: 'Show respectful patient-responsibility prep and assistance prompts without payment collection, collections pressure, or care denial.'
  },
  'M11-S04': {
    title: 'Payment-Plan Assistant',
    subtitle: 'Review payment-plan draft boundaries and human-approval requirements without creating plans, collecting payments, or persisting financial data.'
  },
  'M11-S05': {
    title: 'Financial-Assistance Router',
    subtitle: 'Surface assistance routing context for staff review only. Routing, approval, patient messaging, and writeback remain disabled.'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'payer calls=false',
  'eligibility checks=false',
  'benefit verification=false',
  'estimate generation=false',
  'GFE generation=false',
  'payment collection=false',
  'payment plan creation=false',
  'financial-assistance routing=false',
  'charge finalization=false',
  'code finalization=false',
  'claim submission=false',
  'collections pressure=false',
  'care denial=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M11 RevCycle product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'RevCycle filters and local controls' },
    React.createElement(
      'label',
      null,
      'Revenue lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All revenue lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest revenue risk' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close revenue drawer' : 'Open revenue drawer')
  );
}

function RevenueCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.revenueKey)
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
      React.createElement('div', null, React.createElement('dt', null, 'Eligibility'), React.createElement('dd', null, row.eligibilityLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Estimate'), React.createElement('dd', null, row.estimateLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'GFE'), React.createElement('dd', null, row.gfeLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Responsibility'), React.createElement('dd', null, row.responsibilityLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Assistance'), React.createElement('dd', null, row.assistanceLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function RevenueGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic RevCycle revenue readiness cards' },
    view.rows.map((row) =>
      React.createElement(RevenueCard, {
        key: row.revenueKey,
        row,
        selected: row.revenueKey === view.selectedRow.revenueKey,
        onSelect: (revenueKey) => dispatch({ type: 'select_revenue_item', revenueKey })
      })
    )
  );
}

function RevenueDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm11-revenue-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected revenue readiness detail'),
    React.createElement('h2', { id: 'm11-revenue-drawer-heading' }, view.selectedRow.visitLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveRevenueScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic revenue evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', revenueKey: item.revenueKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-inline-actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', revenueKey: view.selectedRow.revenueKey, ownerLabel: 'Revenue Lead' }) }, 'Assign Revenue Lead locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_revenue_lane', revenueKey: view.selectedRow.revenueKey, laneLabel: 'estimate_review' }) }, 'Move to estimate review locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_estimate_note', revenueKey: view.selectedRow.revenueKey, label: 'Local estimate review note' }) }, 'Add synthetic estimate note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_assistance_note', revenueKey: view.selectedRow.revenueKey, label: 'Local assistance review note' }) }, 'Add synthetic assistance note')
    )
  );
}

function DistributionPanel({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-readiness-distribution', 'aria-label': 'RevCycle readiness distribution' },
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

function BoardPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm11-board-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Revenue blockers grouped by owner'),
    React.createElement('h2', { id: 'm11-board-title' }, 'Synthetic revenue readiness board'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      view.laneDistribution.map((lane) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: lane.laneLabel },
          React.createElement('span', null, 'Revenue lane'),
          React.createElement('strong', null, lane.laneLabel),
          React.createElement('em', null, `${lane.count} synthetic visits`),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', revenueKey: view.selectedRow.revenueKey, sectionKey: lane.laneLabel }) }, 'Mark lane reviewed locally')
        )
      )
    )
  );
}

function EstimatePanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm11-estimate-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Estimate readiness context without calculation'),
    React.createElement('h2', { id: 'm11-estimate-title' }, 'Synthetic estimate and GFE readiness'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      ['estimateLabel', 'gfeLabel', 'benefitLabel', 'noticeLabel'].map((field) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: field },
          React.createElement('h3', null, field),
          React.createElement('p', null, view.selectedRow[field]),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', revenueKey: view.selectedRow.revenueKey, sectionKey: field }) }, 'Review locally')
        )
      )
    )
  );
}

function ResponsibilityPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm11-responsibility-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Respectful financial experience boundary'),
    React.createElement('h2', { id: 'm11-responsibility-title' }, 'Patient responsibility prep without pressure'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      [view.selectedRow.responsibilityLabel, view.selectedRow.assistanceLabel, 'no denial-of-care boundary', 'payment and collection controls disabled'].map((label) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: label },
          React.createElement('span', null, 'Responsibility context'),
          React.createElement('strong', null, label),
          React.createElement('em', null, 'human review required')
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_assistance_note', revenueKey: view.selectedRow.revenueKey, label: 'Local respectful assistance note' }) }, 'Add respectful assistance note locally')
  );
}

function PaymentPlanPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm11-payment-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Payment-plan draft boundary'),
    React.createElement('h2', { id: 'm11-payment-title' }, 'Synthetic payment-plan assistant'),
    React.createElement(
      'ol',
      { className: 'workflow-compact-stepper', 'aria-label': 'Payment-plan draft boundary steps' },
      ['Plan context label only', 'Human approval required', 'No payment capture', 'Create payment plan disabled'].map((step) =>
        React.createElement(
          'li',
          { className: 'workflow-compact-phase', key: step },
          React.createElement('span', null, 'Draft'),
          React.createElement('strong', null, step),
          React.createElement('em', null, view.selectedRow.visitLabel)
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', revenueKey: view.selectedRow.revenueKey, sectionKey: 'payment-plan' }) }, 'Mark payment-plan boundary reviewed locally')
  );
}

function AssistancePanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-huddle-list', 'aria-label': 'Synthetic financial-assistance routing context' },
    [view.selectedRow.assistanceLabel, 'front-desk handoff label', 'revenue owner review label', 'route assistance disabled'].map((label, index) =>
      React.createElement(
        'article',
        { className: 'aura-huddle-issue-card', key: label },
        React.createElement(
          'div',
          { className: 'aura-card-topline' },
          React.createElement('span', null, `Assistance item ${index + 1}`),
          React.createElement(StatusChip, { tone: 'yellow' }, 'human review required')
        ),
        React.createElement('h2', null, label),
        React.createElement('p', null, `${view.selectedRow.visitLabel} / ${view.selectedRow.effectiveOwnerLabel}`),
        React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_assistance_note', revenueKey: view.selectedRow.revenueKey, label: 'Local assistance routing note' }) }, 'Add local assistance note')
      )
    )
  );
}

function ScreenSpecificWorkbench({ shell, view, dispatch }) {
  if (shell.screenId === 'M11-S02') return React.createElement(EstimatePanel, { view, dispatch });
  if (shell.screenId === 'M11-S03') return React.createElement(ResponsibilityPanel, { view, dispatch });
  if (shell.screenId === 'M11-S04') return React.createElement(PaymentPlanPanel, { view, dispatch });
  if (shell.screenId === 'M11-S05') return React.createElement(AssistancePanel, { view, dispatch });
  return React.createElement(BoardPanel, { view, dispatch });
}

function StateCoveragePanel() {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm11-state-coverage-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'PHI-safe state coverage'),
    React.createElement('h2', { id: 'm11-state-coverage-title' }, 'RevCycle state coverage'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      m11SyntheticRevCycleScenario.statePack.map((state) =>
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
    { className: 'previsit-panel', 'aria-label': 'Source-specified M11 RevCycle detail' },
    React.createElement('p', { className: 'shell-trace' }, 'static source detail preserved in developer controls'),
    React.createElement('p', { className: 'visually-hidden' }, 'safetyBoundary: API calls=false / eligibility checks=false / GFE generation=false / payment collection=false / financial-assistance routing=false / claim submission=false / collections pressure=false / care denial=false / audit persistence=false / writeback=false / product behavior=false'),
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
    { className: 'previsit-action-rail', 'aria-label': 'Disabled RevCycle actions' },
    React.createElement('h2', null, 'Disabled RevCycle actions'),
    m11SyntheticRevCycleScenario.disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

export function M11RevCycleProductClient({ runtimeRoutes, shell }) {
  const screen = getM11SyntheticRevCycleScreen(shell.screenId);
  const screenPanel = m11SyntheticRevCycleScenario.screenPanels[shell.screenId];
  const copy = screenCopy[shell.screenId] ?? { title: shell.screenName, subtitle: 'Synthetic RevCycle product surface.' };
  const { state, view, dispatch } = useSyntheticRevCycleStore();

  return React.createElement(
    'div',
    {
      className: 'aura-product-module-page m11-revcycle-product-page',
      'data-module-id': shell.moduleId,
      'data-screen-id': shell.screenId,
      'data-route': shell.route,
      'data-m11-product-ui-finalized': 'true',
      'data-static-shell-primary': 'false',
      'data-product-behavior-implemented': 'false',
      'data-m11-revcycle-scenario-id': m11SyntheticRevCycleScenario.scenarioId,
      'data-synthetic-revcycle-safety': JSON.stringify(syntheticRevCycleRuntimeSafety)
    },
    React.createElement(
      AuraProductShell,
      {
        eyebrow: 'AURA RevCycle',
        title: copy.title,
        subtitle: copy.subtitle,
        contextItems: [
          m11SyntheticRevCycleScenario.siteLabel,
          'Tomorrow revenue readiness',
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
            sourceArtifacts: m11SyntheticRevCycleScenario.sourceArtifacts,
            testRefs: shell.sourceTrace.testRefs,
            disabledRuntimeFlags,
            buildPhase: 'Phase 2 Product UI Recovery / M11 full module review'
          }),
          React.createElement(SourceDetail, { shell })
        )
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('p', { className: 'visually-hidden' }, 'Synthetic review mode'),
      React.createElement('p', { className: 'visually-hidden' }, 'Synthetic revenue readiness board'),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.visitLabel, variant: 'compact' }),
      React.createElement(
        'section',
        { className: 'aura-command-summary', 'aria-label': 'M11 RevCycle operational summary' },
        React.createElement(MetricCard, { label: 'Synthetic visits', value: `${view.allRows.length}`, detail: 'Revenue labels only', tone: 'green' }),
        React.createElement(MetricCard, { label: 'Open revenue risk', value: `${view.openRevenueRiskCount}`, detail: 'Human review labels', tone: view.openRevenueRiskCount > 0 ? 'red' : 'green' }),
        React.createElement(MetricCard, { label: 'Evidence reviewed', value: `${view.reviewedEvidenceCount}`, detail: 'Local demo state only', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'Estimate notes', value: `${view.estimateNoteCount}`, detail: 'No estimate generation', tone: 'neutral' })
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(DistributionPanel, { view }),
      React.createElement(RevenueGrid, { view, dispatch }),
      React.createElement(
        'section',
        { className: 'previsit-panel', 'aria-labelledby': 'm11-screen-role-title' },
        React.createElement('p', { className: 'aura-product-eyebrow' }, screenPanel?.roleLabel ?? 'source-backed labels only'),
        React.createElement('h2', { id: 'm11-screen-role-title' }, screenPanel?.title ?? screen?.title ?? shell.screenName),
        React.createElement(
          'div',
          { className: 'clinic-day-board-grid' },
          (screenPanel?.rows ?? []).map((row) =>
            React.createElement(
              'article',
              { className: 'clinic-day-board-card', key: row },
              React.createElement('span', null, 'Route-specific RevCycle content'),
              React.createElement('strong', null, row),
              React.createElement('em', null, 'synthetic label only')
            )
          )
        )
      ),
      React.createElement(ScreenSpecificWorkbench, { shell, view, dispatch }),
      state.drawerOpen ? React.createElement(RevenueDrawer, { view, dispatch }) : null,
      React.createElement(StateCoveragePanel),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Synthetic RevCycle local action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        view.actionLog.map((entry) => React.createElement('p', { key: entry }, entry))
      ),
      React.createElement(DisabledActionRail, null),
      React.createElement('p', { className: 'visually-hidden' }, 'synthetic RevCycle product surface')
    )
  );
}
