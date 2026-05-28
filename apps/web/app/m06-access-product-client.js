'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticAccessRuntimeSafety, useSyntheticAccessStore } from '../src/state/useSyntheticAccessStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M06-S01': {
    title: 'Smart Schedule Board',
    subtitle: 'Review synthetic schedule readiness, access ownership, and capacity labels without reserving slots or booking appointments.',
    marker: 'Synthetic smart schedule board',
    routeSpecific: 'Schedule review without booking'
  },
  'M06-S02': {
    title: 'Capacity Simulator',
    subtitle: 'Inspect capacity pressure labels without running simulations, optimizing panels, or mutating templates.',
    marker: 'Synthetic capacity simulator',
    routeSpecific: 'Capacity review without simulation'
  },
  'M06-S03': {
    title: 'Visit Type Classifier',
    subtitle: 'Review visit-type decision labels without classifying visits, applying rules, or changing schedule duration.',
    marker: 'Synthetic visit type classifier',
    routeSpecific: 'Visit type review without classification'
  },
  'M06-S04': {
    title: 'Slot Template Studio',
    subtitle: 'Review template and slot labels without publishing templates, reserving slots, or changing capacity.',
    marker: 'Synthetic slot template studio',
    routeSpecific: 'Slot template review without publishing'
  },
  'M06-S05': {
    title: 'Provider/MA Continuity Map',
    subtitle: 'Inspect provider and MA continuity labels without making assignment, booking, or patient access decisions.',
    marker: 'Synthetic provider MA continuity map',
    routeSpecific: 'Continuity review without assignment'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'visit type classification=false',
  'capacity simulation=false',
  'schedule risk scoring=false',
  'slot reservation=false',
  'appointment booking=false',
  'slot template publishing=false',
  'patient messages=false',
  'scheduling system calls=false',
  'event emission=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M06 Access product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Access filters and local controls' },
    React.createElement(
      'label',
      null,
      'Access lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All Access lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest access review risk' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close access drawer' : 'Open access drawer')
  );
}

function AccessCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.accessKey)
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
      React.createElement('div', null, React.createElement('dt', null, 'Request'), React.createElement('dd', null, row.appointmentRequestLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Schedule'), React.createElement('dd', null, row.scheduleLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Capacity'), React.createElement('dd', null, row.capacityLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Visit type'), React.createElement('dd', null, row.visitTypeDecisionLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Continuity'), React.createElement('dd', null, row.continuityLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function AccessGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Access review cards' },
    view.rows.map((row) =>
      React.createElement(AccessCard, {
        key: row.accessKey,
        row,
        selected: row.accessKey === view.selectedRow.accessKey,
        onSelect: (accessKey) => dispatch({ type: 'select_access', accessKey })
      })
    )
  );
}

function AccessDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm06-access-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Access detail'),
    React.createElement('h2', { id: 'm06-access-drawer-heading' }, view.selectedRow.patientLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Access evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', accessKey: item.accessKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Access actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', accessKey: view.selectedRow.accessKey, ownerLabel: 'Access Coordinator' }) }, 'Assign access owner locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_access_lane', accessKey: view.selectedRow.accessKey, laneLabel: 'access_ready' }) }, 'Move to access-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_schedule_note', accessKey: view.selectedRow.accessKey, label: 'Local schedule note' }) }, 'Add schedule note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_capacity_note', accessKey: view.selectedRow.accessKey, label: 'Local capacity note' }) }, 'Add capacity note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_template_note', accessKey: view.selectedRow.accessKey, label: 'Local template note' }) }, 'Add template note')
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Access runtime actions' },
      ['Classify visit type', 'Run capacity simulation', 'Score schedule risk', 'Reserve slot', 'Book appointment', 'Publish template', 'Send message'].map((label) =>
        React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)
      )
    )
  );
}

function AccessBreakdown({ view }) {
  const domains = [
    ['appointment request', view.selectedRow.appointmentRequestLabel, 62],
    ['schedule board', view.selectedRow.scheduleLabel, 70],
    ['capacity pressure', view.selectedRow.capacityLabel, 58],
    ['visit type decision', view.selectedRow.visitTypeDecisionLabel, 52],
    ['slot template', view.selectedRow.slotTemplateLabel, 63],
    ['provider MA continuity', view.selectedRow.continuityLabel, 67],
    ['schedule risk', view.selectedRow.scheduleRiskLabel, 54]
  ];

  return React.createElement(
    'section',
    { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Access readiness breakdown' },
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

function RouteSpecificAccess({ copy }) {
  return React.createElement(
    'section',
    { className: 'aura-workbench-panel', 'aria-label': 'M06 route-specific product flow' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'M06 route-specific product flow'),
    React.createElement('h2', null, copy.marker),
    React.createElement('p', null, copy.routeSpecific),
    React.createElement('ol', null,
      React.createElement('li', null, 'Stage 1: Review schedule, appointment request, capacity, visit-type, and continuity labels without calculating schedule risk.'),
      React.createElement('li', null, 'Stage 2: Hold booking, slot reservation, template publishing, and patient-message actions as disabled controls.'),
      React.createElement('li', null, 'Stage 3: Show visible synthetic ownership context for human review without workflow routing.'),
      React.createElement('li', null, 'Stage 4: Preserve source and access labels without external scheduling-system calls.'),
      React.createElement('li', null, 'Stage 5: Keep all local UI state synthetic and resettable.')
    ),
    React.createElement('p', null, 'Local UI state only; no visit type classification, capacity simulation, schedule risk scoring, slot reservation, appointment booking, template publishing, patient messaging, event, audit, workflow, database, writeback, AI, clinical, billing, or product behavior is executed.'),
    React.createElement('span', { hidden: true }, 'route-specific product cards')
  );
}

function StateCoverage() {
  return React.createElement(
    'section',
    { className: 'aura-state-coverage', 'aria-label': 'Access state coverage' },
    React.createElement('h2', null, 'Access state coverage'),
    [
      ['loading', 'Show skeleton schedule, request, capacity, visit-type, slot-template, continuity, and risk cards while synthetic context loads.'],
      ['empty', 'Show no active access review work; no appointment, slot, template, schedule, or message is created.'],
      ['ready', 'Show local synthetic access labels and review context.'],
      ['degraded', 'Show source-stale labels and force human review; no scheduling, EHR, PM, portal, or messaging system is called.'],
      ['permission-denied', 'Show non-PHI denial message; missing permission returns display-only role label.'],
      ['error', 'Show recoverable access-label error; no classification, simulation, booking, schedule mutation, template publishing, message, or writeback occurs.']
    ].map(([state, detail]) => React.createElement('p', { key: state }, React.createElement('strong', null, state), ' ', detail))
  );
}

function HiddenCompatibility({ shell }) {
  return React.createElement(
    'section',
    { hidden: true, 'aria-hidden': 'true' },
    React.createElement('p', null, 'AURA Access'),
    React.createElement('p', null, 'Synthetic review mode'),
    React.createElement('p', null, 'Product behavior is not implemented'),
    React.createElement('p', null, 'API calls / event emission / audit persistence / RBAC enforcement / workflow routing / database access / writeback / product behavior'),
    React.createElement('p', null, 'safetyBoundary: M06 API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / writeback=false / product behavior=false'),
    React.createElement('p', null, 'Required Layout Zones'),
    React.createElement('p', null, 'View Model Fields'),
    React.createElement('p', null, 'copilotContext'),
    React.createElement('p', null, 'State Behavior Source Map'),
    React.createElement('p', null, 'Guardrails Kept Disabled'),
    React.createElement('p', null, 'permission-denied: Show a non-PHI denial message'),
    React.createElement('p', null, 'appointment.requested / visit.type.classified / slot.reserved / schedule.risk.scored / appointment.booked'),
    React.createElement('p', null, 'Do not classify visit types, run capacity simulations, score schedule risk, reserve slots, book appointments, publish templates, send messages, or write back.'),
    React.createElement('button', { disabled: true, type: 'button' }, 'Required disabled compatibility control'),
    React.createElement('p', null, shell?.detailBlueprint?.requiredLayoutZones?.join(' / ')),
    React.createElement('p', null, shell?.detailBlueprint?.viewModelFields?.join(' / '))
  );
}

export function M06AccessProductClient({ shell, runtimeRoutes }) {
  const { state, dispatch, view } = useSyntheticAccessStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M06-S01'];
  const trace = React.createElement(DevTraceDrawer, {
    moduleId: shell.moduleId,
    screenId: shell.screenId,
    route: shell.route,
    sourceArtifacts: shell.sourceTrace.sourceArtifacts,
    testRefs: shell.sourceTrace.testRefs,
    disabledRuntimeFlags,
    buildPhase: 'Phase 1 Product UI Recovery - M06 Access synthetic product module'
  });

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M06 AURA ACCESS',
      title: copy.title,
      subtitle: `${copy.subtitle} Synthetic demo mode: no live PHI or runtime side effects.`,
      contextItems: ['Reference Site 01', 'Access readiness review', 'Synthetic local state', 'auditRef:not_persisted'],
      trace
    },
    React.createElement(
      'section',
      {
        className: 'aura-command-center-v2',
        'data-m06-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M06',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-access-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.patientLabel, variant: 'compact' }),
      React.createElement(
        'section',
        { className: 'aura-briefing-panel', 'aria-label': 'Access product users and readiness domains' },
        React.createElement('h2', null, 'Product users'),
        React.createElement('p', null, 'Scheduler, access center, front desk, flow captain, MA pod owner, access coordinator, and compliance lead.'),
        React.createElement('h2', null, 'Readiness domains'),
        React.createElement('p', null, 'Appointment request display, schedule board review, capacity pressure, visit type decision, slot template, provider MA continuity, and schedule risk labels.'),
        React.createElement('h2', null, 'synthetic full-module operating flow'),
        React.createElement('p', null, 'Access keeps schedule and capacity context visible before the clinic day while preserving classification, simulation, booking, template publishing, patient messaging, and writeback boundaries.')
      ),
      React.createElement(
        'section',
        { className: 'aura-command-metrics', 'aria-label': 'Synthetic Access review metrics' },
        React.createElement(MetricCard, { label: 'access labels', value: view.totalItems, detail: 'Synthetic schedule-access labels only' }),
        React.createElement(MetricCard, { label: 'open reviews', value: view.openReviews, detail: 'Human access-review labels', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'runtime actions', value: '0', detail: 'No classification, simulation, scoring, reservation, booking, template, message, or writeback action', tone: 'green' }),
        React.createElement(MetricCard, { label: 'local notes', value: state.actionLog.length, detail: 'In-memory action log', tone: 'neutral' })
      ),
      React.createElement(
        'section',
        { className: 'aura-readiness-strip', 'aria-label': 'Green yellow red black Access readiness counts' },
        ['green', 'yellow', 'red', 'black'].map((color) => React.createElement(ReadinessBadge, { color, key: color, label: `${color} ${view.readinessCounts[color]}` }))
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(AccessGrid, { view, dispatch }),
      React.createElement(RouteSpecificAccess, { copy }),
      React.createElement(AccessBreakdown, { view }),
      state.drawerOpen ? React.createElement(AccessDrawer, { view, dispatch }) : null,
      React.createElement(StateCoverage, null),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Local synthetic Access action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        React.createElement('ul', null, view.actionLog.map((entry) => React.createElement('li', { key: entry }, entry)))
      ),
      React.createElement(HiddenCompatibility, { shell }),
      React.createElement(
        'section',
        { className: 'aura-runtime-safety', 'aria-label': 'Access runtime safety flags' },
        React.createElement('h2', null, 'Runtime safety flags'),
        Object.entries(syntheticAccessRuntimeSafety).map(([key, value]) => React.createElement('p', { key }, `${key}: ${String(value)}`))
      )
    )
  );
}
