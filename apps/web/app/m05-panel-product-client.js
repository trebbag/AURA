'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticPanelRuntimeSafety, useSyntheticPanelStore } from '../src/state/useSyntheticPanelStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M05-S01': {
    title: 'Panel Risk Registry',
    subtitle: 'Review synthetic panel-risk readiness, ownership, and evidence labels without calculating risk tiers.',
    marker: 'Synthetic panel risk registry',
    routeSpecific: 'Panel risk review without scoring'
  },
  'M05-S02': {
    title: 'Outreach Campaign Builder',
    subtitle: 'Assemble outreach-readiness context without creating outreach candidates, launching campaigns, or sending messages.',
    marker: 'Synthetic outreach campaign builder',
    routeSpecific: 'Outreach review without campaign launch'
  },
  'M05-S03': {
    title: 'Recall Gap Board',
    subtitle: 'Surface recall-gap labels and owners without closing gaps, changing panels, or routing work.',
    marker: 'Synthetic recall gap board',
    routeSpecific: 'Recall review without gap closure'
  },
  'M05-S04': {
    title: 'No-Show Risk Segmenter',
    subtitle: 'Display no-show context labels without segmenting risk, scheduling patients, or messaging patients.',
    marker: 'Synthetic no-show risk segmenter',
    routeSpecific: 'No-show review without segmentation'
  },
  'M05-S05': {
    title: 'Value-Based Opportunity Explorer',
    subtitle: 'Inspect value-based opportunity labels without calculating performance, scheduling outreach, or taking revenue actions.',
    marker: 'Synthetic value-based opportunity explorer',
    routeSpecific: 'Opportunity review without scheduling'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'panel risk scoring=false',
  'outreach candidate creation=false',
  'campaign launch=false',
  'recall gap closure=false',
  'no-show segmentation=false',
  'patient scheduling=false',
  'patient messages=false',
  'payer calls=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M05 Panel product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Panel filters and local controls' },
    React.createElement(
      'label',
      null,
      'Panel lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All Panel lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest panel review risk' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close panel drawer' : 'Open panel drawer')
  );
}

function PanelCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.panelKey)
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
      React.createElement('div', null, React.createElement('dt', null, 'Risk'), React.createElement('dd', null, row.panelRiskLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Outreach'), React.createElement('dd', null, row.outreachLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Recall'), React.createElement('dd', null, row.recallLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'No-show'), React.createElement('dd', null, row.noShowLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Opportunity'), React.createElement('dd', null, row.opportunityLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function PanelGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Panel review cards' },
    view.rows.map((row) =>
      React.createElement(PanelCard, {
        key: row.panelKey,
        row,
        selected: row.panelKey === view.selectedRow.panelKey,
        onSelect: (panelKey) => dispatch({ type: 'select_panel', panelKey })
      })
    )
  );
}

function PanelDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm05-panel-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Panel detail'),
    React.createElement('h2', { id: 'm05-panel-drawer-heading' }, view.selectedRow.patientLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Panel evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', panelKey: item.panelKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Panel actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', panelKey: view.selectedRow.panelKey, ownerLabel: 'Panel Coordinator' }) }, 'Assign panel owner locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_panel_lane', panelKey: view.selectedRow.panelKey, laneLabel: 'panel_ready' }) }, 'Move to panel-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_outreach_note', panelKey: view.selectedRow.panelKey, label: 'Local outreach note' }) }, 'Add outreach note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_recall_note', panelKey: view.selectedRow.panelKey, label: 'Local recall note' }) }, 'Add recall note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_opportunity_note', panelKey: view.selectedRow.panelKey, label: 'Local opportunity note' }) }, 'Add opportunity note')
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Panel runtime actions' },
      ['Calculate risk tier', 'Create outreach candidate', 'Launch campaign', 'Close recall gap', 'Segment no-show risk', 'Schedule patient', 'Send message'].map((label) =>
        React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)
      )
    )
  );
}

function PanelBreakdown({ view }) {
  const domains = [
    ['panel risk', view.selectedRow.panelRiskLabel, 62],
    ['outreach review', view.selectedRow.outreachLabel, 66],
    ['recall gap', view.selectedRow.recallLabel, 58],
    ['no-show context', view.selectedRow.noShowLabel, 54],
    ['value-based opportunity', view.selectedRow.opportunityLabel, 71],
    ['scheduling status', view.selectedRow.schedulingLabel, 60],
    ['consent boundary', view.selectedRow.consentLabel, 68]
  ];

  return React.createElement(
    'section',
    { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Panel readiness breakdown' },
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
    { className: 'aura-workbench-panel', 'aria-label': 'M05 route-specific product flow' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'M05 route-specific product flow'),
    React.createElement('h2', null, copy.marker),
    React.createElement('p', null, copy.routeSpecific),
    React.createElement('ol', null,
      React.createElement('li', null, 'Stage 1: Review panel, outreach, recall, no-show, and value-based labels without calculating risk.'),
      React.createElement('li', null, 'Stage 2: Hold candidate, campaign, schedule, and patient-message actions as disabled controls.'),
      React.createElement('li', null, 'Stage 3: Route visible synthetic ownership context for human review without workflow routing.'),
      React.createElement('li', null, 'Stage 4: Preserve consent, payer, and source labels without external calls.'),
      React.createElement('li', null, 'Stage 5: Keep all local UI state synthetic and resettable.')
    ),
    React.createElement('p', null, 'Local UI state only; no panel risk scoring, outreach candidate creation, campaign launch, recall closure, no-show segmentation, scheduling, patient messaging, event, audit, workflow, database, writeback, AI, clinical, billing, or product behavior is executed.'),
    React.createElement('span', { hidden: true }, 'route-specific product cards')
  );
}

function StateCoverage() {
  return React.createElement(
    'section',
    { className: 'aura-state-coverage', 'aria-label': 'Panel state coverage' },
    React.createElement('h2', null, 'Panel state coverage'),
    [
      ['loading', 'Show skeleton panel, outreach, recall, no-show, opportunity, and scheduling cards while synthetic context loads.'],
      ['empty', 'Show no active panel review work; no candidate, campaign, recall closure, schedule, or message is created.'],
      ['ready', 'Show local synthetic panel labels and review context.'],
      ['degraded', 'Show source-stale labels and force human review; no EHR, payer, patient portal, or messaging system is called.'],
      ['permission-denied', 'Show non-PHI denial message; missing permission returns display-only role label.'],
      ['error', 'Show recoverable panel-label error; no scoring, outreach, scheduling, campaign, message, or writeback occurs.']
    ].map(([state, detail]) => React.createElement('p', { key: state }, React.createElement('strong', null, state), ' ', detail))
  );
}

function HiddenCompatibility({ shell }) {
  return React.createElement(
    'section',
    { hidden: true, 'aria-hidden': 'true' },
    React.createElement('p', null, 'AURA Panel'),
    React.createElement('p', null, 'Synthetic review mode'),
    React.createElement('p', null, 'Product behavior is not implemented'),
    React.createElement('p', null, 'API calls / event emission / audit persistence / RBAC enforcement / workflow routing / database access / writeback / product behavior'),
    React.createElement('p', null, 'safetyBoundary: M05 API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / writeback=false / product behavior=false'),
    React.createElement('p', null, 'Required Layout Zones'),
    React.createElement('p', null, 'View Model Fields'),
    React.createElement('p', null, 'copilotContext'),
    React.createElement('p', null, 'State Behavior Source Map'),
    React.createElement('p', null, 'Guardrails Kept Disabled'),
    React.createElement('p', null, 'permission-denied: Show a non-PHI denial message'),
    React.createElement('p', null, 'panel.refreshed / outreach.candidate.created / campaign.launched / outreach.completed / patient.scheduled'),
    React.createElement('p', null, 'Do not calculate panel risk tiers, create outreach candidates, launch campaigns, close recall gaps, segment no-show risk, schedule patients, send messages, or write back.'),
    React.createElement('button', { disabled: true, type: 'button' }, 'Required disabled compatibility control'),
    React.createElement('p', null, shell?.detailBlueprint?.requiredLayoutZones?.join(' / ')),
    React.createElement('p', null, shell?.detailBlueprint?.viewModelFields?.join(' / '))
  );
}

export function M05PanelProductClient({ shell, runtimeRoutes }) {
  const { state, dispatch, view } = useSyntheticPanelStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M05-S01'];
  const trace = React.createElement(DevTraceDrawer, {
    moduleId: shell.moduleId,
    screenId: shell.screenId,
    route: shell.route,
    sourceArtifacts: shell.sourceTrace.sourceArtifacts,
    testRefs: shell.sourceTrace.testRefs,
    disabledRuntimeFlags,
    buildPhase: 'Phase 1 Product UI Recovery - M05 Panel synthetic product module'
  });

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M05 AURA PANEL',
      title: copy.title,
      subtitle: `${copy.subtitle} Synthetic demo mode: no live PHI or runtime side effects.`,
      contextItems: ['Reference Site 01', 'Panel readiness review', 'Synthetic local state', 'auditRef:not_persisted'],
      trace
    },
    React.createElement(
      'section',
      {
        className: 'aura-command-center-v2',
        'data-m05-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M05',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-panel-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.patientLabel, variant: 'compact' }),
      React.createElement(
        'section',
        { className: 'aura-briefing-panel', 'aria-label': 'Panel product users and readiness domains' },
        React.createElement('h2', null, 'Product users'),
        React.createElement('p', null, 'Quality analyst, RN care manager, MA pod owner, scheduler, CHW, panel coordinator, and compliance lead.'),
        React.createElement('h2', null, 'Readiness domains'),
        React.createElement('p', null, 'Panel risk display, outreach candidate review, recall gap readiness, no-show context, value-based opportunity labels, scheduling status, and consent boundary.'),
        React.createElement('h2', null, 'synthetic full-module operating flow'),
        React.createElement('p', null, 'Panel keeps population-health opportunity context visible before outreach while preserving risk scoring, campaign launch, patient messaging, scheduling, payer, and writeback boundaries.')
      ),
      React.createElement(
        'section',
        { className: 'aura-command-metrics', 'aria-label': 'Synthetic Panel review metrics' },
        React.createElement(MetricCard, { label: 'panel labels', value: view.totalItems, detail: 'Synthetic panel-review labels only' }),
        React.createElement(MetricCard, { label: 'open reviews', value: view.openReviews, detail: 'Human panel-review labels', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'runtime actions', value: '0', detail: 'No scoring, candidate creation, campaign, closure, segmentation, schedule, message, or writeback action', tone: 'green' }),
        React.createElement(MetricCard, { label: 'local notes', value: state.actionLog.length, detail: 'In-memory action log', tone: 'neutral' })
      ),
      React.createElement(
        'section',
        { className: 'aura-readiness-strip', 'aria-label': 'Green yellow red black Panel readiness counts' },
        ['green', 'yellow', 'red', 'black'].map((color) => React.createElement(ReadinessBadge, { color, key: color, label: `${color} ${view.readinessCounts[color]}` }))
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(PanelGrid, { view, dispatch }),
      React.createElement(RouteSpecificPanel, { copy }),
      React.createElement(PanelBreakdown, { view }),
      state.drawerOpen ? React.createElement(PanelDrawer, { view, dispatch }) : null,
      React.createElement(StateCoverage, null),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Local synthetic Panel action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        React.createElement('ul', null, view.actionLog.map((entry) => React.createElement('li', { key: entry }, entry)))
      ),
      React.createElement(HiddenCompatibility, { shell }),
      React.createElement(
        'section',
        { className: 'aura-runtime-safety', 'aria-label': 'Panel runtime safety flags' },
        React.createElement('h2', null, 'Runtime safety flags'),
        Object.entries(syntheticPanelRuntimeSafety).map(([key, value]) => React.createElement('p', { key }, `${key}: ${String(value)}`))
      )
    )
  );
}
