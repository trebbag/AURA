'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { m07M16M17SyntheticHandoffBridge, m07SyntheticPreVisitHandoffPreview } from '../src/m07-synthetic-previsit-slice.mjs';
import { getM16SyntheticRoomingScreen, m16SyntheticRoomingWorkbench } from '../src/m16-m17-synthetic-workflows.mjs';
import { syntheticRoomingRuntimeSafety, useSyntheticRoomingStore } from '../src/state/useSyntheticRoomingStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M16-S01': {
    title: 'MA Rooming Cockpit',
    subtitle: 'Move synthetic visits from prepared handoff into rooming review, ownership, caveat tracking, and NP-ready context without completing rooming.'
  },
  'M16-S02': {
    title: 'Telehealth Pre-Rooming Panel',
    subtitle: 'Review virtual-rooming readiness labels, privacy and backup-plan placeholders, and disabled identity-verification boundaries.'
  },
  'M16-S03': {
    title: 'Vitals Protocol Assistant',
    subtitle: 'Display vitals protocol placeholders and escalation labels without recording values, interpreting readings, or routing clinical action.'
  },
  'M16-S04': {
    title: 'Standing Order Panel',
    subtitle: 'Show standing-order eligibility and specimen/vaccine readiness as disabled review labels only.'
  },
  'M16-S05': {
    title: 'Final NP Handoff Screen',
    subtitle: 'Preview the source-linked M07-to-M16 handoff as draft-only staff context before the NP enters.'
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
  'recordsVitals:false',
  'performsScreening:false',
  'performsStandingOrders:false',
  'verifiesTelehealthIdentity:false',
  'performsRoomingCompletion:false',
  'performsRedFlagTriage:false',
  'finalizesHandoff:false',
  'performsAiExecution:false'
];

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'aura-module-route-nav', 'aria-label': 'M16 Rooming product routes' },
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

function laneColor(label) {
  if (label === 'green') return 'green';
  if (label === 'red') return 'red';
  if (label === 'black') return 'black';
  return 'yellow';
}

function FilterBar({ state, view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-command-filters', 'aria-label': 'Rooming filters and local controls' },
    React.createElement(
      'label',
      null,
      'Rooming lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All lanes' : option))
      )
    ),
    React.createElement(
      'label',
      null,
      'MA owner',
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'rooming' ? 'Rooming time' : option === 'risk' ? 'Highest risk' : 'Caveats first'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close rooming drawer' : 'Open rooming drawer')
  );
}

function RoomingVisitCard({ visit, selected, lane, onSelect }) {
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${lane}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(visit.visitKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, visit.arrivalLabel),
      React.createElement(ReadinessBadge, { color: lane, label: `${lane} rooming lane` })
    ),
    React.createElement('h2', null, visit.displayLabel),
    React.createElement('p', null, visit.visitTypeLabel),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, visit.ownerOverrideLabel),
      React.createElement(StatusChip, null, visit.roomLabel),
      React.createElement(StatusChip, null, visit.auditRef)
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Intake'), React.createElement('dd', null, visit.intakeStatusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Vitals'), React.createElement('dd', null, visit.vitalsStatusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Screening'), React.createElement('dd', null, visit.screeningStatusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Telehealth'), React.createElement('dd', null, visit.telehealthStatusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Order safety'), React.createElement('dd', null, visit.standingOrderStatusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Caveat'), React.createElement('dd', null, visit.roomingCaveatLabel))
    )
  );
}

function RoomingVisitGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Rooming patient cards' },
    view.visits.map((visit) => {
      const lane = laneColor(visit.effectiveLane ?? visit.roomingLane);
      return React.createElement(RoomingVisitCard, {
        key: visit.visitKey,
        visit,
        selected: visit.visitKey === view.selectedVisit.visitKey,
        lane,
        onSelect: (visitKey) => dispatch({ type: 'select_visit', visitKey })
      });
    })
  );
}

function RoomingDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'rooming-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected rooming readiness'),
    React.createElement('h2', { id: 'rooming-drawer-heading' }, view.selectedVisit.displayLabel),
    React.createElement('p', null, `${view.selectedVisit.visitTypeLabel} / ${view.selectedVisit.arrivalLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic rooming readiness items' },
      view.selectedRoomingRows.map((item) =>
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
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_caveat', visitKey: view.selectedVisit.visitKey }) }, 'Add synthetic caveat'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_handoff_note', visitKey: view.selectedVisit.visitKey, label: 'Local rooming handoff note' }) }, 'Add synthetic handoff note')
    )
  );
}

function LaneDistribution({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-readiness-distribution', 'aria-label': 'Rooming lane distribution' },
    view.laneDistribution.map((item) =>
      React.createElement(
        'article',
        { key: item.color },
        React.createElement(ReadinessBadge, { color: item.color, label: `${item.color} rooming lane` }),
        React.createElement('strong', null, `${item.count}`)
      )
    )
  );
}

function CaveatPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-huddle-list', 'aria-label': 'Rooming caveat handling' },
    view.caveats.map((item) => {
      const visit = view.allVisits.find((candidate) => candidate.visitKey === item.visitKey) ?? view.selectedVisit;
      return React.createElement(
        'article',
        { className: item.discussed ? 'aura-huddle-issue-card is-discussed' : 'aura-huddle-issue-card', key: item.caveatKey },
        React.createElement(
          'div',
          { className: 'aura-card-topline' },
          React.createElement('span', null, visit.arrivalLabel),
          React.createElement(StatusChip, { tone: item.discussed ? 'green' : 'yellow' }, item.discussed ? 'Discussed' : 'Needs review')
        ),
        React.createElement('h2', null, item.label.replaceAll('_', ' ')),
        React.createElement('p', null, `${visit.displayLabel} / ${visit.visitTypeLabel}`),
        React.createElement(
          'div',
          { className: 'aura-inline-actions' },
          React.createElement(
            'select',
            { value: item.ownerLabel, onChange: (event) => dispatch({ type: 'assign_owner', visitKey: item.visitKey, ownerLabel: event.target.value }), 'aria-label': `Assign rooming owner for ${item.label}` },
            view.ownerOptions.filter((option) => option !== 'all').map((owner) => React.createElement('option', { key: owner, value: owner }, owner))
          ),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_caveat_discussed', caveatKey: item.caveatKey }), disabled: item.discussed }, item.discussed ? 'Discussed locally' : 'Mark discussed'),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_handoff_note', visitKey: item.visitKey, label: 'Local caveat added to handoff preview' }) }, 'Add to handoff')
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
      { className: 'aura-command-summary', 'aria-label': 'Rooming operational summary' },
      React.createElement(MetricCard, { label: 'Rooming visits', value: `${view.allVisits.length}`, detail: 'Synthetic rooming queue' }),
      React.createElement(MetricCard, { label: 'Open caveats', value: `${view.openCaveatCount}`, detail: 'Human review labels only', tone: 'red' }),
      React.createElement(MetricCard, { label: 'Reviewed items', value: `${view.reviewedItemCount}`, detail: 'Local in-memory state only', tone: 'green' }),
      React.createElement(MetricCard, { label: 'Verified sections', value: `${view.verifiedSectionCount}`, detail: 'Staff-verification labels only', tone: 'yellow' }),
      React.createElement(MetricCard, { label: 'Telehealth review', value: `${view.telehealthReviewCount}`, detail: 'No identity verification' }),
      React.createElement(MetricCard, { label: 'Orders executed', value: '0', detail: 'Standing orders disabled' })
    ),
    React.createElement(LaneDistribution, { view }),
    React.createElement(FilterBar, { state, view, dispatch }),
    React.createElement(
      'section',
      { className: 'aura-command-layout' },
      React.createElement(RoomingVisitGrid, { view, dispatch }),
      state.drawerOpen ? React.createElement(RoomingDrawer, { view, dispatch }) : null
    ),
    React.createElement(CaveatPanel, { view, dispatch })
  );
}

function TelehealthScreen({ view, state, dispatch }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(FilterBar, { state, view, dispatch }),
    React.createElement(RoomingVisitGrid, { view, dispatch }),
    React.createElement(
      'section',
      { className: 'aura-prep-grid', 'aria-label': 'Telehealth pre-rooming readiness' },
      [
        ['Telehealth label', view.selectedVisit.telehealthStatusLabel],
        ['Identity boundary', 'telehealth_identity_verification_disabled'],
        ['Privacy and backup plan', 'privacy_backup_plan_human_review_label'],
        ['Technology readiness', 'technology_readiness_local_label'],
        ['Emergency escalation', 'emergency_escalation_not_routed'],
        ['Rooming action', 'disabled_virtual_rooming_completion']
      ].map(([label, value]) =>
        React.createElement('article', { key: label }, React.createElement('span', null, label), React.createElement('strong', null, value))
      )
    ),
    state.drawerOpen ? React.createElement(RoomingDrawer, { view, dispatch }) : null
  );
}

function VitalsScreen({ view, dispatch }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'section',
      { className: 'aura-command-layout' },
      React.createElement(RoomingVisitGrid, { view, dispatch }),
      React.createElement(
        'aside',
        { className: 'aura-side-rail', 'aria-label': 'Vitals protocol assistant' },
        React.createElement('h2', null, 'Vitals protocol placeholders'),
        React.createElement('p', null, view.selectedVisit.vitalsStatusLabel),
        React.createElement('h2', null, 'No vitals recording'),
        React.createElement('p', null, 'No values are entered, stored, interpreted, trended, or written back. Repeat-measurement and escalation labels are display-only.'),
        React.createElement('h2', null, 'Clinical safety boundary'),
        React.createElement('p', null, 'Red-flag triage and clinical escalation remain future human-reviewed workflows.')
      )
    ),
    React.createElement(CaveatPanel, { view, dispatch })
  );
}

function StandingOrderScreen({ view, dispatch }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'section',
      { className: 'aura-command-layout' },
      React.createElement(RoomingVisitGrid, { view, dispatch }),
      React.createElement(
        'aside',
        { className: 'aura-side-rail', 'aria-label': 'Standing order safety panel' },
        React.createElement('h2', null, 'Standing-order safety boundary'),
        React.createElement('p', null, view.selectedVisit.standingOrderStatusLabel),
        React.createElement('h2', null, 'No order execution'),
        React.createElement('p', null, 'Eligibility is not evaluated, specimens are not routed, vaccines are not released, and orders are not placed.'),
        React.createElement('h2', null, 'Human review required'),
        React.createElement('p', null, 'All standing-order labels remain disabled until a future explicit runtime decision.')
      )
    ),
    React.createElement(CaveatPanel, { view, dispatch })
  );
}

function HandoffScreen({ view, dispatch }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'section',
      { className: 'aura-command-layout' },
      React.createElement(RoomingVisitGrid, { view, dispatch }),
      React.createElement(
        'aside',
        { className: 'aura-side-rail', 'aria-label': 'Final NP handoff preview' },
        React.createElement('h2', null, 'One-page NP handoff preview'),
        React.createElement('p', null, `${view.selectedVisit.displayLabel} / ${view.selectedVisit.visitTypeLabel}`),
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
        React.createElement('h2', null, 'Local rooming handoff notes'),
        view.handoffNotes.map((note) => React.createElement('span', { className: 'aura-action-log-item', key: note.noteKey }, note.label)),
        React.createElement(
          'button',
          { type: 'button', onClick: () => dispatch({ type: 'mark_section_verified', visitKey: view.selectedVisit.visitKey, sectionKey: 'handoff' }) },
          'Mark handoff section staff-verified'
        )
      )
    ),
    React.createElement(CaveatPanel, { view, dispatch })
  );
}

function ScreenBody({ shell, view, state, dispatch }) {
  if (shell.screenId === 'M16-S02') return React.createElement(TelehealthScreen, { view, state, dispatch });
  if (shell.screenId === 'M16-S03') return React.createElement(VitalsScreen, { view, dispatch });
  if (shell.screenId === 'M16-S04') return React.createElement(StandingOrderScreen, { view, dispatch });
  if (shell.screenId === 'M16-S05') return React.createElement(HandoffScreen, { view, dispatch });
  return React.createElement(CommandScreen, { view, state, dispatch });
}

function DisabledRoomingActions() {
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': 'Disabled rooming actions' },
    React.createElement('h2', null, 'Disabled rooming actions'),
    m16SyntheticRoomingWorkbench.disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

function BoundaryFooter() {
  return React.createElement(
    'section',
    { className: 'aura-safety-footer', 'aria-label': 'Synthetic Rooming runtime boundary' },
    React.createElement(StatusChip, null, 'Synthetic in-memory UI state'),
    React.createElement(StatusChip, null, 'No API calls'),
    React.createElement(StatusChip, null, 'No vitals recording'),
    React.createElement(StatusChip, null, 'No screening completion'),
    React.createElement(StatusChip, null, 'No standing orders'),
    React.createElement(StatusChip, null, 'No rooming completion'),
    React.createElement(StatusChip, null, 'Do not complete rooming'),
    React.createElement(StatusChip, null, 'No handoff finalization'),
    React.createElement(StatusChip, null, 'No writeback'),
    React.createElement(StatusChip, null, 'auditRef:not_persisted')
  );
}

function StaticSourceDetail({ shell }) {
  const detailBlueprint = shell.detailBlueprint;
  if (!detailBlueprint) return null;

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-label': 'Source-specified rooming shell detail' },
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

function M16TraceDrawer({ shell }) {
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
      React.createElement(DevTraceDrawer, {
        moduleId: shell.moduleId,
        screenId: shell.screenId,
        route: shell.route,
        sourceArtifacts: [
          'docs/roadmap/AURA_CLINICOS_MASTER_BUILD_PLAN.md',
          'docs/roadmap/CURRENT_ACTIVE_BUILD.md',
          'docs/roadmap/BUILD_QUEUE.md',
          'docs/decisions/2026-05-18-product-ui-synthetic-runtime-mode.md',
          'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M16',
          'apps/web/src/m16-m17-synthetic-workflows.mjs',
          'apps/web/src/state/useSyntheticRoomingStore.js'
        ],
        testRefs: ['apps/web/src/product-ui/m16-product-module-smoke.mjs'],
        disabledRuntimeFlags
      }),
      React.createElement(StaticSourceDetail, { shell })
    )
  );
}

export function M16RoomingWorkbenchClient({ runtimeRoutes, shell }) {
  const { state, view, dispatch } = useSyntheticRoomingStore();
  const screen = getM16SyntheticRoomingScreen(shell.screenId);
  const copy = screenCopy[shell.screenId] ?? screenCopy['M16-S01'];

  return React.createElement(
    AuraProductShell,
    {
      title: copy.title,
      subtitle: copy.subtitle,
      eyebrow: 'M16 AURA Rooming',
      contextItems: ['Reference Site 01', 'MA rooming queue', 'M07 handoff continuity', 'Synthetic review mode'],
      trace: React.createElement(M16TraceDrawer, { shell })
    },
    React.createElement(
      'section',
      {
        className: 'aura-command-center aura-m16-product-module',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId,
        'data-route': shell.route,
        'data-workbench-id': m16SyntheticRoomingWorkbench.workbenchId,
        'data-bridge-id': shell.screenId === 'M16-S05' ? m07M16M17SyntheticHandoffBridge.bridgeId : undefined,
        'data-m16-product-module-ui': 'true',
        'data-m16-product-ui-finalized': 'true',
        'data-product-marker': shell.screenId === 'M16-S05' ? 'synthetic handoff bridge' : 'synthetic rooming workbench',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-api-calls': String(syntheticRoomingRuntimeSafety.callsApi),
        'data-event-emission': String(syntheticRoomingRuntimeSafety.emitsEvents),
        'data-database-access': String(syntheticRoomingRuntimeSafety.performsDatabaseAccess),
        'data-writeback': String(syntheticRoomingRuntimeSafety.performsWriteback),
        'data-patient-messages': String(syntheticRoomingRuntimeSafety.sendsPatientMessages),
        'data-vitals-recording': String(syntheticRoomingRuntimeSafety.recordsVitals),
        'data-rooming-completion': String(syntheticRoomingRuntimeSafety.performsRoomingCompletion),
        'data-handoff-finalization': String(syntheticRoomingRuntimeSafety.finalizesHandoff)
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedVisit.displayLabel }),
      React.createElement(
        'section',
        { className: 'aura-prep-grid', 'aria-label': 'Rooming screen purpose' },
        React.createElement('article', null, React.createElement('span', null, 'Product surface'), React.createElement('strong', null, shell.screenId === 'M16-S05' ? 'Handoff bridge' : 'Rooming workbench')),
        React.createElement('article', null, React.createElement('span', null, 'Screen role'), React.createElement('strong', null, screen?.workbenchRole ?? 'rooming_workbench')),
        React.createElement('article', null, React.createElement('span', null, 'Status'), React.createElement('strong', null, screen?.summaryLabel ?? 'Synthetic rooming review')),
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
      React.createElement(DisabledRoomingActions)
    )
  );
}
