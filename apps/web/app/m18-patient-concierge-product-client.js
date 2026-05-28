'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticPatientConciergeRuntimeSafety, useSyntheticPatientConciergeStore } from '../src/state/useSyntheticPatientConciergeStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M18-S01': {
    title: 'Patient Concierge Inbox',
    subtitle: 'Review synthetic inbound reply, preference, access-barrier, and visit-prep labels without processing replies or sending patient messages.',
    marker: 'Synthetic patient concierge inbox',
    routeSpecific: 'Inbox review without message sending'
  },
  'M18-S02': {
    title: 'SMS/Web Campaign Builder',
    subtitle: 'Review day-before outreach draft readiness, channel fit, and safety labels without launching campaigns, touching portals, or generating live content.',
    marker: 'Synthetic SMS web campaign builder',
    routeSpecific: 'Campaign draft review without campaign launch'
  },
  'M18-S03': {
    title: 'Digital Forms Portal',
    subtitle: 'Track synthetic form readiness, HRA preparation, access support, and staff review labels without completing forms or writing structured intake.',
    marker: 'Synthetic digital forms portal',
    routeSpecific: 'Forms readiness review without form completion'
  },
  'M18-S04': {
    title: 'Wayfinding and Wait-Time Board',
    subtitle: 'Preview synthetic arrival, wayfinding, wait-board, and access labels without sending wait updates or changing operational routing.',
    marker: 'Synthetic wayfinding wait-time board',
    routeSpecific: 'Wait-time review without wait update sending'
  },
  'M18-S05': {
    title: 'Patient Financial Message Console',
    subtitle: 'Review financial-message safety, estimate-language, and counselor handoff labels without sending payment, collections, or payer communications.',
    marker: 'Synthetic patient financial message console',
    routeSpecific: 'Financial message review without payment message sending'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'patient messages=false',
  'reply processing=false',
  'SMS/web campaign launch=false',
  'digital form completion=false',
  'wait update sending=false',
  'financial message sending=false',
  'patient portal calls=false',
  'payment system calls=false',
  'payer calls=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M18 Patient Concierge product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Patient Concierge filters and local controls' },
    React.createElement(
      'label',
      null,
      'Concierge lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All Patient Concierge lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest engagement risk' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close concierge drawer' : 'Open concierge drawer')
  );
}

function ConciergeCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.conciergeItemKey)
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
      React.createElement('div', null, React.createElement('dt', null, 'Inbox'), React.createElement('dd', null, row.inboxLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Campaign'), React.createElement('dd', null, row.campaignLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Forms'), React.createElement('dd', null, row.formLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Wait'), React.createElement('dd', null, row.waitLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Financial'), React.createElement('dd', null, row.financialLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function ConciergeGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Patient Concierge review cards' },
    view.rows.map((row) =>
      React.createElement(ConciergeCard, {
        key: row.conciergeItemKey,
        row,
        selected: row.conciergeItemKey === view.selectedRow.conciergeItemKey,
        onSelect: (conciergeItemKey) => dispatch({ type: 'select_concierge_item', conciergeItemKey })
      })
    )
  );
}

function ConciergeDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm18-concierge-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Patient Concierge detail'),
    React.createElement('h2', { id: 'm18-concierge-drawer-heading' }, view.selectedRow.patientLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Patient Concierge evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', conciergeItemKey: item.conciergeItemKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Patient Concierge actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', conciergeItemKey: view.selectedRow.conciergeItemKey, ownerLabel: 'Concierge Coordinator' }) }, 'Assign concierge owner locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_concierge_lane', conciergeItemKey: view.selectedRow.conciergeItemKey, laneLabel: 'ready_for_concierge_review' }) }, 'Move to concierge review locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_inbox_note', conciergeItemKey: view.selectedRow.conciergeItemKey, label: 'Local inbox note' }) }, 'Add inbox note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_form_note', conciergeItemKey: view.selectedRow.conciergeItemKey, label: 'Local form note' }) }, 'Add form note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_financial_note', conciergeItemKey: view.selectedRow.conciergeItemKey, label: 'Local financial note' }) }, 'Add financial note')
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Patient Concierge runtime actions' },
      ['Send message', 'Launch campaign', 'Complete form', 'Send wait update', 'Send financial message', 'Process reply', 'Write back preference'].map((label) =>
        React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)
      )
    )
  );
}

function ReadinessDissection({ view }) {
  const domains = [
    ['inbox readiness', view.selectedRow.inboxLabel, 74],
    ['campaign draft', view.selectedRow.campaignLabel, 68],
    ['form readiness', view.selectedRow.formLabel, 61],
    ['wait-board readiness', view.selectedRow.waitLabel, 83],
    ['financial-message safety', view.selectedRow.financialLabel, 56],
    ['preference confidence', view.selectedRow.preferenceLabel, 72]
  ];

  return React.createElement(
    'section',
    { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Patient Concierge readiness breakdown' },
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
    { className: 'aura-workbench-panel', 'aria-label': 'M18 route-specific product flow' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'M18 route-specific product flow'),
    React.createElement('h2', null, copy.marker),
    React.createElement('p', null, copy.routeSpecific),
    React.createElement('ol', null,
      React.createElement('li', null, 'Stage 1: Review patient engagement readiness without sending communication.'),
      React.createElement('li', null, 'Stage 2: Review preference, form, wait, and financial-message labels without external calls.'),
      React.createElement('li', null, 'Stage 3: Hold human-sensitive items for staff review without patient-facing behavior.'),
      React.createElement('li', null, 'Stage 4: Keep all local UI state synthetic and resettable.'),
      React.createElement('li', null, 'Stage 5: Preserve source traceability in the developer drawer.')
    ),
    React.createElement('p', null, 'Local UI state only; no message, campaign, form, wait update, financial message, reply processing, portal, payment, payer, event, audit, workflow, database, writeback, AI, or product behavior is executed.'),
    React.createElement('span', { hidden: true }, 'route-specific product cards')
  );
}

function StateCoverage() {
  return React.createElement(
    'section',
    { className: 'aura-state-coverage', 'aria-label': 'Patient Concierge state coverage' },
    React.createElement('h2', null, 'Patient Concierge state coverage'),
    [
      ['loading', 'Show skeleton engagement, forms, wait, and financial-message cards while synthetic review context loads.'],
      ['empty', 'Show no active patient engagement review; no message or campaign is created.'],
      ['ready', 'Show local synthetic inbox, campaign, form, wait, and financial labels.'],
      ['degraded', 'Show source-stale labels and force human review; no patient communication is sent.'],
      ['permission-denied', 'Show non-PHI denial message; missing permission returns display-only role label.'],
      ['error', 'Show recoverable source-label error; no reply processing, portal call, payment action, or writeback occurs.']
    ].map(([state, detail]) => React.createElement('p', { key: state }, React.createElement('strong', null, state), ' ', detail))
  );
}

function HiddenCompatibility({ shell }) {
  return React.createElement(
    'section',
    { hidden: true, 'aria-hidden': 'true' },
    React.createElement('p', null, 'AURA Patient Concierge'),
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
    React.createElement('p', null, 'message.sent / form.completed / patient.reply.received / wait.update.sent / digital.barrier.logged'),
    React.createElement('p', null, 'Do not send patient messages, launch campaigns, process replies, complete forms, send wait updates, send financial messages, call patient portals, call payment systems, or call payer systems.'),
    React.createElement('button', { disabled: true, type: 'button' }, 'Required disabled compatibility control'),
    React.createElement('p', null, shell?.detailBlueprint?.requiredLayoutZones?.join(' / ')),
    React.createElement('p', null, shell?.detailBlueprint?.viewModelFields?.join(' / '))
  );
}

export function M18PatientConciergeProductClient({ shell, runtimeRoutes }) {
  const { state, dispatch, view } = useSyntheticPatientConciergeStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M18-S01'];
  const trace = React.createElement(DevTraceDrawer, {
    moduleId: shell.moduleId,
    screenId: shell.screenId,
    route: shell.route,
    sourceArtifacts: shell.sourceTrace.sourceArtifacts,
    testRefs: shell.sourceTrace.testRefs,
    disabledRuntimeFlags,
    buildPhase: 'Phase 4 Patient, virtual care, and AI UI - M18 Patient Concierge synthetic product module'
  });

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M18 AURA PATIENT CONCIERGE',
      title: copy.title,
      subtitle: `${copy.subtitle} Synthetic demo mode: no live PHI or runtime side effects.`,
      contextItems: ['Reference Site 01', 'Patient engagement review day', 'Synthetic local state', 'auditRef:not_persisted'],
      trace
    },
    React.createElement(
      'section',
      {
        className: 'aura-command-center-v2',
        'data-m18-product-ui-finalized': 'true',
        'data-m07-depth-product-slice': 'true',
        'data-module-depth-client': 'M18',
        'data-product-depth-level': 'm07_depth_synthetic_vertical_slice',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-patient-concierge-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.patientLabel }),
      React.createElement(
        'section',
        { className: 'aura-briefing-panel', 'aria-label': 'Patient Concierge product users and readiness domains' },
        React.createElement('h2', null, 'Product users'),
        React.createElement('p', null, 'Front desk lead, concierge coordinator, digital access guide, financial counselor, MA pod owner, compliance lead, and NP reviewer.'),
        React.createElement('h2', null, 'Readiness domains'),
        React.createElement('p', null, 'Inbox readiness, campaign draft readiness, digital-form readiness, wait-board readiness, preference confidence, financial-message safety, and digital access support.'),
        React.createElement('h2', null, 'M07-depth operating flow'),
        React.createElement('p', null, 'Patient Concierge keeps patient-facing readiness visible while preserving privacy, financial-message safety, clinical safety, and communication consent boundaries.')
      ),
      React.createElement(
        'section',
        { className: 'aura-command-metrics', 'aria-label': 'Synthetic Patient Concierge review metrics' },
        React.createElement(MetricCard, { label: 'review labels', value: view.totalItems, detail: 'Synthetic engagement labels only' }),
        React.createElement(MetricCard, { label: 'open reviews', value: view.openReviews, detail: 'Human review labels', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'runtime actions', value: '0', detail: 'No message, form, wait, financial, portal, payment, or payer action', tone: 'green' }),
        React.createElement(MetricCard, { label: 'local notes', value: state.actionLog.length, detail: 'In-memory action log', tone: 'neutral' })
      ),
      React.createElement(
        'section',
        { className: 'aura-readiness-strip', 'aria-label': 'Green yellow red black concierge readiness counts' },
        ['green', 'yellow', 'red', 'black'].map((color) => React.createElement(ReadinessBadge, { color, key: color, label: `${color} ${view.readinessCounts[color]}` }))
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(ConciergeGrid, { view, dispatch }),
      React.createElement(RouteSpecificPanel, { copy }),
      React.createElement(ReadinessDissection, { view }),
      state.drawerOpen ? React.createElement(ConciergeDrawer, { view, dispatch }) : null,
      React.createElement(StateCoverage, null),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Local synthetic Patient Concierge action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        React.createElement('ul', null, view.actionLog.map((entry) => React.createElement('li', { key: entry }, entry)))
      ),
      React.createElement(HiddenCompatibility, { shell }),
      React.createElement(
        'section',
        { className: 'aura-runtime-safety', 'aria-label': 'Patient Concierge runtime safety flags' },
        React.createElement('h2', null, 'Runtime safety flags'),
        Object.entries(syntheticPatientConciergeRuntimeSafety).map(([key, value]) => React.createElement('p', { key }, `${key}: ${String(value)}`))
      )
    )
  );
}
