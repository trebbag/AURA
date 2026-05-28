'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { m07M16M17SyntheticHandoffBridge, m07SyntheticPreVisitHandoffPreview } from '../src/m07-synthetic-previsit-slice.mjs';
import { getM17SyntheticNpCockpitScreen, m17SyntheticNpCockpitReadOnlyWorkbench } from '../src/m16-m17-synthetic-workflows.mjs';
import { syntheticNpCockpitRuntimeSafety, useSyntheticNpCockpitStore } from '../src/state/useSyntheticNpCockpitStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M17-S01': {
    title: 'NP Decision Cockpit',
    subtitle: 'Start the encounter from synthetic staff-prepared context, decisions-needed labels, source status, and supervision readiness without executing clinical decision support.'
  },
  'M17-S02': {
    title: 'Clinical Agenda Panel',
    subtitle: 'Organize synthetic visit purpose, patient agenda labels, quality/revenue/medication context, and missing-source labels for NP review only.'
  },
  'M17-S03': {
    title: 'Decision-Required List',
    subtitle: 'Show the synthetic decisions-needed queue and ownership labels without acknowledging prompts, completing encounter support, or routing workflow.'
  },
  'M17-S04': {
    title: 'Source-Linked Handoff Viewer',
    subtitle: 'Review the M07-to-M16 source-linked handoff as read-only synthetic context before NP action.'
  },
  'M17-S05': {
    title: 'Supervision Review Queue',
    subtitle: 'Separate autonomous owner-NP context from collaborating-physician chart-review labels without completing chart review or medical-director action.'
  }
};

const disabledRuntimeFlags = [
  'callsApi:false',
  'emitsEvents:false',
  'performsDatabaseAccess:false',
  'persistsAuditRecords:false',
  'performsWorkflowRouting:false',
  'performsWriteback:false',
  'sendsPatientMessages:false',
  'executesAi:false',
  'performsClinicalDecisionSupport:false',
  'acknowledgesPrompts:false',
  'completesEncounterSupport:false',
  'routesSupervisionReview:false',
  'completesChartReview:false',
  'performsMedicalDirectorReview:false',
  'createsOrders:false',
  'finalizesDiagnosis:false',
  'finalizesCoding:false',
  'finalizesCharges:false',
  'submitsClaims:false'
];

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'aura-module-route-nav', 'aria-label': 'M17 NP Cockpit product routes' },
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

function laneTone(lane) {
  if (lane === 'ready') return 'green';
  if (lane === 'hard_stop') return 'black';
  return 'yellow';
}

function laneLabel(lane) {
  if (lane === 'hard_stop') return 'hard stop';
  if (lane === 'needs_review') return 'needs NP review';
  return 'ready for NP review';
}

function FilterBar({ state, view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-command-filters', 'aria-label': 'NP Cockpit filters and local controls' },
    React.createElement(
      'label',
      null,
      'Agenda lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All lanes' : laneLabel(option)))
      )
    ),
    React.createElement(
      'label',
      null,
      'NP owner',
      React.createElement(
        'select',
        { value: state.ownerFilter, onChange: (event) => dispatch({ type: 'set_owner_filter', ownerFilter: event.target.value }) },
        view.ownerOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All NPs' : option))
      )
    ),
    React.createElement(
      'label',
      null,
      'Sort',
      React.createElement(
        'select',
        { value: state.sortMode, onChange: (event) => dispatch({ type: 'set_sort_mode', sortMode: event.target.value }) },
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'time' ? 'Agenda time' : option === 'risk' ? 'Hard stops first' : 'Supervision status'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close NP drawer' : 'Open NP drawer')
  );
}

function NpVisitCard({ visit, selected, onSelect }) {
  const tone = laneTone(visit.effectiveLane ?? visit.agendaLane);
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
      React.createElement('span', null, visit.timeLabel),
      React.createElement(ReadinessBadge, { color: tone, label: laneLabel(visit.effectiveLane ?? visit.agendaLane) })
    ),
    React.createElement('h2', null, visit.displayLabel),
    React.createElement('p', null, visit.visitPurposeLabel),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, visit.effectiveOwnerLabel ?? visit.npOwnerLabel),
      React.createElement(StatusChip, null, visit.supervisionStatusLabel),
      React.createElement(StatusChip, null, visit.auditRef)
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Readiness'), React.createElement('dd', null, visit.readinessLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Handoff'), React.createElement('dd', null, visit.handoffStatusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Quality'), React.createElement('dd', null, visit.qualityContextLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Revenue'), React.createElement('dd', null, visit.revenueCaveatLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Medication'), React.createElement('dd', null, visit.medicationContextLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Decision'), React.createElement('dd', null, visit.decisionNeedLabel))
    )
  );
}

function NpVisitGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic NP Cockpit patient cards' },
    view.visits.map((visit) =>
      React.createElement(NpVisitCard, {
        key: visit.visitKey,
        visit,
        selected: visit.visitKey === view.selectedVisit.visitKey,
        onSelect: (visitKey) => dispatch({ type: 'select_visit', visitKey })
      })
    )
  );
}

function NpDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'np-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected NP context'),
    React.createElement('h2', { id: 'np-drawer-heading' }, view.selectedVisit.displayLabel),
    React.createElement('p', null, `${view.selectedVisit.visitPurposeLabel} / ${view.selectedVisit.timeLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic NP source review items' },
      view.selectedSourceRows.map((item) =>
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_item_reviewed', visitKey: item.visitKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-inline-actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_decision_item', visitKey: view.selectedVisit.visitKey }) }, 'Add synthetic decision item'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_handoff_note', visitKey: view.selectedVisit.visitKey, label: 'Local NP handoff note' }) }, 'Add synthetic handoff note')
    )
  );
}

function LaneDistribution({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-readiness-distribution', 'aria-label': 'NP agenda lane distribution' },
    view.laneDistribution.map((item) =>
      React.createElement(
        'article',
        { key: item.lane },
        React.createElement(ReadinessBadge, { color: laneTone(item.lane), label: laneLabel(item.lane) }),
        React.createElement('strong', null, `${item.count}`)
      )
    )
  );
}

function DecisionPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-huddle-list', 'aria-label': 'NP decisions-needed queue' },
    view.decisionItems.map((item) => {
      const visit = view.allVisits.find((candidate) => candidate.visitKey === item.visitKey) ?? view.selectedVisit;
      return React.createElement(
        'article',
        { className: item.discussed ? 'aura-huddle-issue-card is-discussed' : 'aura-huddle-issue-card', key: item.decisionKey },
        React.createElement(
          'div',
          { className: 'aura-card-topline' },
          React.createElement('span', null, visit.timeLabel),
          React.createElement(StatusChip, { tone: item.discussed ? 'green' : 'yellow' }, item.discussed ? 'Discussed locally' : 'NP decision needed')
        ),
        React.createElement('h2', null, item.label.replaceAll('_', ' ')),
        React.createElement('p', null, `${visit.displayLabel} / ${visit.visitPurposeLabel}`),
        React.createElement(
          'div',
          { className: 'aura-inline-actions' },
          React.createElement(
            'select',
            { value: item.ownerLabel, onChange: (event) => dispatch({ type: 'assign_owner', visitKey: item.visitKey, ownerLabel: event.target.value }), 'aria-label': `Assign NP owner for ${item.label}` },
            view.ownerOptions.filter((option) => option !== 'all').map((owner) => React.createElement('option', { key: owner, value: owner }, owner))
          ),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_decision_discussed', decisionKey: item.decisionKey }), disabled: item.discussed }, item.discussed ? 'Discussed locally' : 'Mark discussed'),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_handoff_note', visitKey: item.visitKey, label: 'Local decision added to handoff preview' }) }, 'Add to handoff')
        )
      );
    })
  );
}

function CommandScreen({ view, state, dispatch }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'section',
      { className: 'aura-command-summary', 'aria-label': 'NP Cockpit operational summary' },
      React.createElement(MetricCard, { label: 'NP visits', value: `${view.allVisits.length}`, detail: 'Synthetic NP agenda' }),
      React.createElement(MetricCard, { label: 'Decision items', value: `${view.openDecisionCount}`, detail: 'Human review labels only', tone: 'yellow' }),
      React.createElement(MetricCard, { label: 'Hard stops', value: `${view.hardStopCount}`, detail: 'No autonomous action', tone: 'red' }),
      React.createElement(MetricCard, { label: 'Supervision reviews', value: `${view.supervisionReviewCount}`, detail: 'Collaborating review labels', tone: 'yellow' }),
      React.createElement(MetricCard, { label: 'Reviewed sources', value: `${view.reviewedItemCount}`, detail: 'Local in-memory state only', tone: 'green' }),
      React.createElement(MetricCard, { label: 'Finalized actions', value: '0', detail: 'Clinical and billing finalization disabled' })
    ),
    React.createElement(LaneDistribution, { view }),
    React.createElement(FilterBar, { state, view, dispatch }),
    React.createElement(
      'section',
      { className: 'aura-command-layout' },
      React.createElement(NpVisitGrid, { view, dispatch }),
      state.drawerOpen ? React.createElement(NpDrawer, { view, dispatch }) : null
    ),
    React.createElement(DecisionPanel, { view, dispatch })
  );
}

function AgendaScreen({ view, state, dispatch }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(FilterBar, { state, view, dispatch }),
    React.createElement(NpVisitGrid, { view, dispatch }),
    React.createElement(
      'section',
      { className: 'aura-prep-grid', 'aria-label': 'Clinical agenda preview labels' },
      [
        ['Visit purpose', view.selectedVisit.visitPurposeLabel],
        ['Patient agenda', 'patient agenda label only'],
        ['Safety flags', view.selectedVisit.safetyFlagLabel],
        ['Quality context', view.selectedVisit.qualityContextLabel],
        ['Medication context', view.selectedVisit.medicationContextLabel],
        ['No clinical free text', 'no diagnosis order or plan text generated']
      ].map(([label, value]) =>
        React.createElement('article', { key: label }, React.createElement('span', null, label), React.createElement('strong', null, value))
      )
    ),
    state.drawerOpen ? React.createElement(NpDrawer, { view, dispatch }) : null
  );
}

function DecisionListScreen({ view, dispatch }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'section',
      { className: 'aura-command-layout' },
      React.createElement(NpVisitGrid, { view, dispatch }),
      React.createElement(
        'aside',
        { className: 'aura-side-rail', 'aria-label': 'Decision-required safety boundary' },
        React.createElement('h2', null, 'Decision-required list'),
        React.createElement('p', null, view.selectedVisit.decisionNeedLabel),
        React.createElement('h2', null, 'No prompt acknowledgement'),
        React.createElement('p', null, 'Prompt acknowledgement, diagnosis evidence approval, order suggestions, documentation prompts, and encounter completion remain disabled.'),
        React.createElement('h2', null, 'Human review required'),
        React.createElement('p', null, 'Rows are source-linked labels only and do not execute clinical decision support.')
      )
    ),
    React.createElement(DecisionPanel, { view, dispatch })
  );
}

function HandoffViewerScreen({ view, dispatch }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'section',
      { className: 'aura-command-layout' },
      React.createElement(NpVisitGrid, { view, dispatch }),
      React.createElement(
        'aside',
        { className: 'aura-side-rail', 'aria-label': 'Source-linked handoff viewer' },
        React.createElement('h2', null, 'Source-linked handoff viewer'),
        React.createElement('p', null, `${view.selectedVisit.displayLabel} / ${view.selectedVisit.visitPurposeLabel}`),
        React.createElement('h2', null, 'Staff-completed prep'),
        React.createElement(
          'ul',
          { className: 'shell-list' },
          m07SyntheticPreVisitHandoffPreview.staffCompletedPreparation.map((row) => React.createElement('li', { key: row }, row))
        ),
        React.createElement('h2', null, 'NP decisions needed'),
        React.createElement(
          'ul',
          { className: 'shell-list' },
          m07SyntheticPreVisitHandoffPreview.npDecisionsNeeded.map((row) => React.createElement('li', { key: row }, row))
        ),
        React.createElement('h2', null, 'Local NP handoff notes'),
        view.handoffNotes.map((note) => React.createElement('span', { className: 'aura-action-log-item', key: note.noteKey }, note.label)),
        React.createElement(
          'button',
          { type: 'button', onClick: () => dispatch({ type: 'mark_section_verified', visitKey: view.selectedVisit.visitKey, sectionKey: 'np-handoff' }) },
          'Mark handoff section staff-verified'
        )
      )
    ),
    React.createElement(DecisionPanel, { view, dispatch })
  );
}

function SupervisionScreen({ view, dispatch }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'section',
      { className: 'aura-command-layout' },
      React.createElement(NpVisitGrid, { view, dispatch }),
      React.createElement(
        'aside',
        { className: 'aura-side-rail', 'aria-label': 'Supervision review queue' },
        React.createElement('h2', null, 'Supervision review queue'),
        React.createElement('p', null, view.selectedVisit.supervisionStatusLabel),
        React.createElement('h2', null, 'No chart review completion'),
        React.createElement('p', null, 'Collaborating-physician chart review, signoff, feedback, attestation, overdue routing, and medical-director review are disabled.'),
        React.createElement('h2', null, 'Supervision labels only'),
        React.createElement('p', null, 'The queue separates autonomous owner-NP labels from supervised NP review labels without routing or persistence.')
      )
    ),
    React.createElement(DecisionPanel, { view, dispatch })
  );
}

function ScreenBody({ shell, view, state, dispatch }) {
  if (shell.screenId === 'M17-S02') return React.createElement(AgendaScreen, { view, state, dispatch });
  if (shell.screenId === 'M17-S03') return React.createElement(DecisionListScreen, { view, dispatch });
  if (shell.screenId === 'M17-S04') return React.createElement(HandoffViewerScreen, { view, dispatch });
  if (shell.screenId === 'M17-S05') return React.createElement(SupervisionScreen, { view, dispatch });
  return React.createElement(CommandScreen, { view, state, dispatch });
}

function DisabledNpActions() {
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': 'Disabled NP Cockpit actions' },
    React.createElement('h2', null, 'Disabled NP Cockpit actions'),
    m17SyntheticNpCockpitReadOnlyWorkbench.disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

function BoundaryFooter() {
  return React.createElement(
    'section',
    { className: 'aura-safety-footer', 'aria-label': 'Synthetic NP Cockpit runtime boundary' },
    React.createElement(StatusChip, null, 'Synthetic in-memory UI state'),
    React.createElement(StatusChip, null, 'No API calls'),
    React.createElement(StatusChip, null, 'No clinical decision support'),
    React.createElement(StatusChip, null, 'No prompt acknowledgement'),
    React.createElement(StatusChip, null, 'No encounter completion'),
    React.createElement(StatusChip, null, 'No chart review completion'),
    React.createElement(StatusChip, null, 'No order creation'),
    React.createElement(StatusChip, null, 'No diagnosis finalization'),
    React.createElement(StatusChip, null, 'No coding or charges'),
    React.createElement(StatusChip, null, 'No writeback'),
    React.createElement(StatusChip, null, 'No AI execution'),
    React.createElement(StatusChip, null, 'auditRef:not_persisted')
  );
}

function StaticSourceDetail({ shell }) {
  const detailBlueprint = shell.detailBlueprint;
  if (!detailBlueprint) return null;

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-label': 'Source-specified NP Cockpit shell detail' },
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
          shell.states.map((state) => React.createElement('li', { key: state.stateKey }, `${state.stateKey}: ${detailBlueprint.stateBehavior[state.stateKey]}`))
        )
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Source Action Surface'),
        React.createElement('ul', { className: 'shell-list' }, shell.actionSurface.primaryActions.map((action) => React.createElement('li', { key: action }, `${action} disabled`)))
      )
    )
  );
}

function SourceTraceBoundary({ shell }) {
  const rows = [
    `operations: ${shell.sourceTrace.operationIds.slice(0, 4).join(' / ')}`,
    `events: ${shell.sourceTrace.eventNames.slice(0, 5).join(' / ')}`,
    `tests: ${shell.sourceTrace.testRefs.slice(0, 4).join(' / ')}`,
    'safetyBoundary: API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / writeback=false / product behavior=false / NP decision support=false / chart review=false / Do not diagnose'
  ];

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-label': 'Source-specified NP Cockpit boundary labels' },
    React.createElement('h2', null, 'Source trace and safety boundary'),
    React.createElement('ul', { className: 'shell-list' }, rows.map((row) => React.createElement('li', { key: row }, row)))
  );
}

function M17TraceDrawer({ shell }) {
  return React.createElement(
    'details',
    {
      className: 'aura-dev-trace-drawer',
      'data-dev-trace-drawer': 'true',
      'data-source-trace-primary': 'false'
    },
    React.createElement('summary', null, 'Source trace and implementation controls / Developer traceability'),
    React.createElement(
      'div',
      { className: 'product-technical-stack' },
      React.createElement(SourceTraceBoundary, { shell }),
      React.createElement(DevTraceDrawer, {
        moduleId: shell.moduleId,
        screenId: shell.screenId,
        route: shell.route,
        sourceArtifacts: [
          'docs/roadmap/AURA_CLINICOS_MASTER_BUILD_PLAN.md',
          'docs/roadmap/CURRENT_ACTIVE_BUILD.md',
          'docs/roadmap/BUILD_QUEUE.md',
          'docs/decisions/2026-05-18-product-ui-synthetic-runtime-mode.md',
          'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M17',
          'apps/web/src/m16-m17-synthetic-workflows.mjs',
          'apps/web/src/state/useSyntheticNpCockpitStore.js'
        ],
        testRefs: ['apps/web/src/product-ui/m17-product-module-smoke.mjs'],
        disabledRuntimeFlags
      }),
      React.createElement(StaticSourceDetail, { shell })
    )
  );
}

export function M17NpCockpitClient({ runtimeRoutes, shell }) {
  const { state, view, dispatch } = useSyntheticNpCockpitStore();
  const screen = getM17SyntheticNpCockpitScreen(shell.screenId);
  const copy = screenCopy[shell.screenId] ?? screenCopy['M17-S01'];

  return React.createElement(
    AuraProductShell,
    {
      title: copy.title,
      subtitle: copy.subtitle,
      eyebrow: 'M17 AURA NP Cockpit',
      contextItems: ['Reference Site 01', 'NP review queue', 'M07/M16 handoff continuity', 'Synthetic review mode'],
      trace: React.createElement(M17TraceDrawer, { shell })
    },
    React.createElement(
      'section',
      {
        className: 'aura-command-center aura-m17-product-module',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId,
        'data-route': shell.route,
        'data-workbench-id': m17SyntheticNpCockpitReadOnlyWorkbench.workbenchId,
        'data-bridge-id': shell.screenId === 'M17-S04' ? m07M16M17SyntheticHandoffBridge.bridgeId : undefined,
        'data-m17-product-module-ui': 'true',
        'data-m17-product-ui-finalized': 'true',
        'data-product-marker': shell.screenId === 'M17-S04' ? 'synthetic handoff bridge' : 'read-only NP Cockpit workbench',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-api-calls': String(syntheticNpCockpitRuntimeSafety.callsApi),
        'data-event-emission': String(syntheticNpCockpitRuntimeSafety.emitsEvents),
        'data-database-access': String(syntheticNpCockpitRuntimeSafety.performsDatabaseAccess),
        'data-writeback': String(syntheticNpCockpitRuntimeSafety.performsWriteback),
        'data-patient-messages': String(syntheticNpCockpitRuntimeSafety.sendsPatientMessages),
        'data-clinical-decision-support': String(syntheticNpCockpitRuntimeSafety.performsClinicalDecisionSupport),
        'data-prompt-acknowledgement': String(syntheticNpCockpitRuntimeSafety.acknowledgesPrompts),
        'data-chart-review-completion': String(syntheticNpCockpitRuntimeSafety.completesChartReview),
        'data-ai-execution': String(syntheticNpCockpitRuntimeSafety.executesAi)
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedVisit.displayLabel }),
      React.createElement(
        'section',
        { className: 'aura-prep-grid', 'aria-label': 'NP Cockpit screen purpose' },
        React.createElement('article', null, React.createElement('span', null, 'Product surface'), React.createElement('strong', null, shell.screenId === 'M17-S04' ? 'Handoff bridge' : 'NP review workbench')),
        React.createElement('article', null, React.createElement('span', null, 'Screen role'), React.createElement('strong', null, screen?.workbenchRole ?? 'np_cockpit')),
        React.createElement('article', null, React.createElement('span', null, 'Status'), React.createElement('strong', null, screen?.summaryLabel ?? 'Synthetic NP review')),
        React.createElement('article', null, React.createElement('span', null, 'Selected visit'), React.createElement('strong', null, view.selectedVisit.displayLabel)),
        React.createElement('article', null, React.createElement('span', null, 'Audit'), React.createElement('strong', null, view.selectedVisit.auditRef))
      ),
      React.createElement(ScreenBody, { shell, view, state, dispatch }),
      React.createElement(
        'article',
        { className: 'aura-command-side-panel', 'aria-label': 'Local synthetic action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        view.actionLog.map((item) => React.createElement('span', { className: 'aura-action-log-item', key: item }, item))
      ),
      React.createElement(BoundaryFooter),
      React.createElement(DisabledNpActions)
    )
  );
}
