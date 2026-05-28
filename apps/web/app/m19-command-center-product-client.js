'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { getM19SyntheticCommandCenterScreen, m19SyntheticCommandCenterScenario } from '../src/m19-synthetic-command-center-slice.mjs';
import { syntheticCommandCenterRuntimeSafety, useSyntheticCommandCenterStore } from '../src/state/useSyntheticCommandCenterStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M19-S01': {
    title: 'Flow Command Center',
    subtitle: 'Review synthetic clinic-day flow, rooming pressure, schedule risk, and readiness exceptions without live RTLS, wait-time prediction, intervention approval, or routing.'
  },
  'M19-S02': {
    title: 'Dynamic Sequence Optimizer',
    subtitle: 'Inspect sequence pressure labels while optimizer execution, patient sequencing changes, telehealth conversion, and schedule mutation remain disabled.'
  },
  'M19-S03': {
    title: 'Staff Load Map',
    subtitle: 'Review role pressure labels without staff redeployment, productivity scoring, assignment updates, or staff-location tracking.'
  },
  'M19-S04': {
    title: 'Bottleneck Root-Cause Card',
    subtitle: 'Surface bottleneck source and recovery labels without root-cause computation, event emission, workflow routing, or incident creation.'
  },
  'M19-S05': {
    title: 'Autopilot Recommendation Queue',
    subtitle: 'Preview governed autopilot candidate labels while execution, approval, rollback, monitoring, and workflow routing remain disabled.'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'live RTLS ingestion=false',
  'delay prediction=false',
  'wait-time calculation=false',
  'optimization recommendation=false',
  'intervention approval=false',
  'sequence changes=false',
  'staff load updates=false',
  'room assignment=false',
  'staff rebalance=false',
  'telehealth conversion=false',
  'wait-time messaging=false',
  'autopilot execution=false',
  'event emission=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M19 Command Center product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Command Center filters and local controls' },
    React.createElement(
      'label',
      null,
      'Flow lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All Command Center lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'pressure' ? 'Highest flow pressure' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Command Center drawer' : 'Open Command Center drawer')
  );
}

function FlowCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.commandItemKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`),
      React.createElement(ReadinessBadge, { color: tone, label: readinessLabel(row.effectiveReadinessLabel) })
    ),
    React.createElement('h2', null, row.visitLabel),
    React.createElement('p', null, `${row.reviewTypeLabel} / ${row.effectiveLaneLabel}`),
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
      React.createElement('div', null, React.createElement('dt', null, 'Schedule'), React.createElement('dd', null, row.schedulePressureLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Room'), React.createElement('dd', null, row.roomStateLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Staff'), React.createElement('dd', null, row.staffLoadLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Bottleneck'), React.createElement('dd', null, row.bottleneckLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Intervention'), React.createElement('dd', null, row.interventionLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function FlowGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Command Center flow cards' },
    view.rows.map((row) =>
      React.createElement(FlowCard, {
        key: row.commandItemKey,
        row,
        selected: row.commandItemKey === view.selectedRow.commandItemKey,
        onSelect: (commandItemKey) => dispatch({ type: 'select_command_item', commandItemKey })
      })
    )
  );
}

function CommandDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm19-command-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected clinic-flow detail'),
    React.createElement('h2', { id: 'm19-command-drawer-heading' }, view.selectedRow.visitLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveFlowScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Command Center evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', commandItemKey: item.commandItemKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-inline-actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', commandItemKey: view.selectedRow.commandItemKey, ownerLabel: 'Flow Captain' }) }, 'Assign flow captain locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_flow_lane', commandItemKey: view.selectedRow.commandItemKey, laneLabel: 'ready_for_huddle_review' }) }, 'Move to huddle review locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_recovery_note', commandItemKey: view.selectedRow.commandItemKey, label: 'Local recovery review note' }) }, 'Add recovery note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_staff_note', commandItemKey: view.selectedRow.commandItemKey, label: 'Local staff load note' }) }, 'Add staff note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_bottleneck_note', commandItemKey: view.selectedRow.commandItemKey, label: 'Local bottleneck note' }) }, 'Add bottleneck note')
    )
  );
}

function DistributionPanel({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-readiness-distribution', 'aria-label': 'Command Center readiness distribution' },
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

function ProductPersonaPanel() {
  return React.createElement(
    'section',
    { className: 'product-service-mix', 'aria-label': 'M19 users and domains' },
    React.createElement('span', null, 'Product users'),
    React.createElement(
      'div',
      null,
      ['Flow Captain', 'Clinic Manager', 'MA Lead', 'Operations Executive'].map((label) =>
        React.createElement('span', { className: 'service-mix-chip', key: label }, label)
      )
    ),
    React.createElement('span', null, 'Readiness domains'),
    React.createElement(
      'div',
      null,
      ['flow pressure', 'room availability', 'staff load', 'bottleneck recovery'].map((label) =>
        React.createElement('span', { className: 'service-mix-chip', key: label }, label)
      )
    )
  );
}

function StageFlow({ view }) {
  const stages = ['Stage 1: Review clinic-day flow', 'Stage 2: Inspect sequence pressure', 'Stage 3: Hold staffing and rooming actions', 'Stage 4: Block autopilot execution'];
  return React.createElement(
    'section',
    { className: 'previsit-panel clinic-day-workflow-rail', 'aria-labelledby': 'm19-stage-flow-title' },
    React.createElement('p', { className: 'product-eyebrow' }, 'synthetic full-module operating flow'),
    React.createElement('h2', { id: 'm19-stage-flow-title' }, `${view.selectedRow.visitLabel} route-to-route flow review`),
    React.createElement(
      'div',
      { className: 'clinic-day-route-grid' },
      stages.map((stage, index) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: stage },
          React.createElement('span', null, `Stage ${index + 1}`),
          React.createElement('strong', null, stage),
          React.createElement('em', null, 'M19 Command Center')
        )
      )
    ),
    React.createElement('p', { className: 'product-safe-note' }, 'Local UI state only; selection changes review context only. No state is persisted and no workflow is routed.')
  );
}

function ReadinessBreakdown({ view }) {
  const domains = ['schedule pressure', 'room state', 'staff load', 'bottleneck recovery'];
  return React.createElement(
    'section',
    { className: 'product-score-panel', 'aria-labelledby': 'm19-score-title' },
    React.createElement(
      'div',
      { className: 'product-panel-heading' },
      React.createElement('div', null, React.createElement('p', { className: 'product-eyebrow' }, 'Synthetic readiness'), React.createElement('h2', { id: 'm19-score-title' }, `${view.selectedRow.visitLabel}: ${view.selectedRow.effectiveFlowScoreLabel}`)),
      React.createElement('strong', { className: 'readiness-score-pill is-yellow' }, view.selectedRow.effectiveLaneLabel.replaceAll('_', ' '))
    ),
    React.createElement(
      'div',
      { className: 'score-breakdown-list' },
      domains.map((domain, index) => {
        const value = Math.max(36, Number(view.selectedRow.effectiveFlowScoreLabel) - index * 7);
        return React.createElement(
          'article',
          { className: 'score-breakdown-row is-yellow', key: domain },
          React.createElement('div', null, React.createElement('strong', null, domain), React.createElement('span', null, index === 0 ? view.selectedRow.schedulePressureLabel : index === 1 ? view.selectedRow.roomStateLabel : index === 2 ? view.selectedRow.staffLoadLabel : view.selectedRow.bottleneckLabel)),
          React.createElement('meter', { max: 100, min: 0, value, 'aria-label': `${domain} synthetic readiness score` }),
          React.createElement('em', null, `${value}`)
        );
      })
    )
  );
}

function FlowPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm19-flow-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Flow rollup without intervention'),
    React.createElement('h2', { id: 'm19-flow-title' }, 'Synthetic flow command center'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      view.laneDistribution.map((lane) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: lane.laneLabel },
          React.createElement('span', null, 'Command Center lane'),
          React.createElement('strong', null, lane.laneLabel),
          React.createElement('em', null, `${lane.count} synthetic visits`),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', commandItemKey: view.selectedRow.commandItemKey, sectionKey: lane.laneLabel }) }, 'Mark lane reviewed locally')
        )
      )
    )
  );
}

function SequencePanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm19-sequence-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Sequence review without optimization'),
    React.createElement('h2', { id: 'm19-sequence-title' }, 'Synthetic dynamic sequence optimizer'),
    React.createElement(
      'ol',
      { className: 'workflow-compact-stepper', 'aria-label': 'Sequence optimizer boundary steps' },
      ['sequence pressure label / no optimizer execution', 'late-arrival label / no rescheduling', 'dependency warning label / no workflow routing', 'telehealth conversion label / conversion disabled'].map((step) =>
        React.createElement(
          'li',
          { className: 'workflow-compact-phase', key: step },
          React.createElement('span', null, 'Review'),
          React.createElement('strong', null, step),
          React.createElement('em', null, view.selectedRow.visitLabel)
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_recovery_note', commandItemKey: view.selectedRow.commandItemKey, label: 'Local sequence review note' }) }, 'Add sequence note locally')
  );
}

function StaffPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm19-staff-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Staff load review without assignment'),
    React.createElement('h2', { id: 'm19-staff-title' }, 'Synthetic staff load map'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      ['podLabel', 'maPodLabel', 'staffLoadLabel', 'interventionLabel'].map((field) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: field },
          React.createElement('h3', null, field),
          React.createElement('p', null, view.selectedRow[field]),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', commandItemKey: view.selectedRow.commandItemKey, sectionKey: field }) }, 'Review locally')
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_staff_note', commandItemKey: view.selectedRow.commandItemKey, label: 'Local staff load note' }) }, 'Add staff note locally')
  );
}

function BottleneckPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-huddle-list', 'aria-label': 'Synthetic bottleneck root-cause card' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Bottleneck root-cause without calculation'),
    React.createElement('h2', null, 'Synthetic bottleneck root-cause card'),
    ['bottleneck source label / no root-cause calculation', 'dependency label / no event emission', 'recovery option label / no workflow routing', view.selectedRow.interventionLabel].map((label, index) =>
      React.createElement(
        'article',
        { className: 'aura-huddle-issue-card', key: label },
        React.createElement(
          'div',
          { className: 'aura-card-topline' },
          React.createElement('span', null, `Bottleneck review item ${index + 1}`),
          React.createElement(StatusChip, { tone: 'yellow' }, 'human review required')
        ),
        React.createElement('h2', null, label),
        React.createElement('p', null, `${view.selectedRow.visitLabel} / ${view.selectedRow.effectiveOwnerLabel}`),
        React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_bottleneck_note', commandItemKey: view.selectedRow.commandItemKey, label: 'Local bottleneck note' }) }, 'Add local bottleneck note')
      )
    )
  );
}

function AutopilotPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm19-autopilot-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Autopilot review without execution'),
    React.createElement('h2', { id: 'm19-autopilot-title' }, 'Synthetic autopilot recommendation queue'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      ['autopilot candidate label / execution disabled', 'human safety review label / approval disabled', 'rollback readiness label / rollback not active', view.selectedRow.autopilotLabel].map((label) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: label },
          React.createElement('span', null, 'Autopilot governance'),
          React.createElement('strong', null, label),
          React.createElement('em', null, 'human review required')
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_autopilot_note', commandItemKey: view.selectedRow.commandItemKey, label: 'Local autopilot governance note' }) }, 'Add autopilot note locally')
  );
}

function ScreenSpecificWorkbench({ shell, view, dispatch }) {
  if (shell.screenId === 'M19-S02') return React.createElement(SequencePanel, { view, dispatch });
  if (shell.screenId === 'M19-S03') return React.createElement(StaffPanel, { view, dispatch });
  if (shell.screenId === 'M19-S04') return React.createElement(BottleneckPanel, { view, dispatch });
  if (shell.screenId === 'M19-S05') return React.createElement(AutopilotPanel, { view, dispatch });
  return React.createElement(FlowPanel, { view, dispatch });
}

function StateCoveragePanel({ shell }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm19-state-coverage-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'PHI-safe state coverage'),
    React.createElement('h2', { id: 'm19-state-coverage-title' }, 'Command Center state coverage'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      shell.states.map((state) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: state.stateKey },
          React.createElement('h3', null, state.stateKey),
          React.createElement('p', null, shell.detailBlueprint.stateBehavior[state.stateKey])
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
    { className: 'previsit-panel', 'aria-label': 'Source-specified M19 Command Center detail' },
    React.createElement('p', { className: 'shell-trace' }, 'static source detail preserved in developer controls'),
    React.createElement('p', { className: 'visually-hidden' }, `events: ${shell.sourceTrace.eventNames.join(' / ')}`),
    React.createElement('p', { className: 'visually-hidden' }, 'safetyBoundary: API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / live RTLS ingestion=false / delay prediction=false / optimization recommendation=false / intervention approval=false / sequence changes=false / staff load updates=false / room assignment=false / autopilot execution=false / wait-time messaging=false / writeback=false / product behavior=false'),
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

function DisabledActionRail({ screen }) {
  const labels = [...screen.disabledActionLabels, ...m19SyntheticCommandCenterScenario.disabledRuntimeExpansionLabels];
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': 'Disabled Command Center actions' },
    React.createElement('h2', null, 'Disabled Command Center actions'),
    [...new Set(labels)].map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

export function M19CommandCenterProductClient({ runtimeRoutes, shell }) {
  const screen = getM19SyntheticCommandCenterScreen(shell.screenId);
  const copy = screenCopy[shell.screenId] ?? { title: shell.screenName, subtitle: 'Synthetic Command Center product surface.' };
  const { state, view, dispatch } = useSyntheticCommandCenterStore();

  return React.createElement(
    'div',
    {
      className: 'aura-product-module-page m19-command-center-product-page',
      'data-module-id': shell.moduleId,
      'data-screen-id': shell.screenId,
      'data-route': shell.route,
      'data-m19-product-ui-finalized': 'true',
      'data-synthetic-full-module-ui': 'true',
      'data-module-depth-client': 'M19',
      'data-product-depth-level': 'synthetic_full_module',
      'data-static-shell-primary': 'false',
      'data-product-behavior-implemented': 'false',
      'data-next-clinic-day-vertical-slice-id': 'm19-synthetic-command-center-vertical-slice',
      'data-command-center-scenario-id': m19SyntheticCommandCenterScenario.scenarioId,
      'data-command-center-route-count': String(m19SyntheticCommandCenterScenario.routeCount),
      'data-connected-clinic-day-route-count': String(m19SyntheticCommandCenterScenario.connectedClinicDayRouteCount),
      'data-synthetic-command-center-safety': JSON.stringify(syntheticCommandCenterRuntimeSafety)
    },
    React.createElement(
      AuraProductShell,
      {
        eyebrow: 'AURA Command Center',
        title: copy.title,
        subtitle: copy.subtitle,
        contextItems: [
          m19SyntheticCommandCenterScenario.siteLabel,
          'Clinic-day flow review',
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
            sourceArtifacts: m19SyntheticCommandCenterScenario.sourceArtifacts,
            testRefs: shell.sourceTrace.testRefs,
            disabledRuntimeFlags,
            buildPhase: 'Phase 3 Product UI Recovery / M19 full module review'
          }),
          React.createElement(SourceDetail, { shell })
        )
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('p', { className: 'visually-hidden' }, 'Synthetic review mode'),
      React.createElement('p', { className: 'visually-hidden' }, 'Product behavior is not implemented'),
      React.createElement('p', { className: 'visually-hidden' }, 'synthetic full-module operating flow'),
      React.createElement('p', { className: 'visually-hidden' }, 'route-specific product cards'),
      React.createElement('p', { className: 'visually-hidden' }, 'predict delay disabled and optimization recommendation disabled'),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.visitLabel, variant: 'compact' }),
      React.createElement(ProductPersonaPanel, null),
      React.createElement(
        'section',
        { className: 'aura-command-summary', 'aria-label': 'M19 Command Center operational summary' },
        React.createElement(MetricCard, { label: 'Synthetic visits', value: `${view.allRows.length}`, detail: 'Clinic-flow labels only', tone: 'green' }),
        React.createElement(MetricCard, { label: 'Open flow risk', value: `${view.openFlowRiskCount}`, detail: 'Human review labels', tone: view.openFlowRiskCount > 0 ? 'red' : 'green' }),
        React.createElement(MetricCard, { label: 'Evidence reviewed', value: `${view.reviewedEvidenceCount}`, detail: 'Local demo state only', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'Recovery notes', value: `${view.recoveryNoteCount}`, detail: 'No workflow routing', tone: 'neutral' })
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(DistributionPanel, { view }),
      React.createElement(FlowGrid, { view, dispatch }),
      React.createElement(StageFlow, { view }),
      React.createElement(ReadinessBreakdown, { view }),
      React.createElement(
        'section',
        { className: 'previsit-panel', 'aria-labelledby': 'm19-screen-role-title' },
        React.createElement('p', { className: 'aura-product-eyebrow' }, screen?.boardLabel ?? 'source-backed labels only'),
        React.createElement('h2', { id: 'm19-screen-role-title' }, screen?.title ?? shell.screenName),
        React.createElement(
          'div',
          { className: 'clinic-day-board-grid' },
          (screen?.surfaceRows ?? []).map((row) =>
            React.createElement(
              'article',
              { className: 'clinic-day-board-card', key: row },
              React.createElement('span', null, 'Route-specific Command Center content'),
              React.createElement('strong', null, row),
              React.createElement('em', null, 'synthetic label only')
            )
          )
        )
      ),
      React.createElement(ScreenSpecificWorkbench, { shell, view, dispatch }),
      state.drawerOpen ? React.createElement(CommandDrawer, { view, dispatch }) : null,
      React.createElement(StateCoveragePanel, { shell }),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Synthetic Command Center local action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        view.actionLog.map((entry) => React.createElement('p', { key: entry }, entry))
      ),
      React.createElement(DisabledActionRail, { screen }),
      React.createElement('p', { className: 'visually-hidden' }, 'synthetic Command Center product surface')
    )
  );
}
