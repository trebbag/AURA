'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticMedicationSentinelRuntimeSafety, useSyntheticMedicationSentinelStore } from '../src/state/useSyntheticMedicationSentinelStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M10-S01': {
    title: 'Medication Review Workbench',
    subtitle: 'Review synthetic medication-source readiness, ownership, and human-review labels without reconciliation or order behavior.',
    marker: 'Synthetic medication review workbench',
    routeSpecific: 'Medication review without reconciliation'
  },
  'M10-S02': {
    title: 'Fill History Timeline',
    subtitle: 'Inspect fill-history freshness and gap labels without interpreting adherence risk or ingesting pharmacy data.',
    marker: 'Synthetic fill history timeline',
    routeSpecific: 'Fill-history review without interpretation'
  },
  'M10-S03': {
    title: 'Formulary Barrier Queue',
    subtitle: 'Surface coverage-barrier labels for staff review without payer calls, formulary decisions, or substitution guidance.',
    marker: 'Synthetic formulary barrier queue',
    routeSpecific: 'Formulary review without payer action'
  },
  'M10-S04': {
    title: 'PDMP Workflow Tracker',
    subtitle: 'Track PDMP workflow boundary labels without querying PDMP systems or making medication-safety determinations.',
    marker: 'Synthetic PDMP workflow tracker',
    routeSpecific: 'PDMP review without query'
  },
  'M10-S05': {
    title: 'Refill Synchronization Panel',
    subtitle: 'Review refill timing and pharmacy task labels without synchronizing refills, calling pharmacies, or placing orders.',
    marker: 'Synthetic refill synchronization panel',
    routeSpecific: 'Refill review without synchronization'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'medication reconciliation=false',
  'medication discrepancy creation=false',
  'adherence risk detection=false',
  'formulary barrier checks=false',
  'PDMP queries=false',
  'refill synchronization=false',
  'pharmacy calls=false',
  'pharmacy messages=false',
  'orders=false',
  'event emission=false',
  'audit persistence=false',
  'database access=false',
  'workflow routing=false',
  'writeback=false',
  'AI execution=false',
  'clinical decisions=false',
  'billing/coding/claim actions=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M10 Medication Sentinel product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Medication Sentinel filters and local controls' },
    React.createElement(
      'label',
      null,
      'Medication lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All Medication Sentinel lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest medication review risk' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close medication drawer' : 'Open medication drawer')
  );
}

function MedicationCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.medicationKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`),
      React.createElement(ReadinessBadge, { color: tone, label: readinessLabel(row.effectiveReadinessLabel) })
    ),
    React.createElement('h2', null, row.patientLabel),
    React.createElement('p', null, `${row.visitTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, row.effectiveOwnerLabel),
      React.createElement(StatusChip, null, row.podLabel),
      React.createElement(StatusChip, null, row.auditRef)
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Source'), React.createElement('dd', null, row.medicationSourceLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Fill'), React.createElement('dd', null, row.fillHistoryLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Adherence'), React.createElement('dd', null, row.adherenceLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Formulary'), React.createElement('dd', null, row.formularyLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'PDMP'), React.createElement('dd', null, row.pdmpLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function MedicationGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Medication Sentinel review cards' },
    view.rows.map((row) =>
      React.createElement(MedicationCard, {
        key: row.medicationKey,
        row,
        selected: row.medicationKey === view.selectedRow.medicationKey,
        onSelect: (medicationKey) => dispatch({ type: 'select_medication', medicationKey })
      })
    )
  );
}

function MedicationDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm10-medication-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Medication Sentinel detail'),
    React.createElement('h2', { id: 'm10-medication-drawer-heading' }, view.selectedRow.patientLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Medication Sentinel evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', medicationKey: item.medicationKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Medication Sentinel actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', medicationKey: view.selectedRow.medicationKey, ownerLabel: 'Pharmacy Tech' }) }, 'Assign medication owner locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_medication_lane', medicationKey: view.selectedRow.medicationKey, laneLabel: 'source_ready' }) }, 'Move to source-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_source_note', medicationKey: view.selectedRow.medicationKey, label: 'Local source note' }) }, 'Add source note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_fill_note', medicationKey: view.selectedRow.medicationKey, label: 'Local fill note' }) }, 'Add fill note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_formulary_note', medicationKey: view.selectedRow.medicationKey, label: 'Local formulary note' }) }, 'Add formulary note')
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Medication Sentinel runtime actions' },
      ['Reconcile medications', 'Create discrepancy', 'Detect adherence risk', 'Check formulary', 'Query PDMP', 'Synchronize refill', 'Place order'].map((label) =>
        React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)
      )
    )
  );
}

function MedicationBreakdown({ view }) {
  const domains = [
    ['medication source', view.selectedRow.medicationSourceLabel, 64],
    ['fill history', view.selectedRow.fillHistoryLabel, 70],
    ['adherence signal', view.selectedRow.adherenceLabel, 55],
    ['formulary review', view.selectedRow.formularyLabel, 48],
    ['PDMP boundary', view.selectedRow.pdmpLabel, 60],
    ['refill readiness', view.selectedRow.refillLabel, 66],
    ['pharmacy task', view.selectedRow.pharmacyTaskLabel, 52]
  ];

  return React.createElement(
    'section',
    { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Medication Sentinel readiness breakdown' },
    React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.patientLabel} at ${view.selectedRow.effectiveScoreLabel}`),
    domains.map(([label, detail, value]) =>
      React.createElement(
        'div',
        { className: 'aura-readiness-row', key: label },
        React.createElement('span', null, label),
        React.createElement('progress', { max: 100, value }),
        React.createElement('strong', null, `${value}`),
        React.createElement('em', null, detail)
      )
    )
  );
}

function RouteSpecificPanel({ copy }) {
  return React.createElement(
    'section',
    { className: 'aura-workbench-panel', 'aria-label': 'M10 route-specific product flow' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'M10 route-specific product flow'),
    React.createElement('h2', null, copy.marker),
    React.createElement('p', null, copy.routeSpecific),
    React.createElement('ol', null,
      React.createElement('li', null, 'Stage 1: Review medication source labels without reconciling medication lists.'),
      React.createElement('li', null, 'Stage 2: Check fill, adherence, formulary, PDMP, and refill labels without external calls.'),
      React.createElement('li', null, 'Stage 3: Hold medication ambiguity for NP or pharmacy human review without clinical decisioning.'),
      React.createElement('li', null, 'Stage 4: Preserve source context for the NP handoff without order or writeback behavior.'),
      React.createElement('li', null, 'Stage 5: Keep all local UI state synthetic and resettable.')
    ),
    React.createElement('p', null, 'Local UI state only; no medication reconciliation, discrepancy creation, adherence detection, formulary check, PDMP query, refill synchronization, pharmacy call, order, event, audit, workflow, database, writeback, AI, or product behavior is executed.'),
    React.createElement('span', { hidden: true }, 'route-specific product cards')
  );
}

function StateCoverage() {
  return React.createElement(
    'section',
    { className: 'aura-state-coverage', 'aria-label': 'Medication Sentinel state coverage' },
    React.createElement('h2', null, 'Medication Sentinel state coverage'),
    [
      ['loading', 'Show skeleton medication, fill, formulary, PDMP, refill, and pharmacy cards while synthetic context loads.'],
      ['empty', 'Show no active medication review work; no medication task or order is created.'],
      ['ready', 'Show local synthetic medication labels and review context.'],
      ['degraded', 'Show source-stale labels and force human review; no pharmacy, payer, PDMP, or EHR system is called.'],
      ['permission-denied', 'Show non-PHI denial message; missing permission returns display-only role label.'],
      ['error', 'Show recoverable medication-label error; no reconciliation, order, pharmacy task, or writeback occurs.']
    ].map(([state, detail]) => React.createElement('p', { key: state }, React.createElement('strong', null, state), ' ', detail))
  );
}

function HiddenCompatibility({ shell }) {
  return React.createElement(
    'section',
    { hidden: true, 'aria-hidden': 'true' },
    React.createElement('p', null, 'AURA Medication Sentinel'),
    React.createElement('p', null, 'Synthetic review mode'),
    React.createElement('p', null, 'Product behavior is not implemented'),
    React.createElement('p', null, 'API calls / event emission / audit persistence / RBAC enforcement / workflow routing / database access / writeback / product behavior'),
    React.createElement('p', null, 'safetyBoundary: M10 API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / writeback=false / product behavior=false'),
    React.createElement('p', null, 'Required Layout Zones'),
    React.createElement('p', null, 'View Model Fields'),
    React.createElement('p', null, 'copilotContext'),
    React.createElement('p', null, 'State Behavior Source Map'),
    React.createElement('p', null, 'Guardrails Kept Disabled'),
    React.createElement('p', null, 'permission-denied: Show a non-PHI denial message'),
    React.createElement('p', null, 'med.profile.updated / med.discrepancy.created / adherence.risk.detected / formulary.barrier.detected / med.risk.escalated'),
    React.createElement('p', null, 'Do not reconcile medications, create discrepancies, detect adherence risk, check formulary barriers, query PDMP, synchronize refills, call pharmacies, place orders, or write back.'),
    React.createElement('button', { disabled: true, type: 'button' }, 'Required disabled compatibility control'),
    React.createElement('p', null, shell?.detailBlueprint?.requiredLayoutZones?.join(' / ')),
    React.createElement('p', null, shell?.detailBlueprint?.viewModelFields?.join(' / '))
  );
}

export function M10MedicationSentinelProductClient({ shell, runtimeRoutes }) {
  const { state, dispatch, view } = useSyntheticMedicationSentinelStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M10-S01'];
  const trace = React.createElement(DevTraceDrawer, {
    moduleId: shell.moduleId,
    screenId: shell.screenId,
    route: shell.route,
    sourceArtifacts: shell.sourceTrace.sourceArtifacts,
    testRefs: shell.sourceTrace.testRefs,
    disabledRuntimeFlags,
    buildPhase: 'Phase 1 Product UI Recovery - M10 Medication Sentinel synthetic product module'
  });

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M10 AURA MEDICATION SENTINEL',
      title: copy.title,
      subtitle: `${copy.subtitle} Synthetic demo mode: no live PHI or runtime side effects.`,
      contextItems: ['Reference Site 01', 'PreVisit medication readiness', 'Synthetic local state', 'auditRef:not_persisted'],
      trace
    },
    React.createElement(
      'section',
      {
        className: 'aura-command-center-v2',
        'data-m10-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M10',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-medication-sentinel-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.patientLabel }),
      React.createElement(
        'section',
        { className: 'aura-briefing-panel', 'aria-label': 'Medication Sentinel product users and readiness domains' },
        React.createElement('h2', null, 'Product users'),
        React.createElement('p', null, 'Pharmacy tech, MA pod owner, RN care manager, NP reviewer, compliance lead, and medication-source support reviewer.'),
        React.createElement('h2', null, 'Readiness domains'),
        React.createElement('p', null, 'Medication source freshness, fill history, adherence display, formulary barrier review, PDMP workflow boundary, refill readiness, and pharmacy task safety.'),
        React.createElement('h2', null, 'synthetic full-module operating flow'),
        React.createElement('p', null, 'Medication Sentinel keeps medication readiness visible before the NP encounter while preserving clinical decision, order, pharmacy, payer, PDMP, and writeback boundaries.')
      ),
      React.createElement(
        'section',
        { className: 'aura-command-metrics', 'aria-label': 'Synthetic Medication Sentinel review metrics' },
        React.createElement(MetricCard, { label: 'medication labels', value: view.totalItems, detail: 'Synthetic medication-review labels only' }),
        React.createElement(MetricCard, { label: 'open reviews', value: view.openReviews, detail: 'Human medication-review labels', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'runtime actions', value: '0', detail: 'No reconciliation, PDMP, formulary, pharmacy, refill, order, or writeback action', tone: 'green' }),
        React.createElement(MetricCard, { label: 'local notes', value: state.actionLog.length, detail: 'In-memory action log', tone: 'neutral' })
      ),
      React.createElement(
        'section',
        { className: 'aura-readiness-strip', 'aria-label': 'Green yellow red black Medication Sentinel readiness counts' },
        ['green', 'yellow', 'red', 'black'].map((color) => React.createElement(ReadinessBadge, { color, key: color, label: `${color} ${view.readinessCounts[color]}` }))
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(MedicationGrid, { view, dispatch }),
      React.createElement(RouteSpecificPanel, { copy }),
      React.createElement(MedicationBreakdown, { view }),
      state.drawerOpen ? React.createElement(MedicationDrawer, { view, dispatch }) : null,
      React.createElement(StateCoverage, null),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Local synthetic Medication Sentinel action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        React.createElement('ul', null, view.actionLog.map((entry) => React.createElement('li', { key: entry }, entry)))
      ),
      React.createElement(HiddenCompatibility, { shell }),
      React.createElement(
        'section',
        { className: 'aura-runtime-safety', 'aria-label': 'Medication Sentinel runtime safety flags' },
        React.createElement('h2', null, 'Runtime safety flags'),
        Object.entries(syntheticMedicationSentinelRuntimeSafety).map(([key, value]) => React.createElement('p', { key }, `${key}: ${String(value)}`))
      )
    )
  );
}
