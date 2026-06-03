'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { HandoffPreview } from '../src/product-ui/handoff-preview.js';
import { HuddleIssueCard } from '../src/product-ui/huddle-issue-card.js';
import { PatientVisitCard } from '../src/product-ui/patient-visit-card.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { ReadinessBreakdown } from '../src/product-ui/readiness-breakdown.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { TaskDrawer } from '../src/product-ui/task-drawer.js';
import { syntheticPreVisitRuntimeSafety, useSyntheticPreVisitStore } from '../src/state/useSyntheticPreVisitStore.js';

const screenCopy = {
  'M07-S01': {
    title: 'Pre-Visit Command Center',
    subtitle:
      'Tomorrow clinic-day readiness across NP pods, MA ownership, payer and quality prep, care-management opportunities, huddle exceptions, and draft handoff work.'
  },
  'M07-S02': {
    title: 'Tomorrow Scrub Board',
    subtitle: 'Move every synthetic visit into the safest readiness lane before the NP starts the day.'
  },
  'M07-S03': {
    title: 'Morning Huddle Board',
    subtitle: 'Review exception-only issues, supervised NP chart-review needs, flow pressure, and same-day plans.'
  },
  'M07-S04': {
    title: 'Readiness Lock Console',
    subtitle: 'Dissect readiness domains, hard stops, warnings, override requests, and human-review lock state.'
  },
  'M07-S05': {
    title: 'NP Handoff Builder',
    subtitle: 'Prepare the one-page NP handoff from staff-completed work while keeping final actions disabled.'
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
  'performsAiExecution:false'
];

function MetricCard({ label, value, detail, tone = 'neutral' }) {
  return React.createElement(
    'article',
    { className: `aura-command-metric aura-command-metric-${tone}` },
    React.createElement('span', null, label),
    React.createElement('strong', null, value),
    React.createElement('p', null, detail)
  );
}

function FilterControls({ view, state, dispatch, includeSort = true }) {
  return React.createElement(
    'section',
    { className: 'aura-command-filters', 'aria-label': 'PreVisit filters and local controls' },
    React.createElement(
      'label',
      null,
      'NP pod',
      React.createElement(
        'select',
        {
          value: state.npFilter,
          onChange: (event) => dispatch({ type: 'set_np_filter', npFilter: event.target.value })
        },
        view.npOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All NP pods' : option))
      )
    ),
    React.createElement(
      'label',
      null,
      'Readiness',
      React.createElement(
        'select',
        {
          value: state.readinessFilter,
          onChange: (event) => dispatch({ type: 'set_readiness_filter', readinessFilter: event.target.value })
        },
        view.readinessOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All readiness states' : option))
      )
    ),
    includeSort
      ? React.createElement(
          'label',
          null,
          'Sort',
          React.createElement(
            'select',
            {
              value: state.sortMode,
              onChange: (event) => dispatch({ type: 'set_sort_mode', sortMode: event.target.value })
            },
            view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'time' ? 'Schedule time' : option === 'tasks' ? 'Open tasks' : 'Readiness risk'))
          )
        )
      : null,
    React.createElement(
      'button',
      { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) },
      state.drawerOpen ? 'Close task drawer' : 'Open task drawer'
    )
  );
}

function PodPanel({ pods }) {
  return React.createElement(
    'section',
    { className: 'aura-pod-panel', 'aria-labelledby': 'np-pods-heading' },
    React.createElement('h2', { id: 'np-pods-heading' }, 'NP pods'),
    React.createElement(
      'div',
      { className: 'aura-pod-grid' },
      pods.map((pod) =>
        React.createElement(
          'article',
          { key: pod.npLabel },
          React.createElement('strong', null, pod.npLabel),
          React.createElement('span', null, pod.maLabel),
          React.createElement('p', null, pod.supervisionLabel)
        )
      )
    )
  );
}

function PatientCardGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic patient visit cards' },
    view.visits.map((visit) =>
      React.createElement(PatientVisitCard, {
        key: visit.visitKey,
        visit,
        score: view.scoreByVisit.get(visit.visitKey),
        selected: visit.visitKey === view.selectedVisit.visitKey,
        onSelect: (visitKey) => dispatch({ type: 'select_visit', visitKey })
      })
    )
  );
}

function HuddleAndHandoffPanel({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-command-side-panel', 'aria-label': 'Huddle and handoff preview' },
    React.createElement(
      'article',
      null,
      React.createElement('h2', null, 'Huddle exceptions'),
      view.huddleItems.slice(0, 5).map((item) =>
        React.createElement(
          'div',
          { className: 'aura-mini-row', key: item.huddleKey },
          React.createElement('strong', null, item.label),
          React.createElement('span', null, `${item.ownerLabel} / ${item.impactLabel}`)
        )
      )
    ),
    React.createElement(
      'article',
      null,
      React.createElement('h2', null, 'One-page NP handoff preview'),
      view.selectedHandoffs.map((handoff) =>
        React.createElement(
          'div',
          { className: 'aura-mini-row', key: handoff.handoffKey },
          React.createElement('strong', null, handoff.sectionLabel),
          React.createElement('span', null, handoff.textLabel)
        )
      )
    ),
    React.createElement(ActionLog, { actionLog: view.actionLog })
  );
}

function ActionLog({ actionLog }) {
  return React.createElement(
    'article',
    null,
    React.createElement('h2', null, 'Local synthetic action log'),
    actionLog.map((item) => React.createElement('span', { className: 'aura-action-log-item', key: item }, item))
  );
}

function RuntimeBoundaryFooter() {
  return React.createElement(
    'section',
    { className: 'aura-safety-footer', 'aria-label': 'Synthetic runtime boundary' },
    React.createElement(StatusChip, null, 'Synthetic in-memory UI state'),
    React.createElement(StatusChip, null, 'No API calls'),
    React.createElement(StatusChip, null, 'No event emission'),
    React.createElement(StatusChip, null, 'No database writes'),
    React.createElement(StatusChip, null, 'No writeback'),
    React.createElement(StatusChip, null, 'No AI execution')
  );
}

function DevRuntimeBridgePanel({ bridge }) {
  if (!bridge) return null;
  return React.createElement(
    'section',
    {
      className: 'aura-dev-runtime-bridge',
      'aria-label': 'M07 dev runtime bridge status',
      'data-m07-dev-runtime-bridge': 'true',
      'data-browser-transport-configured': String(bridge.disabledBehaviorFlags.browserTransportConfigured),
      'data-network-calls': String(bridge.disabledBehaviorFlags.performsNetworkCalls),
      'data-database-access': String(bridge.disabledBehaviorFlags.performsDatabaseAccess),
      'data-audit-persistence': String(bridge.disabledBehaviorFlags.persistsAuditRecords),
      'data-product-behavior-implemented': String(bridge.disabledBehaviorFlags.productBehaviorImplemented)
    },
    React.createElement(
      'div',
      null,
      React.createElement('span', { className: 'aura-product-eyebrow' }, 'Dev runtime foundation'),
      React.createElement('h2', null, bridge.statusLabel),
      React.createElement(
        'p',
        null,
        `${bridge.routeLabel}: ${bridge.routePath}. ${bridge.localFallbackLabel}; ${bridge.transportLabel}.`
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-inline-actions' },
      React.createElement(StatusChip, null, 'Local fallback active'),
      React.createElement(StatusChip, null, 'No browser network call configured'),
      React.createElement(StatusChip, null, 'auditRef: not_persisted'),
      React.createElement(StatusChip, null, 'RBAC visible scaffolding only')
    )
  );
}

function CommandCenterScreen({ view, state, dispatch }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'section',
      { className: 'aura-command-summary', 'aria-label': 'PreVisit readiness summary' },
      React.createElement(MetricCard, { label: 'Total visits', value: `${view.allVisits.length}`, detail: '30-minute-heavy synthetic schedule' }),
      React.createElement(MetricCard, { label: 'Open tasks', value: `${view.openTaskCount}`, detail: 'Local synthetic task state only', tone: 'yellow' }),
      React.createElement(MetricCard, { label: 'Huddle exceptions', value: `${view.huddleItems.length}`, detail: 'Prepared for morning review', tone: 'red' }),
      React.createElement(MetricCard, { label: 'Revenue risk', value: `${view.revenueRiskCount}`, detail: 'Payer/auth/estimate labels only', tone: 'yellow' }),
      React.createElement(MetricCard, { label: 'Quality ready', value: `${view.qualityReadyCount}`, detail: 'Quality gap context ready today', tone: 'green' }),
      React.createElement(MetricCard, { label: 'Care mgmt', value: `${view.careManagementCount}`, detail: 'Opportunity labels for review' })
    ),
    React.createElement(ReadinessDistribution, { view }),
    React.createElement(PodPanel, { pods: view.referenceClinic.pods }),
    React.createElement(FilterControls, { view, state, dispatch }),
    React.createElement(
      'section',
      { className: 'aura-command-layout' },
      React.createElement(PatientCardGrid, { view, dispatch }),
      state.drawerOpen
        ? React.createElement(TaskDrawer, {
            visit: view.selectedVisit,
            tasks: view.selectedTasks,
            owners: view.owners,
            onCompleteTask: (taskKey) => dispatch({ type: 'complete_task', taskKey }),
            onAssignOwner: (taskKey, ownerLabel) => dispatch({ type: 'assign_owner', taskKey, ownerLabel }),
            onAddHuddleItem: (visitKey) => dispatch({ type: 'add_huddle_item', visitKey }),
            onAddHandoffItem: (visitKey) => dispatch({ type: 'add_handoff_item', visitKey })
          })
        : null
    ),
    React.createElement(ReadinessBreakdown, { score: view.selectedScore }),
    React.createElement(HuddleAndHandoffPanel, { view })
  );
}

function ReadinessDistribution({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-readiness-distribution', 'aria-label': 'Readiness distribution' },
    view.readinessDistribution.map((item) =>
      React.createElement(
        'article',
        { key: item.color },
        React.createElement(ReadinessBadge, { color: item.color, label: `${item.color} readiness` }),
        React.createElement('strong', null, `${item.count}`)
      )
    )
  );
}

function DayBeforeScrubBoard({ view, dispatch }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'section',
      { className: 'aura-scrub-board', 'aria-label': 'Day-before scrub board grouped by readiness' },
      ['green', 'yellow', 'red', 'black'].map((color) =>
        React.createElement(
          'section',
          { className: `aura-scrub-column aura-readiness-border-${color}`, key: color },
          React.createElement('h2', null, color === 'green' ? 'Green: ready' : color === 'yellow' ? 'Yellow: rooming-completable' : color === 'red' ? 'Red: needs pre-visit action' : 'Black: hard stop / decision needed'),
          view.allVisits
            .filter((visit) => view.scoreByVisit.get(visit.visitKey)?.color === color)
            .map((visit) =>
              React.createElement(
                'article',
                { className: 'aura-scrub-card', key: visit.visitKey },
                React.createElement(
                  'div',
                  { className: 'aura-card-topline' },
                  React.createElement('span', null, `${visit.timeLabel} / ${visit.durationLabel}`),
                  React.createElement(ReadinessBadge, { color, label: view.scoreByVisit.get(visit.visitKey)?.label })
                ),
                React.createElement('h3', null, visit.patientDisplayName),
                React.createElement('p', null, `${visit.visitType} / ${visit.npLabel} / ${visit.maLabel}`),
                React.createElement(
                  'dl',
                  { className: 'aura-visit-status-list' },
                  React.createElement('div', null, React.createElement('dt', null, 'Payer'), React.createElement('dd', null, visit.payerAuthStatus)),
                  React.createElement('div', null, React.createElement('dt', null, 'Forms/HRA'), React.createElement('dd', null, visit.formsStatus)),
                  React.createElement('div', null, React.createElement('dt', null, 'Records'), React.createElement('dd', null, visit.recordsStatus)),
                  React.createElement('div', null, React.createElement('dt', null, 'Meds'), React.createElement('dd', null, visit.medicationStatus)),
                  React.createElement('div', null, React.createElement('dt', null, 'Quality'), React.createElement('dd', null, visit.qualityStatus)),
                  React.createElement('div', null, React.createElement('dt', null, 'Care mgmt'), React.createElement('dd', null, visit.careManagementStatus)),
                  React.createElement('div', null, React.createElement('dt', null, 'Infection'), React.createElement('dd', null, visit.infectionStatus))
                ),
                React.createElement(
                  'div',
                  { className: 'aura-inline-actions' },
                  React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'select_visit', visitKey: visit.visitKey }) }, 'Open task drawer'),
                  React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_huddle_item', visitKey: visit.visitKey }) }, 'Add to huddle'),
                  React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'flag_np_decision_needed', visitKey: visit.visitKey }) }, 'Flag NP decision needed'),
                  React.createElement(
                    'select',
                    {
                      'aria-label': `Move ${visit.patientDisplayName} readiness state`,
                      value: color,
                      onChange: (event) => dispatch({ type: 'move_readiness', visitKey: visit.visitKey, color: event.target.value })
                    },
                    ['green', 'yellow', 'red', 'black'].map((option) => React.createElement('option', { key: option, value: option }, option))
                  )
                )
              )
            )
        )
      )
    ),
    React.createElement(ActionLog, { actionLog: view.actionLog })
  );
}

function HuddleBoard({ view, state, dispatch }) {
  const complexVisits = view.allVisits.filter((visit) => visit.visitType.includes('TCM') || visit.visitType.includes('Urgent') || visit.supervisionLabel.includes('chart review'));
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'section',
      { className: 'aura-command-summary', 'aria-label': 'Morning huddle summary' },
      React.createElement(MetricCard, { label: 'Complex visits', value: `${complexVisits.length}`, detail: 'TCM, same-day, supervised review, or blocker-heavy visits', tone: 'red' }),
      React.createElement(MetricCard, { label: 'TCM visits', value: `${view.allVisits.filter((visit) => visit.visitType.includes('TCM')).length}`, detail: 'Transition context prepared as labels only', tone: 'yellow' }),
      React.createElement(MetricCard, { label: 'AWVs', value: `${view.allVisits.filter((visit) => visit.visitType.includes('AWV')).length}`, detail: 'AWV readiness and vaccine context', tone: 'green' }),
      React.createElement(MetricCard, { label: 'Telehealth', value: `${view.allVisits.filter((visit) => visit.visitType.includes('Telehealth')).length}`, detail: 'Digital readiness context only' }),
      React.createElement(MetricCard, { label: 'Urgent/same-day', value: `${view.allVisits.filter((visit) => visit.visitType.includes('Urgent')).length}`, detail: 'Same-day plan required', tone: 'red' }),
      React.createElement(MetricCard, { label: 'Supervised review', value: '3', detail: 'Collaborating physician chart-review status where applicable', tone: 'yellow' })
    ),
    React.createElement(
      'section',
      { className: 'aura-huddle-layout' },
      React.createElement(
        'section',
        { className: 'aura-huddle-list', 'aria-label': 'Exception-only huddle list' },
        view.huddleItems.map((item) =>
          React.createElement(HuddleIssueCard, {
            key: item.huddleKey,
            item,
            visit: view.allVisits.find((visit) => visit.visitKey === item.visitKey),
            planLabel: state.huddlePlans[item.huddleKey],
            onDiscuss: () => dispatch({ type: 'mark_huddle_discussed', huddleKey: item.huddleKey }),
            onPlan: (planLabel) => dispatch({ type: 'set_same_day_plan', huddleKey: item.huddleKey, planLabel }),
            onAddToHandoff: () => dispatch({ type: 'add_handoff_item', visitKey: item.visitKey })
          })
        )
      ),
      React.createElement(
        'aside',
        { className: 'aura-side-rail', 'aria-label': 'Same-day plan and bottleneck forecast' },
        React.createElement('h2', null, 'Same-day plan'),
        React.createElement('p', null, 'MA owners resolve red/yellow items before rooming; black-stop items stay human-review-required. No workflow routing is executed.'),
        React.createElement('h2', null, 'Bottleneck forecast'),
        React.createElement('p', null, `${view.warningCount} warnings and ${view.hardStopCount} hard-stop labels need huddle attention before first NP session.`),
        React.createElement('h2', null, 'Supervised NP review'),
        React.createElement('p', null, 'Three supervised NP pods show collaborating physician chart-review status as display-only context.')
      )
    )
  );
}

function ReadinessLockConsole({ view, state, dispatch }) {
  const blockerVisits = view.allVisits.filter((visit) => ['red', 'black'].includes(view.scoreByVisit.get(visit.visitKey)?.color));
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'section',
      { className: 'aura-lock-status-panel', 'aria-label': 'Readiness lock status' },
      React.createElement(
        'div',
        null,
        React.createElement('p', { className: 'aura-product-eyebrow' }, 'Readiness lock state'),
        React.createElement('h2', null, state.readinessLockStatus.replaceAll('_', ' ')),
        React.createElement('p', null, 'Final lock remains human-reviewed. Synthetic recalculation updates only local display state.')
      ),
      React.createElement(
        'div',
        { className: 'aura-inline-actions' },
        React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'run_recalculation' }) }, 'Run synthetic recalculation'),
        React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'lock_readiness' }) }, 'Lock synthetic readiness'),
        React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'request_override' }) }, 'Request synthetic override')
      ),
      React.createElement('span', { className: 'aura-action-log-item' }, `Recalculation runs: ${state.recalculationRunCount}`),
      React.createElement('span', { className: 'aura-action-log-item' }, state.overrideRequested ? 'Override requested locally' : 'No override requested')
    ),
    React.createElement(PatientCardGrid, { view, dispatch }),
    React.createElement(ReadinessDistribution, { view }),
    React.createElement(ReadinessBreakdown, { score: view.selectedScore }),
    React.createElement(
      'section',
      { className: 'aura-lock-grid', 'aria-label': 'Hard stops and soft warnings' },
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Hard stop / soft warning list'),
        blockerVisits.map((visit) =>
          React.createElement(
            'div',
            { className: 'aura-mini-row', key: visit.visitKey },
            React.createElement('strong', null, visit.patientDisplayName),
            React.createElement('span', null, `${view.scoreByVisit.get(visit.visitKey)?.label} / ${visit.revenueRisk} / ${visit.infectionStatus}`)
          )
        )
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Override request panel'),
        React.createElement('p', null, state.overrideReason || 'No synthetic override reason entered.'),
        React.createElement(
          'div',
          { className: 'aura-inline-actions' },
          ['human review required', 'payer readiness unresolved', 'records source not ready'].map((reasonLabel) =>
            React.createElement('button', { type: 'button', key: reasonLabel, onClick: () => dispatch({ type: 'set_override_reason', reasonLabel }) }, reasonLabel)
          )
        )
      )
    )
  );
}

function NpHandoffBuilder({ view, state, dispatch }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'section',
      { className: 'aura-command-layout' },
      React.createElement(PatientCardGrid, { view, dispatch }),
      React.createElement(
        'aside',
        { className: 'aura-side-rail', 'aria-label': 'NP handoff source and verification status' },
        React.createElement('h2', null, 'Source/evidence status'),
        React.createElement('p', null, `${view.selectedVisit.recordsStatus} / ${view.selectedVisit.formsStatus}`),
        React.createElement('h2', null, 'Verification status'),
        React.createElement('p', null, `${state.verifiedHandoffSections.length} handoff sections staff-verified locally.`),
        React.createElement('h2', null, 'Supervision/chart-review status'),
        React.createElement('p', null, view.selectedVisit.supervisionLabel)
      )
    ),
    React.createElement(HandoffPreview, {
      visit: view.selectedVisit,
      handoffs: view.selectedHandoffs,
      verifiedKeys: state.verifiedHandoffSections,
      compact: state.compactHandoffPreview,
      onVerify: (handoffKey) => dispatch({ type: 'mark_handoff_verified', handoffKey }),
      onFlagDecision: (visitKey) => dispatch({ type: 'flag_np_decision_needed', visitKey }),
      onToggleCompact: () => dispatch({ type: 'toggle_compact_handoff' })
    }),
    React.createElement(
      'section',
      { className: 'aura-prep-grid', 'aria-label': 'NP handoff context sections' },
      [
        ['Patient context', view.selectedVisit.patientDisplayName],
        ['Visit purpose', view.selectedVisit.visitType],
        ['Patient agenda', view.selectedVisit.formsStatus],
        ['Safety flags', view.selectedVisit.infectionStatus],
        ['Revenue caveats', view.selectedVisit.payerAuthStatus],
        ['Recent records/utilization', view.selectedVisit.recordsStatus],
        ['Meds/allergies', view.selectedVisit.medicationStatus],
        ['Quality gaps', view.selectedVisit.qualityStatus],
        ['Care-management opportunities', view.selectedVisit.careManagementStatus],
        ['Staff-completed tasks', `${view.selectedTasks.filter((task) => task.completed).length} complete locally`],
        ['NP decisions needed', view.selectedHandoffs.some((handoff) => handoff.sectionLabel.includes('NP')) ? 'Yes, review labels only' : 'No new local flag'],
        ['Source/evidence status', 'Developer drawer contains source references']
      ].map(([label, value]) =>
        React.createElement(
          'article',
          { key: label },
          React.createElement('span', null, label),
          React.createElement('strong', null, value)
        )
      )
    )
  );
}

function ScreenBody({ shell, view, state, dispatch }) {
  if (shell.screenId === 'M07-S02') return React.createElement(DayBeforeScrubBoard, { view, state, dispatch });
  if (shell.screenId === 'M07-S03') return React.createElement(HuddleBoard, { view, state, dispatch });
  if (shell.screenId === 'M07-S04') return React.createElement(ReadinessLockConsole, { view, state, dispatch });
  if (shell.screenId === 'M07-S05') return React.createElement(NpHandoffBuilder, { view, state, dispatch });
  return React.createElement(CommandCenterScreen, { view, state, dispatch });
}

export function M07PreVisitProductModuleClient({ shell }) {
  const { state, view, dispatch } = useSyntheticPreVisitStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M07-S01'];
  const trace = React.createElement(DevTraceDrawer, {
    moduleId: shell.moduleId,
    screenId: shell.screenId,
    route: shell.route,
    sourceArtifacts: [
      'docs/roadmap/AURA_CLINICOS_MASTER_BUILD_PLAN.md',
      'docs/roadmap/CURRENT_ACTIVE_BUILD.md',
      'docs/roadmap/BUILD_QUEUE.md',
      'docs/roadmap/REVIEW_GATE.md',
      'docs/decisions/2026-05-18-product-ui-synthetic-runtime-mode.md',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M07'
    ],
    testRefs: ['apps/web/src/product-ui/m07-product-module-smoke.mjs', 'apps/web/src/product-ui/m07-s01-product-ui-foundation-smoke.mjs'],
    disabledRuntimeFlags
  });

  return React.createElement(
    AuraProductShell,
    {
      title: copy.title,
      subtitle: copy.subtitle,
      contextItems: [view.referenceClinic.siteLabel, view.referenceClinic.sessionLabel, view.referenceClinic.schedulePattern, view.referenceClinic.payerEmphasis],
      trace
    },
    React.createElement(
      'section',
      {
        className: 'aura-command-center aura-m07-product-module',
        'data-m07-product-module-ui': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-product-depth-level': 'synthetic_full_module',
        'data-m07-s01-product-ui': String(shell.screenId === 'M07-S01'),
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-api-calls': String(syntheticPreVisitRuntimeSafety.callsApi),
        'data-event-emission': String(syntheticPreVisitRuntimeSafety.emitsEvents),
        'data-database-access': String(syntheticPreVisitRuntimeSafety.performsDatabaseAccess),
        'data-writeback': String(syntheticPreVisitRuntimeSafety.performsWriteback),
        'data-ai-execution': String(syntheticPreVisitRuntimeSafety.performsAiExecution)
      },
      React.createElement(ScreenBody, { shell, view, state, dispatch }),
      React.createElement(DevRuntimeBridgePanel, { bridge: view.devRuntimeBridge }),
      React.createElement(RuntimeBoundaryFooter)
    )
  );
}

export function M07PreVisitCommandCenterProductClient({ shell }) {
  return React.createElement(M07PreVisitProductModuleClient, { shell });
}
