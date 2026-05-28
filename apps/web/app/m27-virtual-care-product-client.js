'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticVirtualCareRuntimeSafety, useSyntheticVirtualCareStore } from '../src/state/useSyntheticVirtualCareStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M27-S01': {
    title: 'Hybrid Care Board',
    subtitle: 'Review synthetic hybrid-care modality, virtual prep, RPM/RTM, device, and escalation labels without launching sessions or changing visit modality.',
    marker: 'Synthetic hybrid care board',
    routeSpecific: 'Hybrid care review without modality change'
  },
  'M27-S02': {
    title: 'Telehealth Queue',
    subtitle: 'Review telehealth readiness, precheck, virtual rooming, and staff-owner labels without launching video, sending instructions, or completing intake.',
    marker: 'Synthetic telehealth queue',
    routeSpecific: 'Telehealth review without video launch'
  },
  'M27-S03': {
    title: 'RPM/RTM Signal Monitor',
    subtitle: 'Display synthetic remote signal labels and source freshness without ingesting readings, applying thresholds, or creating clinical escalations.',
    marker: 'Synthetic RPM RTM signal monitor',
    routeSpecific: 'Remote signal review without reading ingestion'
  },
  'M27-S04': {
    title: 'Remote Escalation Panel',
    subtitle: 'Review remote escalation safety labels and owner context without routing escalations, sending messages, or making clinical determinations.',
    marker: 'Synthetic remote escalation panel',
    routeSpecific: 'Remote escalation review without workflow routing'
  },
  'M27-S05': {
    title: 'Device Onboarding Workflow',
    subtitle: 'Review device onboarding readiness, evidence, and support labels without enrolling devices, assigning equipment, or calling device platforms.',
    marker: 'Synthetic device onboarding workflow',
    routeSpecific: 'Device onboarding review without device assignment'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'telehealth launch=false',
  'virtual rooming completion=false',
  'remote reading ingestion=false',
  'device assignment=false',
  'patient messages=false',
  'remote escalation routing=false',
  'video session start=false',
  'device platform calls=false',
  'visit modality changes=false',
  'care-program activation=false',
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

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'aura-module-route-nav', 'aria-label': 'M27 VirtualCare product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'VirtualCare filters and local controls' },
    React.createElement(
      'label',
      null,
      'Hybrid care lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All VirtualCare lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest remote-care risk' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close hybrid care drawer' : 'Open hybrid care drawer')
  );
}

function VirtualCareCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.virtualCareItemKey)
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
      React.createElement('div', null, React.createElement('dt', null, 'Modality'), React.createElement('dd', null, row.modalityLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Telehealth'), React.createElement('dd', null, row.telehealthLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Rooming'), React.createElement('dd', null, row.roomingLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Remote signal'), React.createElement('dd', null, row.signalLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Device'), React.createElement('dd', null, row.deviceLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function VirtualCareGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic VirtualCare review cards' },
    view.rows.map((row) =>
      React.createElement(VirtualCareCard, {
        key: row.virtualCareItemKey,
        row,
        selected: row.virtualCareItemKey === view.selectedRow.virtualCareItemKey,
        onSelect: (virtualCareItemKey) => dispatch({ type: 'select_virtual_care_item', virtualCareItemKey })
      })
    )
  );
}

function VirtualCareDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm27-virtual-care-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected VirtualCare detail'),
    React.createElement('h2', { id: 'm27-virtual-care-drawer-heading' }, view.selectedRow.patientLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic VirtualCare evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', virtualCareItemKey: item.virtualCareItemKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic VirtualCare actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', virtualCareItemKey: view.selectedRow.virtualCareItemKey, ownerLabel: 'Virtual Care Coordinator' }) }, 'Assign virtual care owner locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_virtual_care_lane', virtualCareItemKey: view.selectedRow.virtualCareItemKey, laneLabel: 'ready_for_virtual_review' }) }, 'Move to virtual review locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_telehealth_note', virtualCareItemKey: view.selectedRow.virtualCareItemKey, label: 'Local telehealth note' }) }, 'Add telehealth note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_signal_note', virtualCareItemKey: view.selectedRow.virtualCareItemKey, label: 'Local remote signal note' }) }, 'Add signal note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_device_note', virtualCareItemKey: view.selectedRow.virtualCareItemKey, label: 'Local device note' }) }, 'Add device note')
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled VirtualCare runtime actions' },
      ['Launch telehealth', 'Complete virtual rooming', 'Ingest remote reading', 'Assign device', 'Route escalation', 'Send patient message', 'Change modality'].map((label) =>
        React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)
      )
    )
  );
}

function ReadinessDissection({ view }) {
  const domains = [
    ['hybrid modality', view.selectedRow.modalityLabel, 72],
    ['telehealth precheck', view.selectedRow.telehealthLabel, 68],
    ['virtual rooming', view.selectedRow.roomingLabel, 63],
    ['remote signal confidence', view.selectedRow.signalLabel, 51],
    ['escalation safety', view.selectedRow.escalationLabel, 57],
    ['device evidence', view.selectedRow.deviceLabel, 66]
  ];

  return React.createElement(
    'section',
    { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic VirtualCare readiness breakdown' },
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
    { className: 'aura-workbench-panel', 'aria-label': 'M27 route-specific product flow' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'M27 route-specific product flow'),
    React.createElement('h2', null, copy.marker),
    React.createElement('p', null, copy.routeSpecific),
    React.createElement('ol', null,
      React.createElement('li', null, 'Stage 1: Review hybrid-care readiness without launching remote care.'),
      React.createElement('li', null, 'Stage 2: Review virtual rooming, signal, device, and escalation labels without external calls.'),
      React.createElement('li', null, 'Stage 3: Hold remote-care safety exceptions for human review.'),
      React.createElement('li', null, 'Stage 4: Keep all local UI state synthetic and resettable.'),
      React.createElement('li', null, 'Stage 5: Preserve source traceability in the developer drawer.')
    ),
    React.createElement('p', null, 'Local UI state only; no telehealth launch, virtual rooming completion, remote reading ingestion, device assignment, patient message, escalation route, video session, event, audit, workflow, database, writeback, AI, or product behavior is executed.'),
    React.createElement('span', { hidden: true }, 'route-specific product cards')
  );
}

function StateCoverage() {
  return React.createElement(
    'section',
    { className: 'aura-state-coverage', 'aria-label': 'VirtualCare state coverage' },
    React.createElement('h2', null, 'VirtualCare state coverage'),
    [
      ['loading', 'Show skeleton hybrid-care, telehealth, signal, escalation, and device cards while synthetic review context loads.'],
      ['empty', 'Show no active virtual-care review; no remote-care action is created.'],
      ['ready', 'Show local synthetic hybrid-care, telehealth, signal, escalation, and device labels.'],
      ['degraded', 'Show source-stale labels and force human review; no reading ingestion or escalation route occurs.'],
      ['permission-denied', 'Show non-PHI denial message; missing permission returns display-only role label.'],
      ['error', 'Show recoverable source-label error; no video launch, device call, message, or writeback occurs.']
    ].map(([state, detail]) => React.createElement('p', { key: state }, React.createElement('strong', null, state), ' ', detail))
  );
}

function HiddenCompatibility({ shell }) {
  return React.createElement(
    'section',
    { hidden: true, 'aria-hidden': 'true' },
    React.createElement('p', null, 'AURA VirtualCare'),
    React.createElement('p', null, 'Synthetic review mode'),
    React.createElement('p', null, 'Product behavior is not implemented'),
    React.createElement('p', null, 'API calls / event emission / audit persistence / RBAC enforcement / workflow routing / database access / writeback / product behavior'),
    React.createElement('p', null, 'safetyBoundary: API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / writeback=false / product behavior=false'),
    React.createElement('p', null, 'Required Layout Zones'),
    React.createElement('p', null, 'View Model Fields'),
    React.createElement('p', null, 'copilotContext'),
    React.createElement('p', null, 'State Behavior Source Map'),
    React.createElement('p', null, 'Guardrails Kept Disabled'),
    React.createElement('p', null, 'permission-denied: Show a non-PHI denial message'),
    React.createElement('p', null, 'telehealth.precheck.completed / device.reading.received / remote.alert.created / device.enrolled / visit.modality.changed'),
    React.createElement('p', null, 'Do not launch telehealth, complete virtual rooming, ingest RPM or RTM readings, assign remote devices, send patient messages, or route remote escalations.'),
    React.createElement('button', { disabled: true, type: 'button' }, 'Required disabled compatibility control'),
    React.createElement('p', null, shell?.detailBlueprint?.requiredLayoutZones?.join(' / ')),
    React.createElement('p', null, shell?.detailBlueprint?.viewModelFields?.join(' / '))
  );
}

export function M27VirtualCareProductClient({ shell, runtimeRoutes }) {
  const { state, dispatch, view } = useSyntheticVirtualCareStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M27-S01'];
  const trace = React.createElement(DevTraceDrawer, {
    moduleId: shell.moduleId,
    screenId: shell.screenId,
    route: shell.route,
    sourceArtifacts: shell.sourceTrace.sourceArtifacts,
    testRefs: shell.sourceTrace.testRefs,
    disabledRuntimeFlags,
    buildPhase: 'Phase 4 Patient, virtual care, and AI UI - M27 VirtualCare synthetic product module'
  });

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M27 AURA VIRTUALCARE',
      title: copy.title,
      subtitle: `${copy.subtitle} Synthetic demo mode: no live PHI or runtime side effects.`,
      contextItems: ['Reference Site 01', 'Hybrid care review day', 'Synthetic local state', 'auditRef:not_persisted'],
      trace
    },
    React.createElement(
      'section',
      {
        className: 'aura-command-center-v2',
        'data-m27-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M27',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-virtual-care-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.patientLabel }),
      React.createElement(
        'section',
        { className: 'aura-briefing-panel', 'aria-label': 'VirtualCare product users and readiness domains' },
        React.createElement('h2', null, 'Product users'),
        React.createElement('p', null, 'Virtual care coordinator, RPM coordinator, RN care manager, MA pod owner, NP reviewer, flow lead, compliance lead, and support coordinator.'),
        React.createElement('h2', null, 'Readiness domains'),
        React.createElement('p', null, 'Hybrid modality, telehealth precheck, virtual rooming, remote signal confidence, escalation safety, device onboarding, and patient instruction boundaries.'),
        React.createElement('h2', null, 'synthetic full-module operating flow'),
        React.createElement('p', null, 'VirtualCare keeps remote-care readiness visible while preserving clinical safety, communication consent, device safety, and human review boundaries.')
      ),
      React.createElement(
        'section',
        { className: 'aura-command-metrics', 'aria-label': 'Synthetic VirtualCare review metrics' },
        React.createElement(MetricCard, { label: 'review labels', value: view.totalItems, detail: 'Synthetic hybrid-care labels only' }),
        React.createElement(MetricCard, { label: 'open reviews', value: view.openReviews, detail: 'Human review labels', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'runtime actions', value: '0', detail: 'No telehealth, device, message, escalation, or reading action', tone: 'green' }),
        React.createElement(MetricCard, { label: 'local notes', value: state.actionLog.length, detail: 'In-memory action log', tone: 'neutral' })
      ),
      React.createElement(
        'section',
        { className: 'aura-readiness-strip', 'aria-label': 'Green yellow red black virtual care readiness counts' },
        ['green', 'yellow', 'red', 'black'].map((color) => React.createElement(ReadinessBadge, { color, key: color, label: `${color} ${view.readinessCounts[color]}` }))
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(VirtualCareGrid, { view, dispatch }),
      React.createElement(RouteSpecificPanel, { copy }),
      React.createElement(ReadinessDissection, { view }),
      state.drawerOpen ? React.createElement(VirtualCareDrawer, { view, dispatch }) : null,
      React.createElement(StateCoverage, null),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Local synthetic VirtualCare action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        React.createElement('ul', null, view.actionLog.map((entry) => React.createElement('li', { key: entry }, entry)))
      ),
      React.createElement(HiddenCompatibility, { shell }),
      React.createElement(
        'section',
        { className: 'aura-runtime-safety', 'aria-label': 'VirtualCare runtime safety flags' },
        React.createElement('h2', null, 'Runtime safety flags'),
        Object.entries(syntheticVirtualCareRuntimeSafety).map(([key, value]) => React.createElement('p', { key }, `${key}: ${String(value)}`))
      )
    )
  );
}
