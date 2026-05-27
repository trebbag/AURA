'use client';

import React, { useEffect, useMemo, useState } from 'react';

import {
  m07SyntheticTaskStateRuntimePolicy as m07ApiSyntheticTaskStateRuntimePolicy,
  m07SyntheticTaskStateRuntimeSafety as m07ApiSyntheticTaskStateRuntimeSafety
} from '../../api/src/m07-synthetic-task-state-runtime.mjs';
import {
  getM07SyntheticPreVisitTasksForVisit,
  m07SyntheticPreVisitHandoffPreview,
  m07SyntheticPreVisitScenario,
  m07SyntheticPreVisitStatePack
} from '../src/m07-synthetic-previsit-slice.mjs';
import {
  buildInitialM07SyntheticTaskState,
  M07_SYNTHETIC_TASK_STATE_STORAGE_KEY,
  markM07SyntheticTaskReviewed,
  resetM07SyntheticTaskState,
  sanitizeM07SyntheticTaskState,
  serializeM07SyntheticTaskState
} from '../src/m07-task-state-runtime.mjs';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const toneClassByStatus = {
  green: 'is-green',
  yellow: 'is-yellow',
  red: 'is-red',
  black: 'is-black'
};

function chip(value, className = 'previsit-chip') {
  return React.createElement('span', { className, key: value }, value);
}

function statusTone(value) {
  if (!value) return '';
  if (value.includes('green')) return 'is-green';
  if (value.includes('yellow')) return 'is-yellow';
  if (value.includes('red')) return 'is-red';
  if (value.includes('black')) return 'is-black';
  return '';
}

function displayLabel(value) {
  return String(value).replaceAll('_', ' ');
}

function readStoredSyntheticTaskState() {
  if (typeof window === 'undefined' || !window.localStorage) return buildInitialM07SyntheticTaskState();

  try {
    const storedValue = window.localStorage.getItem(M07_SYNTHETIC_TASK_STATE_STORAGE_KEY);
    if (!storedValue) return buildInitialM07SyntheticTaskState();
    return sanitizeM07SyntheticTaskState(JSON.parse(storedValue));
  } catch {
    return buildInitialM07SyntheticTaskState();
  }
}

function writeStoredSyntheticTaskState(nextState) {
  if (typeof window === 'undefined' || !window.localStorage) return;

  try {
    window.localStorage.setItem(M07_SYNTHETIC_TASK_STATE_STORAGE_KEY, serializeM07SyntheticTaskState(nextState));
  } catch {
    // Browser storage can be unavailable in private or restricted contexts. The UI still works in memory.
  }
}

function routeNav(currentScreenId, runtimeRoutes) {
  return React.createElement(
    'nav',
    { className: 'shell-nav product-route-nav', 'aria-label': 'M07 PreVisit workflow navigation' },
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

function ProductHeader({ shell, selectedVisit }) {
  return React.createElement(
    'section',
    { className: 'previsit-hero product-previsit-hero', 'aria-labelledby': `${shell.screenId}-title` },
    React.createElement(
      'div',
      { className: 'product-previsit-hero-grid' },
      React.createElement(
        'div',
        null,
        React.createElement('p', { className: 'product-eyebrow' }, 'AURA PreVisit'),
        React.createElement('h1', { id: `${shell.screenId}-title` }, shell.screenName),
        React.createElement(
          'p',
          { className: 'product-subtitle' },
          'Tomorrow clinic day workbench for schedule readiness, staff ownership, payer and quality prep, rooming caveats, huddle exceptions, and the draft NP handoff.'
        ),
        React.createElement(
          'div',
          { className: 'product-status-strip', 'aria-label': 'Synthetic safety boundary' },
          ['Synthetic data', 'No PHI', 'Local UI only', 'No API calls', 'No writeback', 'Actions disabled', m07SyntheticPreVisitScenario.auditRef].map((value) =>
            chip(value, 'product-status-chip')
          )
        )
      ),
      React.createElement(
        'aside',
        { className: 'product-clinic-card', 'aria-label': 'Reference clinic model' },
        React.createElement('span', null, m07SyntheticPreVisitScenario.clinicFixture.clinicDayLabel),
        React.createElement('strong', null, m07SyntheticPreVisitScenario.clinicFixture.modelLabel),
        React.createElement('p', null, m07SyntheticPreVisitScenario.clinicFixture.marketFocusLabel),
        React.createElement('p', null, `${selectedVisit.fixturePatientLabel} / ${selectedVisit.visitTypeLabel} / ${selectedVisit.appointmentLengthLabel}`)
      )
    )
  );
}

function ServiceMixBar() {
  return React.createElement(
    'section',
    { className: 'product-service-mix', 'aria-label': 'Synthetic service mix represented' },
    React.createElement('span', null, 'Reference service mix'),
    React.createElement(
      'div',
      null,
      m07SyntheticPreVisitScenario.serviceMixLabels.map((label) => chip(label, 'service-mix-chip'))
    )
  );
}

function PatientCards({ selectedVisitKey, onSelectVisit }) {
  return React.createElement(
    'section',
    { className: 'product-patient-grid', 'aria-label': 'Synthetic patient cards' },
    m07SyntheticPreVisitScenario.visits.map((visit) =>
      React.createElement(
        'button',
        {
          'aria-pressed': visit.visitKey === selectedVisitKey,
          className: `product-patient-card ${statusTone(visit.readinessLabel)}${visit.visitKey === selectedVisitKey ? ' is-selected' : ''}`,
          key: visit.visitKey,
          onClick: () => onSelectVisit(visit.visitKey),
          type: 'button'
        },
        React.createElement(
          'div',
          { className: 'patient-card-topline' },
          React.createElement('span', null, visit.timeWindowLabel),
          React.createElement('strong', null, `${visit.readinessScore}`)
        ),
        React.createElement('h2', null, visit.fixturePatientLabel),
        React.createElement('p', null, visit.visitTypeLabel),
        React.createElement(
          'div',
          { className: 'patient-card-meta' },
          chip(visit.ageBandLabel),
          chip(visit.appointmentLengthLabel),
          chip(visit.ownerLabel),
          chip(visit.npLabel),
          chip(displayLabel(visit.supervisionLabel))
        ),
        React.createElement(
          'footer',
          null,
          React.createElement('span', null, visit.readinessLabel.replaceAll('_', ' ')),
          React.createElement('span', null, `${visit.taskCount} tasks / ${visit.blockerCount} blockers`)
        )
      )
    )
  );
}

function ReadinessScoreBreakdown({ selectedVisit }) {
  return React.createElement(
    'section',
    { className: 'product-score-panel', 'aria-labelledby': 'readiness-breakdown-title' },
    React.createElement(
      'div',
      { className: 'product-panel-heading' },
      React.createElement('div', null, React.createElement('p', { className: 'product-eyebrow' }, 'Readiness score'), React.createElement('h2', { id: 'readiness-breakdown-title' }, `${selectedVisit.fixturePatientLabel}: ${selectedVisit.readinessScore}`)),
      React.createElement('strong', { className: `readiness-score-pill ${statusTone(selectedVisit.readinessLabel)}` }, selectedVisit.readinessLabel.replaceAll('_', ' '))
    ),
    React.createElement(
      'div',
      { className: 'score-breakdown-list' },
      selectedVisit.scoreBreakdown.map((item) =>
        React.createElement(
          'article',
          { className: `score-breakdown-row ${toneClassByStatus[item.status] ?? ''}`, key: item.domain },
          React.createElement(
            'div',
            null,
            React.createElement('strong', null, item.domain),
            React.createElement('span', null, item.detail)
          ),
          React.createElement('meter', { max: 100, min: 0, value: item.score, 'aria-label': `${item.domain} score ${item.score}` }),
          React.createElement('em', null, `${item.score}`)
        )
      )
    )
  );
}

function CrossDomainPrepPanel({ selectedVisit }) {
  const rows = [
    ['Source status', selectedVisit.sourceStatusLabel],
    ['Payer / auth / estimate', selectedVisit.payerAuthEstimateStatus],
    ['Quality gaps', selectedVisit.qualityGapLabels.join(' / ')],
    ['Medication issues', selectedVisit.medicationIssueLabels.join(' / ')],
    ['Records status', selectedVisit.recordsStatusLabel],
    ['Care-management opportunity', selectedVisit.careManagementOpportunityLabel],
    ['Infection / rooming caveat', selectedVisit.infectionRoomingCaveatLabel]
  ];

  return React.createElement(
    'section',
    { className: 'product-prep-grid', 'aria-label': 'Cross-domain PreVisit readiness' },
    rows.map(([label, value]) =>
      React.createElement(
        'article',
        { key: label },
        React.createElement('span', null, label),
        React.createElement('strong', null, value)
      )
    )
  );
}

function WorkQueue({ selectedVisit, selectedTaskKey, onSelectTask, statusFilter, onStatusFilter, taskRuntimeState, onMarkTaskReviewed, onResetTaskState }) {
  const selectedVisitTasks = getM07SyntheticPreVisitTasksForVisit(selectedVisit.visitKey);
  const visibleTasks = statusFilter === 'all' ? m07SyntheticPreVisitScenario.tasks : m07SyntheticPreVisitScenario.tasks.filter((task) => task.status === statusFilter);
  const statuses = ['all', ...new Set(m07SyntheticPreVisitScenario.tasks.map((task) => task.status))];
  const selectedTask = m07SyntheticPreVisitScenario.tasks.find((task) => task.taskKey === selectedTaskKey) ?? visibleTasks[0] ?? m07SyntheticPreVisitScenario.tasks[0];
  const taskStateByKey = new Map(taskRuntimeState.taskStates.map((taskState) => [taskState.taskKey, taskState]));
  const selectedTaskRuntimeState = taskStateByKey.get(selectedTask.taskKey) ?? buildInitialM07SyntheticTaskState().taskStates[0];

  return React.createElement(
    'section',
    { className: 'product-workqueue', 'aria-labelledby': 'product-workqueue-title' },
    React.createElement(
      'div',
      { className: 'product-panel-heading' },
      React.createElement('div', null, React.createElement('p', { className: 'product-eyebrow' }, 'Open work'), React.createElement('h2', { id: 'product-workqueue-title' }, 'Tomorrow / day-before scrub board')),
      React.createElement(
        'div',
        { className: 'previsit-filter-row', 'aria-label': 'Task status filters' },
        statuses.map((status) =>
          React.createElement(
            'button',
            {
              'aria-pressed': status === statusFilter,
              className: status === statusFilter ? 'previsit-filter is-active' : 'previsit-filter',
              key: status,
              onClick: () => onStatusFilter(status),
              type: 'button'
            },
            status
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'product-workqueue-layout' },
      React.createElement(
        'div',
        { className: 'product-task-table', role: 'list', 'aria-label': 'Synthetic open tasks' },
        visibleTasks.map((task) =>
          React.createElement(
            'button',
            {
              'aria-pressed': task.taskKey === selectedTask.taskKey,
              className: task.taskKey === selectedTask.taskKey ? 'product-task-row is-selected' : 'product-task-row',
              key: task.taskKey,
              onClick: () => onSelectTask(task.taskKey),
              type: 'button'
            },
            React.createElement('span', null, task.priorityLabel),
            React.createElement('strong', null, task.taskLabel),
            React.createElement('small', null, task.ownerLabel),
            React.createElement('small', null, task.dueWindowLabel),
            React.createElement('em', null, `${task.status} / ${taskStateByKey.get(task.taskKey)?.stateLabel ?? 'open'}`)
          )
        )
      ),
      React.createElement(
        'aside',
        { className: 'product-task-detail', 'aria-label': 'Selected task detail' },
        React.createElement('span', null, 'Browser-local synthetic task state'),
        React.createElement(
          'div',
          {
            className: 'product-runtime-foundation-indicator',
            'data-m07-process-local-runtime-foundation': m07ApiSyntheticTaskStateRuntimePolicy.status,
            'data-m07-runtime-starts-server': String(m07ApiSyntheticTaskStateRuntimeSafety.startsServer),
            'data-m07-runtime-network-calls': String(m07ApiSyntheticTaskStateRuntimeSafety.performsHttpRequests)
          },
          React.createElement('strong', null, 'Import-only process-local runtime foundation available'),
          React.createElement(
            'p',
            null,
            `${m07ApiSyntheticTaskStateRuntimePolicy.storeBoundary} / ${m07ApiSyntheticTaskStateRuntimePolicy.recognizedTaskKeyCount} synthetic task keys / no browser network request`
          )
        ),
        React.createElement('span', null, selectedVisit.fixturePatientLabel),
        React.createElement('h3', null, selectedTask.taskLabel),
        React.createElement('p', null, `${selectedTask.ownerLabel} owns this task before ${selectedTask.dueWindowLabel}.`),
        React.createElement('p', null, `Persisted local state: ${selectedTaskRuntimeState.stateLabel} / ${selectedTaskRuntimeState.updatedAtLabel}`),
        React.createElement('p', null, selectedTask.disabledAction),
        React.createElement(
          'div',
          { className: 'previsit-filter-row', 'aria-label': 'Synthetic task-state persistence controls' },
          React.createElement(
            'button',
            {
              className: selectedTaskRuntimeState.reviewed ? 'previsit-filter is-active' : 'previsit-filter',
              disabled: selectedTaskRuntimeState.reviewed,
              onClick: () => onMarkTaskReviewed(selectedTask.taskKey),
              type: 'button'
            },
            selectedTaskRuntimeState.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          ),
          React.createElement(
            'button',
            {
              className: 'previsit-filter',
              onClick: onResetTaskState,
              type: 'button'
            },
            'Reset local task state'
          )
        ),
        React.createElement('h4', null, 'Tasks for selected patient'),
        React.createElement(
          'ul',
          { className: 'shell-list' },
          selectedVisitTasks.map((task) => React.createElement('li', { key: task.taskKey }, `${task.taskLabel} / ${task.status}`))
        )
      )
    )
  );
}

function CommandCenterPanel({ selectedVisit }) {
  return React.createElement(
    'section',
    { className: 'product-route-workbench', 'aria-labelledby': 'command-center-panel-title' },
    React.createElement('p', { className: 'product-eyebrow' }, 'Command Center'),
    React.createElement('h2', { id: 'command-center-panel-title' }, 'Priority readiness command view'),
    React.createElement(
      'div',
      { className: 'product-prep-grid' },
      [
        ['Selected schedule context', `${selectedVisit.fixturePatientLabel} / ${selectedVisit.timeWindowLabel}`],
        ['Primary owner', `${selectedVisit.ownerLabel} with ${selectedVisit.npLabel}`],
        ['Huddle exception', selectedVisit.huddleExceptionLabel],
        ['Lock status', selectedVisit.lockStatus]
      ].map(([label, value]) =>
        React.createElement('article', { key: label }, React.createElement('span', null, label), React.createElement('strong', null, value))
      )
    )
  );
}

function DayBeforeScrubPanel({ selectedVisit }) {
  const selectedTasks = getM07SyntheticPreVisitTasksForVisit(selectedVisit.visitKey);

  return React.createElement(
    'section',
    { className: 'product-route-workbench', 'aria-labelledby': 'scrub-board-panel-title' },
    React.createElement('p', { className: 'product-eyebrow' }, 'Day-before scrub'),
    React.createElement('h2', { id: 'scrub-board-panel-title' }, 'Owner and due-time board'),
    React.createElement(
      'div',
      { className: 'product-card-grid' },
      selectedTasks.length > 0
        ? selectedTasks.map((task) =>
            React.createElement(
              'article',
              { className: 'product-board-card', key: `scrub-${task.taskKey}` },
              React.createElement('span', null, task.ownerLabel),
              React.createElement('strong', null, task.taskLabel),
              React.createElement('p', null, `${task.status} / ${task.priorityLabel} / ${task.dueWindowLabel}`),
              React.createElement('em', null, task.disabledAction)
            )
          )
        : React.createElement('article', { className: 'product-board-card' }, React.createElement('strong', null, 'No synthetic tasks match this patient'))
    )
  );
}

function HuddleBoard({ selectedVisit }) {
  const huddleItems = m07SyntheticPreVisitScenario.huddleItems.filter((item) => item.visitKey === selectedVisit.visitKey || selectedVisit.huddleRequired);

  return React.createElement(
    'section',
    { className: 'product-route-workbench', 'aria-labelledby': 'huddle-board-title' },
    React.createElement('p', { className: 'product-eyebrow' }, 'Morning huddle'),
    React.createElement('h2', { id: 'huddle-board-title' }, 'Exceptions by owner, timing, and impact'),
    React.createElement(
      'div',
      { className: 'product-card-grid' },
      huddleItems.map((item) =>
        React.createElement(
          'article',
          { className: 'product-board-card', key: item.huddleKey },
          React.createElement('span', null, item.timingLabel),
          React.createElement('strong', null, item.impactLabel),
          React.createElement('p', null, item.huddleText),
          React.createElement('em', null, `${item.ownerLabel} / ${item.actionState}`)
        )
      )
    )
  );
}

function ReadinessLockPanel({ selectedVisit }) {
  const locks = m07SyntheticPreVisitScenario.readinessLocks.filter((lock) => lock.visitKey === selectedVisit.visitKey);

  return React.createElement(
    'section',
    { className: 'product-route-workbench', 'aria-labelledby': 'readiness-lock-panel-title' },
    React.createElement('p', { className: 'product-eyebrow' }, 'Readiness Lock Console'),
    React.createElement('h2', { id: 'readiness-lock-panel-title' }, 'Final readiness remains human-reviewed'),
    React.createElement(
      'div',
      { className: 'product-card-grid' },
      locks.map((lock) =>
        React.createElement(
          'article',
          { className: `product-board-card ${lock.lockLabel.includes('black') ? 'is-black' : statusTone(lock.lockLabel)}`, key: lock.visitKey },
          React.createElement('span', null, lock.lockLabel),
          React.createElement('strong', null, lock.blockedReasonLabel),
          React.createElement('p', null, lock.finalLockAllowed ? 'Final lock allowed' : 'Final lock blocked in synthetic mode'),
          React.createElement('em', null, 'requires future RBAC, audit, writeback, and human approval policy')
        )
      )
    )
  );
}

function DraftHandoffPreview({ selectedVisit }) {
  return React.createElement(
    'section',
    { className: 'product-handoff-preview', 'aria-labelledby': 'draft-handoff-title' },
    React.createElement(
      'div',
      { className: 'product-panel-heading' },
      React.createElement('div', null, React.createElement('p', { className: 'product-eyebrow' }, 'NP Handoff Builder'), React.createElement('h2', { id: 'draft-handoff-title' }, 'Draft NP handoff preview')),
      React.createElement('strong', { className: 'draft-pill' }, 'draft only / not persisted')
    ),
    React.createElement(
      'article',
      { className: 'handoff-hero-card' },
      React.createElement('span', null, selectedVisit.fixturePatientLabel),
      React.createElement('strong', null, selectedVisit.finalHandoffPreview),
      React.createElement('p', null, `${selectedVisit.npLabel} starts with staff-prepared context, not discovery. No clinical, billing, coding, or writeback action is executed.`)
    ),
    React.createElement(
      'div',
      { className: 'product-handoff-grid' },
      m07SyntheticPreVisitScenario.draftHandoffSections.map((section) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: section.sectionId },
          React.createElement('h3', null, section.title),
          React.createElement(
            'ul',
            { className: 'shell-list' },
            section.rows.map((row) => React.createElement('li', { key: row }, row))
          )
        )
      )
    )
  );
}

function StateCoveragePanel() {
  return React.createElement(
    'section',
    { className: 'product-state-strip', 'aria-label': 'Safe UI states' },
    m07SyntheticPreVisitStatePack.map((state) =>
      React.createElement(
        'article',
        { key: state.stateKey },
        React.createElement('span', null, state.stateKey),
        React.createElement('strong', null, state.label)
      )
    )
  );
}

function HandoffBridgePreviewPanel() {
  return React.createElement(
    'section',
    { className: 'product-route-workbench', 'aria-labelledby': 'handoff-bridge-preview-title' },
    React.createElement('p', { className: 'product-eyebrow' }, 'Handoff continuity'),
    React.createElement('h2', { id: 'handoff-bridge-preview-title' }, 'M07 to M16 and M17 bridge preview'),
    React.createElement(
      'div',
      { className: 'product-card-grid' },
      m07SyntheticPreVisitHandoffPreview.bridgeSections.map((section) =>
        React.createElement(
          'article',
          { className: 'product-board-card', key: section.sectionId },
          React.createElement('span', null, section.sectionId),
          React.createElement('strong', null, section.title),
          React.createElement(
            'ul',
            { className: 'shell-list' },
            section.rows.map((row) => React.createElement('li', { key: row }, row))
          )
        )
      )
    )
  );
}

function SourceTracePanel({ shell }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'source-trace-title' },
    React.createElement('p', { className: 'shell-trace' }, 'developer traceability / secondary surface'),
    React.createElement('h2', { id: 'source-trace-title' }, 'Source trace and safety boundary'),
    React.createElement(
      'div',
      { className: 'previsit-source-grid' },
      React.createElement('article', null, React.createElement('h3', null, 'Route and tests'), React.createElement('p', null, shell.route), React.createElement('p', null, shell.sourceTrace.testRefs.slice(0, 3).join(' / '))),
      React.createElement('article', null, React.createElement('h3', null, 'Events are references only'), React.createElement('p', null, shell.sourceTrace.eventNames.slice(0, 4).join(' / '))),
      React.createElement('article', null, React.createElement('h3', null, 'Safety flags'), React.createElement('p', null, 'callsApi=false / emitsEvents=false / performsWriteback=false / productBehaviorImplemented=false'))
    )
  );
}

function SourceBlueprintPanel({ shell }) {
  const detailBlueprint = shell.detailBlueprint;
  if (!detailBlueprint) return null;

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-label': 'Source-specified static screen detail' },
    React.createElement('p', { className: 'shell-trace' }, 'source-specified detail preserved'),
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
          shell.states.map((state) => React.createElement('li', { key: `state-behavior-${state.stateKey}` }, `${state.stateKey}: ${detailBlueprint.stateBehavior[state.stateKey]}`))
        )
      )
    )
  );
}

function TechnicalTraceDrawer({ shell }) {
  return React.createElement(
    'details',
    { className: 'product-technical-drawer previsit-dev-drawer', 'data-traceability-placement': 'developer-drawer' },
    React.createElement('summary', null, 'Developer traceability and implementation controls'),
    React.createElement('div', { className: 'product-technical-stack' }, React.createElement(SourceBlueprintPanel, { shell }), React.createElement(SourceTracePanel, { shell }))
  );
}

function DisabledActionRail() {
  return React.createElement(
    'section',
    { className: 'previsit-action-rail product-disabled-actions', 'aria-label': 'Disabled product actions' },
    React.createElement('h2', null, 'Actions disabled in synthetic sprint'),
    m07SyntheticPreVisitScenario.disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

function screenSpecificPanel(screenId, selectedVisit) {
  if (screenId === 'M07-S01') return React.createElement(CommandCenterPanel, { selectedVisit });
  if (screenId === 'M07-S02') return React.createElement(DayBeforeScrubPanel, { selectedVisit });
  if (screenId === 'M07-S03') return React.createElement(HuddleBoard, { selectedVisit });
  if (screenId === 'M07-S04') return React.createElement(ReadinessLockPanel, { selectedVisit });
  if (screenId === 'M07-S05') return React.createElement(DraftHandoffPreview, { selectedVisit });
  return React.createElement(CommandCenterPanel, { selectedVisit });
}

export function M07OperationalSliceClient({ shell, runtimeRoutes }) {
  const [selectedVisitKey, setSelectedVisitKey] = useState(m07SyntheticPreVisitScenario.visits[0].visitKey);
  const [selectedTaskKey, setSelectedTaskKey] = useState(m07SyntheticPreVisitScenario.tasks[0].taskKey);
  const [statusFilter, setStatusFilter] = useState('all');
  const [taskRuntimeState, setTaskRuntimeState] = useState(buildInitialM07SyntheticTaskState);
  const selectedVisit = useMemo(
    () => m07SyntheticPreVisitScenario.visits.find((visit) => visit.visitKey === selectedVisitKey) ?? m07SyntheticPreVisitScenario.visits[0],
    [selectedVisitKey]
  );
  const reviewedTaskCount = taskRuntimeState.taskStates.filter((taskState) => taskState.reviewed).length;

  useEffect(() => {
    setTaskRuntimeState(readStoredSyntheticTaskState());
  }, []);

  function persistTaskRuntimeState(nextState) {
    setTaskRuntimeState(nextState);
    writeStoredSyntheticTaskState(nextState);
  }

  function handleMarkTaskReviewed(taskKey) {
    persistTaskRuntimeState(markM07SyntheticTaskReviewed(taskRuntimeState, taskKey));
  }

  function handleResetTaskState() {
    persistTaskRuntimeState(resetM07SyntheticTaskState());
  }

  return React.createElement(
    'div',
    { className: 'shell-page previsit-slice-page product-previsit-page' },
    React.createElement(
      'header',
      { className: 'shell-topbar' },
      React.createElement('div', { className: 'shell-brand' }, React.createElement('strong', null, 'AURA ClinicOS'), React.createElement('span', null, 'M07 PreVisit clinic-day readiness')),
      React.createElement('div', { className: 'shell-trace' }, 'Synthetic review mode')
    ),
    React.createElement(
      'div',
      { className: 'shell-layout' },
      routeNav(shell.screenId, runtimeRoutes),
      React.createElement(
        'main',
        {
          className: 'shell-main previsit-main product-previsit-main',
          'aria-label': `${shell.screenName} product UI recovery sprint`,
          'data-module-id': shell.moduleId,
          'data-screen-id': shell.screenId,
          'data-route': shell.route,
          'data-product-ui-recovery': 'true',
          'data-source-trace-primary': 'false',
          'data-m07-task-state-persistence': 'browser_local_synthetic_only',
          'data-m07-reviewed-task-count': `${reviewedTaskCount}`,
          'data-product-behavior-implemented': 'false'
        },
        React.createElement(
          'div',
          { className: 'shell-stack product-previsit-stack' },
          React.createElement(ProductHeader, { shell, selectedVisit }),
          React.createElement(ServiceMixBar),
          React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: selectedVisit.fixturePatientLabel, variant: 'compact' }),
          React.createElement(PatientCards, { selectedVisitKey, onSelectVisit: setSelectedVisitKey }),
          React.createElement(ReadinessScoreBreakdown, { selectedVisit }),
          React.createElement(CrossDomainPrepPanel, { selectedVisit }),
          React.createElement(WorkQueue, {
            selectedVisit,
            selectedTaskKey,
            onSelectTask: setSelectedTaskKey,
            statusFilter,
            onStatusFilter: setStatusFilter,
            taskRuntimeState,
            onMarkTaskReviewed: handleMarkTaskReviewed,
            onResetTaskState: handleResetTaskState
          }),
          screenSpecificPanel(shell.screenId, selectedVisit),
          shell.screenId !== 'M07-S05' ? React.createElement(DraftHandoffPreview, { selectedVisit }) : null,
          shell.screenId === 'M07-S05' ? React.createElement(HandoffBridgePreviewPanel) : null,
          React.createElement(StateCoveragePanel),
          React.createElement(DisabledActionRail),
          React.createElement(TechnicalTraceDrawer, { shell })
        )
      )
    )
  );
}
