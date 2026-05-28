'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import {
  getM04SyntheticWorkScreen,
  m04SyntheticWorkScenario
} from '../src/m04-synthetic-work-slice.mjs';
import { syntheticWorkQueueRuntimeSafety, useSyntheticWorkQueueStore } from '../src/state/useSyntheticWorkQueueStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M04-S01': {
    title: 'Work Queue Board',
    subtitle: 'Coordinate synthetic clinic-day tasks across PreVisit, FrontDesk, Rooming, NP review, and readiness graph context without creating or completing real tasks.'
  },
  'M04-S02': {
    title: 'Task SLA Heatmap',
    subtitle: 'Display SLA pressure and due-window labels as operational visibility only. No timers, rules, escalation engines, or queue mutations run.'
  },
  'M04-S03': {
    title: 'Workflow Run Inspector',
    subtitle: 'Inspect synthetic workflow trace labels and dependency states without starting, signaling, retrying, or advancing workflow runs.'
  },
  'M04-S04': {
    title: 'Escalation Chain Viewer',
    subtitle: 'Review escalation ownership and handoff paths as human-review labels only. No notification, routing, or assignment runtime is enabled.'
  },
  'M04-S05': {
    title: 'Temporal Execution Trace',
    subtitle: 'Show Temporal-style execution history labels, replay boundaries, dead-letter labels, and compensation placeholders without workers or event runtime.'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'task mutation=false',
  'workflow execution=false',
  'workflow routing=false',
  'event emission=false',
  'event consumption=false',
  'replay=false',
  'dead-letter=false',
  'audit persistence=false',
  'database access=false',
  'writeback=false',
  'patient messaging=false',
  'AI execution=false',
  'product behavior=false'
];

const disabledActionLabels = [
  'No task creation',
  'No real owner assignment',
  'No task completion',
  'No escalation routing',
  'No workflow start',
  'No workflow signal',
  'No event emission',
  'No event replay',
  'No dead-letter creation',
  'No audit persistence',
  'No writeback',
  'No patient messaging'
];

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'aura-module-route-nav', 'aria-label': 'M04 Work product routes' },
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

function slaTone(label) {
  if (label === 'on_track') return 'green';
  if (label === 'blocked') return 'black';
  if (label === 'at_risk') return 'red';
  return 'yellow';
}

function readinessTone(label) {
  if (label === 'readiness_green') return 'green';
  if (label === 'readiness_red') return 'red';
  if (label === 'readiness_black') return 'black';
  return 'yellow';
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
    { className: 'aura-command-filters', 'aria-label': 'Work queue filters and local controls' },
    React.createElement(
      'label',
      null,
      'Queue',
      React.createElement(
        'select',
        { value: state.queueFilter, onChange: (event) => dispatch({ type: 'set_queue_filter', queueFilter: event.target.value }) },
        view.queueOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All queues' : option))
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
      'SLA lane',
      React.createElement(
        'select',
        { value: state.slaFilter, onChange: (event) => dispatch({ type: 'set_sla_filter', slaFilter: event.target.value }) },
        view.slaOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All SLA lanes' : option))
      )
    ),
    React.createElement(
      'label',
      null,
      'Sort',
      React.createElement(
        'select',
        { value: state.sortMode, onChange: (event) => dispatch({ type: 'set_sort_mode', sortMode: event.target.value }) },
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'sla' ? 'SLA pressure' : option === 'owner' ? 'Owner' : 'Dependency module'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close task drawer' : 'Open task drawer')
  );
}

function TaskCard({ task, selected, onSelect }) {
  const tone = slaTone(task.effectiveSlaLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(task.taskKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, task.dueWindowLabel),
      React.createElement(ReadinessBadge, { color: tone, label: task.effectiveSlaLabel })
    ),
    React.createElement('h2', null, task.taskLabel),
    React.createElement('p', null, `${task.visitLabel} / ${task.queueLabel}`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, task.effectiveOwnerLabel),
      React.createElement(StatusChip, null, task.dependencyModuleId),
      React.createElement(StatusChip, null, task.auditRef)
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Readiness'), React.createElement('dd', null, task.readinessLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Status'), React.createElement('dd', null, task.statusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Workflow'), React.createElement('dd', null, task.workflowTraceLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Escalation'), React.createElement('dd', null, task.escalationLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Source'), React.createElement('dd', null, task.sourceStatusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function WorkTaskGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Work task cards' },
    view.tasks.map((task) =>
      React.createElement(TaskCard, {
        key: task.taskKey,
        task,
        selected: task.taskKey === view.selectedTask.taskKey,
        onSelect: (taskKey) => dispatch({ type: 'select_task', taskKey })
      })
    )
  );
}

function WorkTaskDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'work-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected synthetic task'),
    React.createElement('h2', { id: 'work-drawer-heading' }, view.selectedTask.taskLabel),
    React.createElement('p', null, `${view.selectedTask.visitLabel} / ${view.selectedTask.queueLabel} / ${view.selectedTask.dueWindowLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Work evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_item_reviewed', taskKey: item.taskKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-inline-actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', taskKey: view.selectedTask.taskKey, ownerLabel: 'Flow Captain' }) }, 'Assign Flow Captain locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_sla_lane', taskKey: view.selectedTask.taskKey, slaLabel: 'due_soon' }) }, 'Move to due soon locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_blocker', taskKey: view.selectedTask.taskKey }) }, 'Add synthetic blocker'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_trace_note', taskKey: view.selectedTask.taskKey, label: 'Local trace note' }) }, 'Add synthetic trace note')
    )
  );
}

function DistributionPanel({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-readiness-distribution', 'aria-label': 'Work queue readiness and SLA distribution' },
    view.readinessDistribution.map((item) =>
      React.createElement(
        'article',
        { key: item.readinessLabel },
        React.createElement(ReadinessBadge, { color: readinessTone(item.readinessLabel), label: item.readinessLabel }),
        React.createElement('strong', null, `${item.count}`)
      )
    ),
    view.slaDistribution.map((item) =>
      React.createElement(
        'article',
        { key: item.slaLabel },
        React.createElement(ReadinessBadge, { color: slaTone(item.slaLabel), label: item.slaLabel }),
        React.createElement('strong', null, `${item.count}`)
      )
    )
  );
}

function BlockerPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-huddle-list', 'aria-label': 'Synthetic Work blockers and escalation labels' },
    view.blockers.map((blocker) => {
      const task = view.allTasks.find((candidate) => candidate.taskKey === blocker.taskKey) ?? view.selectedTask;
      return React.createElement(
        'article',
        { className: blocker.discussed ? 'aura-huddle-issue-card is-discussed' : 'aura-huddle-issue-card', key: blocker.blockerKey },
        React.createElement(
          'div',
          { className: 'aura-card-topline' },
          React.createElement('span', null, task.dueWindowLabel),
          React.createElement(StatusChip, { tone: blocker.discussed ? 'green' : 'yellow' }, blocker.discussed ? 'Discussed locally' : 'Human review required')
        ),
        React.createElement('h2', null, blocker.label),
        React.createElement('p', null, `${task.taskLabel} / ${task.visitLabel}`),
        React.createElement('p', null, `${blocker.ownerLabel} / ${task.dependencyModuleId} / ${task.auditRef}`),
        React.createElement(
          'button',
          { type: 'button', onClick: () => dispatch({ type: 'mark_blocker_discussed', blockerKey: blocker.blockerKey }), disabled: blocker.discussed },
          blocker.discussed ? 'Discussed locally' : 'Mark discussed locally'
        )
      );
    })
  );
}

function SlaHeatmap({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm04-sla-heatmap-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'SLA visibility only'),
    React.createElement('h2', { id: 'm04-sla-heatmap-title' }, 'Synthetic task SLA heatmap'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      ['on_track', 'due_soon', 'at_risk', 'blocked'].map((lane) =>
        React.createElement(
          'article',
          { className: `clinic-day-board-card aura-readiness-border-${slaTone(lane)}`, key: lane },
          React.createElement(ReadinessBadge, { color: slaTone(lane), label: lane }),
          view.allTasks
            .filter((task) => task.effectiveSlaLabel === lane)
            .map((task) =>
              React.createElement(
                'button',
                { type: 'button', key: task.taskKey, onClick: () => dispatch({ type: 'select_task', taskKey: task.taskKey }) },
                `${task.taskLabel} / ${task.effectiveOwnerLabel}`
              )
            )
        )
      )
    )
  );
}

function WorkflowInspector({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm04-workflow-inspector-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'No workflow execution'),
    React.createElement('h2', { id: 'm04-workflow-inspector-title' }, 'Synthetic workflow run inspector'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      view.allTasks.map((task) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: task.taskKey },
          React.createElement('h3', null, task.workflowTraceLabel),
          React.createElement('p', null, `${task.taskLabel} / ${task.dependencyModuleId} / ${task.sourceStatusLabel}`),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_trace_reviewed', taskKey: task.taskKey, sectionKey: 'workflow' }) }, 'Mark trace reviewed locally')
        )
      )
    )
  );
}

function EscalationViewer({ view, dispatch }) {
  const chains = ['MA Pod', 'Flow Captain', 'NP Owner', 'Collaborating Physician'];
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm04-escalation-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'No escalation routing'),
    React.createElement('h2', { id: 'm04-escalation-title' }, 'Synthetic escalation chain viewer'),
    React.createElement(
      'ol',
      { className: 'workflow-compact-stepper', 'aria-label': 'Synthetic escalation labels' },
      chains.map((chain) =>
        React.createElement(
          'li',
          { className: chain === 'Flow Captain' ? 'workflow-compact-phase is-active' : 'workflow-compact-phase', key: chain },
          React.createElement('span', null, chain),
          React.createElement('strong', null, chain === 'Flow Captain' ? 'visibility coordinator' : 'human review label'),
          React.createElement('em', null, 'label only')
        )
      )
    ),
    React.createElement(BlockerPanel, { view, dispatch })
  );
}

function TemporalTrace({ view, dispatch }) {
  const traceSections = ['scheduled label', 'blocked label', 'review label', 'closed label'];
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm04-temporal-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'No workers, replay, or dead letters'),
    React.createElement('h2', { id: 'm04-temporal-title' }, 'Synthetic Temporal execution trace'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      traceSections.map((section) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: section },
          React.createElement('span', null, section),
          React.createElement('strong', null, view.selectedTask.workflowTraceLabel),
          React.createElement('em', null, `${view.selectedTask.auditRef} / event replay disabled`),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_trace_reviewed', taskKey: view.selectedTask.taskKey, sectionKey: section }) }, 'Mark trace section reviewed locally')
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-action-log', 'aria-label': 'Synthetic trace notes' },
      [...view.traceNotes, ...view.reviewedTraceSections.map((key) => ({ noteKey: key, label: `Reviewed ${key}` }))].slice(0, 6).map((note) => React.createElement('p', { key: note.noteKey }, note.label))
    )
  );
}

function ScreenSpecificWorkbench({ shell, view, dispatch }) {
  if (shell.screenId === 'M04-S02') return React.createElement(SlaHeatmap, { view, dispatch });
  if (shell.screenId === 'M04-S03') return React.createElement(WorkflowInspector, { view, dispatch });
  if (shell.screenId === 'M04-S04') return React.createElement(EscalationViewer, { view, dispatch });
  if (shell.screenId === 'M04-S05') return React.createElement(TemporalTrace, { view, dispatch });

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm04-work-queue-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Queue visibility / no task mutation'),
    React.createElement('h2', { id: 'm04-work-queue-title' }, 'Synthetic task queue'),
    React.createElement(WorkTaskGrid, { view, dispatch })
  );
}

function StateCoveragePanel() {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm04-state-coverage-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'PHI-safe state coverage'),
    React.createElement('h2', { id: 'm04-state-coverage-title' }, 'State coverage and degraded behavior'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      m04SyntheticWorkScenario.statePack.map((state) =>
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
    { className: 'previsit-panel', 'aria-label': 'Source-specified M04 Work detail' },
    React.createElement('p', { className: 'shell-trace' }, 'static source detail preserved in developer controls'),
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
    { className: 'previsit-action-rail', 'aria-label': 'Disabled Work actions' },
    React.createElement('h2', null, 'Disabled Work actions'),
    disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

function ProductFinalizationPath({ currentScreenId }) {
  const phases = [
    ['M07', 'PreVisit finalized'],
    ['M08', 'Front desk finalized'],
    ['M16', 'Rooming finalized'],
    ['M17', 'NP review finalized'],
    ['M04', 'Work in focus'],
    ['M03', 'Readiness spine next']
  ];

  return React.createElement(
    'section',
    {
      className: 'workflow-rail workflow-rail-compact',
      'aria-labelledby': `${currentScreenId}-product-finalization-path-title`,
      'data-product-finalization-route-count': '30',
      'data-product-behavior-implemented': 'false'
    },
    React.createElement(
      'div',
      { className: 'workflow-rail-header' },
      React.createElement(
        'div',
        null,
        React.createElement('p', { className: 'product-eyebrow' }, 'Ordered product finalization'),
        React.createElement('h2', { id: `${currentScreenId}-product-finalization-path-title` }, 'PreVisit to front desk to rooming to NP review to Work to readiness graph')
      ),
      React.createElement('span', { className: 'workflow-compact-status' }, 'synthetic local state only')
    ),
    React.createElement(
      'ol',
      { className: 'workflow-compact-stepper', 'aria-label': 'Ordered product finalization modules' },
      phases.map(([moduleId, label]) =>
        React.createElement(
          'li',
          {
            className: moduleId === 'M04' ? 'workflow-compact-phase is-active' : 'workflow-compact-phase',
            key: moduleId
          },
          React.createElement('span', null, moduleId),
          React.createElement('strong', null, label),
          React.createElement('em', null, moduleId === 'M04' ? 'Current module' : 'Connected context')
        )
      )
    ),
    React.createElement(
      'p',
      { className: 'workflow-boundary-note' },
      'This path is review evidence only. No task persistence, workflow routing, event fabric, audit write, message, writeback, or product behavior is executed.'
    )
  );
}

export function M04WorkOrchestrationClient({ runtimeRoutes, shell }) {
  const screen = getM04SyntheticWorkScreen(shell.screenId);
  const copy = screenCopy[shell.screenId] ?? { title: shell.screenName, subtitle: 'Synthetic Work visibility surface.' };
  const { state, view, dispatch } = useSyntheticWorkQueueStore();
  const screenPanel = m04SyntheticWorkScenario.screenPanels[shell.screenId];

  return React.createElement(
    'div',
    {
      className: 'aura-product-module-page m04-work-product-page',
      'data-module-id': shell.moduleId,
      'data-screen-id': shell.screenId,
      'data-route': shell.route,
      'data-m04-product-ui-finalized': 'true',
      'data-static-shell-primary': 'false',
      'data-product-behavior-implemented': 'false',
      'data-m04-synthetic-work-scenario-id': m04SyntheticWorkScenario.scenarioId,
      'data-synthetic-work-safety': JSON.stringify(syntheticWorkQueueRuntimeSafety)
    },
    React.createElement(
      AuraProductShell,
      {
        eyebrow: 'AURA Work',
        title: copy.title,
        subtitle: copy.subtitle,
        contextItems: [
          m04SyntheticWorkScenario.siteLabel,
          m04SyntheticWorkScenario.dayLabel,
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
            sourceArtifacts: m04SyntheticWorkScenario.sourceArtifacts,
            testRefs: shell.sourceTrace.testRefs,
            disabledRuntimeFlags,
            buildPhase: 'Phase 1 Product UI Recovery / M04 full module review'
          }),
          React.createElement(SourceDetail, { shell })
        )
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('p', { className: 'visually-hidden' }, 'Synthetic task queue'),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedTask.visitLabel, variant: 'compact' }),
      React.createElement(ProductFinalizationPath, { currentScreenId: shell.screenId }),
      React.createElement(
        'section',
        { className: 'aura-command-summary', 'aria-label': 'M04 Work operational summary' },
        React.createElement(MetricCard, { label: 'Visible tasks', value: `${view.allTasks.length}`, detail: 'Synthetic task labels only', tone: 'green' }),
        React.createElement(MetricCard, { label: 'Open blockers', value: `${view.openBlockerCount}`, detail: 'Human review labels', tone: view.openBlockerCount > 0 ? 'red' : 'green' }),
        React.createElement(MetricCard, { label: 'Reviewed evidence', value: `${view.reviewedItemCount}`, detail: 'Local demo state only', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'Trace notes', value: `${view.traceNoteCount}`, detail: 'No worker or event runtime', tone: 'neutral' })
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(DistributionPanel, { view }),
      React.createElement(
        'section',
        { className: 'previsit-panel', 'aria-labelledby': 'm04-screen-role-title' },
        React.createElement('p', { className: 'aura-product-eyebrow' }, screenPanel?.roleLabel ?? 'source-backed labels only'),
        React.createElement('h2', { id: 'm04-screen-role-title' }, screenPanel?.title ?? screen?.title ?? shell.screenName),
        React.createElement(
          'div',
          { className: 'clinic-day-board-grid' },
          (screenPanel?.rows ?? []).map((row) =>
            React.createElement(
              'article',
              { className: 'clinic-day-board-card', key: row },
              React.createElement('span', null, 'Route-specific workbench content'),
              React.createElement('strong', null, row),
              React.createElement('em', null, 'synthetic label only')
            )
          )
        )
      ),
      React.createElement(ScreenSpecificWorkbench, { shell, view, dispatch }),
      state.drawerOpen ? React.createElement(WorkTaskDrawer, { view, dispatch }) : null,
      React.createElement(BlockerPanel, { view, dispatch }),
      React.createElement(StateCoveragePanel),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Synthetic Work local action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        view.actionLog.map((entry) => React.createElement('p', { key: entry }, entry))
      ),
      React.createElement(DisabledActionRail, null),
      React.createElement('p', { className: 'visually-hidden' }, 'synthetic Work product surface')
    )
  );
}
