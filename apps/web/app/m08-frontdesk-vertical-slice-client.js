'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { m08SyntheticFrontDeskScenario } from '../src/m08-synthetic-frontdesk-slice.mjs';
import { syntheticFrontDeskRuntimeSafety, useSyntheticFrontDeskStore } from '../src/state/useSyntheticFrontDeskStore.js';

const screenCopy = {
  'M08-S01': {
    title: 'Front Desk Cockpit',
    subtitle: 'Manage arrival readiness, exceptions, identity/consent labels, payer readiness, and respectful front-desk routing before rooming.'
  },
  'M08-S02': {
    title: 'Identity Verification Panel',
    subtitle: 'Review synthetic identity, consent, caregiver, duplicate-risk, and demographic readiness labels without verifying identity.'
  },
  'M08-S03': {
    title: 'Eligibility Exception Drawer',
    subtitle: 'Work eligibility, authorization, estimate, and coverage exception labels without payer calls or financial determinations.'
  },
  'M08-S04': {
    title: 'Financial Script Assistant',
    subtitle: 'Prepare respectful, draft-only patient-facing language and assistance routing without payment or patient messaging.'
  },
  'M08-S05': {
    title: 'Check-In Queue',
    subtitle: 'Watch arrival lanes, timing pressure, rooming readiness, and unresolved front-desk blockers without completing check-in.'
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
  'callsPayerSystems:false',
  'callsIdentitySystems:false',
  'collectsPayment:false',
  'verifiesIdentity:false',
  'capturesConsent:false',
  'completesCheckIn:false',
  'performsAiExecution:false'
];

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'aura-module-route-nav', 'aria-label': 'M08 FrontDesk product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'FrontDesk filters and local controls' },
    React.createElement(
      'label',
      null,
      'Readiness',
      React.createElement(
        'select',
        { value: state.readinessFilter, onChange: (event) => dispatch({ type: 'set_readiness_filter', readinessFilter: event.target.value }) },
        view.readinessOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All readiness states' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'arrival' ? 'Arrival time' : option === 'risk' ? 'Highest risk' : 'Exceptions first'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close readiness drawer' : 'Open readiness drawer')
  );
}

function ArrivalCard({ visit, selected, color, onSelect }) {
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${color}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(visit.visitKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, visit.arrivalWindowLabel),
      React.createElement(ReadinessBadge, { color, label: `${color} readiness` })
    ),
    React.createElement('h2', null, visit.visitLabel),
    React.createElement('p', null, visit.visitTypeLabel),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, visit.ownerLabel),
      React.createElement(StatusChip, null, visit.timingPressureLabel),
      React.createElement(StatusChip, null, visit.auditRef)
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Identity'), React.createElement('dd', null, visit.identityStatusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Consent'), React.createElement('dd', null, visit.consentStatusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Eligibility'), React.createElement('dd', null, visit.eligibilityStatusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Estimate'), React.createElement('dd', null, visit.estimateStatusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Forms'), React.createElement('dd', null, visit.formsStatusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Infection'), React.createElement('dd', null, visit.infectionScreenLabel))
    )
  );
}

function ArrivalGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic FrontDesk patient arrival cards' },
    view.visits.map((visit) =>
      React.createElement(ArrivalCard, {
        key: visit.visitKey,
        visit,
        selected: visit.visitKey === view.selectedVisit.visitKey,
        color: view.scenario.visitRows.includes(visit) ? view.readinessDistribution.find((item) => item.color === 'green') && (visit.readinessLabel.includes('green') ? 'green' : visit.readinessLabel.includes('yellow') ? 'yellow' : visit.readinessLabel.includes('black') ? 'black' : 'red') : 'yellow',
        onSelect: (visitKey) => dispatch({ type: 'select_visit', visitKey })
      })
    )
  );
}

function ReadinessDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'frontdesk-readiness-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected arrival readiness'),
    React.createElement('h2', { id: 'frontdesk-readiness-drawer-heading' }, view.selectedVisit.visitLabel),
    React.createElement('p', null, `${view.selectedVisit.visitTypeLabel} / ${view.selectedVisit.arrivalWindowLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic front-desk readiness items' },
      view.selectedReadinessRows.map((item) =>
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
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_exception', visitKey: view.selectedVisit.visitKey }) }, 'Add synthetic exception'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_script_note', visitKey: view.selectedVisit.visitKey, label: 'Local respectful script note' }) }, 'Add synthetic script note')
    )
  );
}

function ReadinessDistribution({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-readiness-distribution', 'aria-label': 'FrontDesk readiness distribution' },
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

function ExceptionPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-huddle-list', 'aria-label': 'front-desk exception handling' },
    view.exceptions.map((item) => {
      const visit = view.allVisits.find((candidate) => candidate.visitKey === item.visitKey) ?? view.selectedVisit;
      return React.createElement(
        'article',
        { className: item.discussed ? 'aura-huddle-issue-card is-discussed' : 'aura-huddle-issue-card', key: item.exceptionKey },
        React.createElement(
          'div',
          { className: 'aura-card-topline' },
          React.createElement('span', null, visit.arrivalWindowLabel),
          React.createElement(StatusChip, { tone: item.discussed ? 'green' : 'yellow' }, item.discussed ? 'Discussed' : 'Needs review')
        ),
        React.createElement('h2', null, item.label.replaceAll('_', ' ')),
        React.createElement('p', null, `${visit.visitLabel} / ${visit.visitTypeLabel}`),
        React.createElement(
          'div',
          { className: 'aura-inline-actions' },
          React.createElement(
            'select',
            { value: item.ownerLabel, onChange: (event) => dispatch({ type: 'assign_owner', exceptionKey: item.exceptionKey, ownerLabel: event.target.value }), 'aria-label': `Assign owner for ${item.label}` },
            view.ownerOptions.filter((option) => option !== 'all').map((owner) => React.createElement('option', { key: owner, value: owner }, owner))
          ),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_exception_discussed', exceptionKey: item.exceptionKey }), disabled: item.discussed }, item.discussed ? 'Discussed locally' : 'Mark discussed'),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_exception_plan', exceptionKey: item.exceptionKey, planLabel: 'flow captain review before rooming' }) }, 'Set safe plan')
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
      { className: 'aura-command-summary', 'aria-label': 'FrontDesk operational summary' },
      React.createElement(MetricCard, { label: 'Arrivals', value: `${view.allVisits.length}`, detail: 'Synthetic check-in queue' }),
      React.createElement(MetricCard, { label: 'Open exceptions', value: `${view.openExceptionCount}`, detail: 'Human review labels only', tone: 'red' }),
      React.createElement(MetricCard, { label: 'Reviewed items', value: `${view.reviewedItemCount}`, detail: 'Local in-memory state only', tone: 'green' }),
      React.createElement(MetricCard, { label: 'Verified sections', value: `${view.verifiedSectionCount}`, detail: 'Staff-verification labels only', tone: 'yellow' }),
      React.createElement(MetricCard, { label: 'Payer/estimate prep', value: '4', detail: 'No payer calls' }),
      React.createElement(MetricCard, { label: 'Messages', value: '0', detail: 'Patient messaging disabled' })
    ),
    React.createElement(ReadinessDistribution, { view }),
    React.createElement(FilterBar, { state, view, dispatch }),
    React.createElement(
      'section',
      { className: 'aura-command-layout' },
      React.createElement(ArrivalGrid, { view, dispatch }),
      state.drawerOpen ? React.createElement(ReadinessDrawer, { view, dispatch }) : null
    ),
    React.createElement(ExceptionPanel, { view, dispatch })
  );
}

function IdentityScreen({ view, state, dispatch }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(FilterBar, { state, view, dispatch }),
    React.createElement(ArrivalGrid, { view, dispatch }),
    React.createElement(
      'section',
      { className: 'aura-prep-grid', 'aria-label': 'Identity and consent readiness' },
      [
        ['Identity evidence', view.selectedVisit.identityStatusLabel],
        ['Consent source', view.selectedVisit.consentStatusLabel],
        ['Caregiver and ROI review', 'caregiver_permission_review_label'],
        ['Duplicate chart watch', view.selectedVisit.exceptionLabel],
        ['Demographic readiness', view.selectedVisit.sourceStatusLabel],
        ['Verification action', 'disabled_identity_system_call']
      ].map(([label, value]) =>
        React.createElement('article', { key: label }, React.createElement('span', null, label), React.createElement('strong', null, value))
      )
    ),
    state.drawerOpen ? React.createElement(ReadinessDrawer, { view, dispatch }) : null
  );
}

function EligibilityScreen({ view, dispatch }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'section',
      { className: 'aura-command-layout' },
      React.createElement(ArrivalGrid, { view, dispatch }),
      React.createElement(
        'aside',
        { className: 'aura-side-rail', 'aria-label': 'Eligibility exception detail' },
        React.createElement('h2', null, 'Eligibility exception drawer'),
        React.createElement('p', null, view.selectedVisit.eligibilityStatusLabel),
        React.createElement('h2', null, 'Estimate dependency'),
        React.createElement('p', null, view.selectedVisit.estimateStatusLabel),
        React.createElement('h2', null, 'Payer boundary'),
        React.createElement('p', null, 'No payer call, adjudication, eligibility transaction, payment, or patient financial decision is executed.')
      )
    ),
    React.createElement(ExceptionPanel, { view, dispatch })
  );
}

function FinancialScriptScreen({ view, state, dispatch }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'section',
      { className: 'aura-command-layout' },
      React.createElement(ArrivalGrid, { view, dispatch }),
      React.createElement(
        'aside',
        { className: 'aura-side-rail', 'aria-label': 'Financial script assistant' },
        React.createElement('h2', null, 'Respectful script boundary'),
        React.createElement('p', null, view.selectedVisit.scriptBoundaryLabel),
        React.createElement('h2', null, 'Assistance routing'),
        React.createElement('p', null, 'Complex balances, disputes, or assistance needs route to a financial counselor label. No payment behavior is enabled.'),
        React.createElement('h2', null, 'Local script notes'),
        view.scriptNotes.map((note) => React.createElement('span', { className: 'aura-action-log-item', key: note.noteKey }, note.label)),
        React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_script_note', visitKey: view.selectedVisit.visitKey, label: 'Local assistance routing note' }) }, 'Add synthetic script note')
      )
    ),
    React.createElement(
      'section',
      { className: 'aura-safety-footer', 'aria-label': 'Financial safety boundary' },
      React.createElement(StatusChip, null, 'No collection pressure'),
      React.createElement(StatusChip, null, 'No payment capture'),
      React.createElement(StatusChip, null, 'No patient message'),
      React.createElement(StatusChip, null, state.verifiedSections.length ? 'Local staff verification present' : 'Draft only')
    )
  );
}

function QueueScreen({ view, state, dispatch }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(FilterBar, { state, view, dispatch }),
    React.createElement(
      'section',
      { className: 'aura-scrub-board', 'aria-label': 'Check-in queue grouped by arrival lane' },
      ['green', 'yellow', 'red', 'black'].map((color) =>
        React.createElement(
          'section',
          { className: `aura-scrub-column aura-readiness-border-${color}`, key: color },
          React.createElement('h2', null, color === 'green' ? 'Ready for rooming' : color === 'yellow' ? 'Needs front-desk review' : color === 'red' ? 'Exception watch' : 'Hard stop / human review'),
          view.allVisits
            .filter((visit) => (visit.readinessLabel.includes(color) || (color === 'red' && visit.readinessLabel.includes('red'))))
            .map((visit) =>
              React.createElement(
                'article',
                { className: 'aura-scrub-card', key: visit.visitKey },
                React.createElement('h3', null, visit.visitLabel),
                React.createElement('p', null, `${visit.arrivalWindowLabel} / ${visit.visitTypeLabel}`),
                React.createElement('p', null, `${visit.ownerLabel} / ${visit.timingPressureLabel}`),
                React.createElement(
                  'div',
                  { className: 'aura-inline-actions' },
                  React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'select_visit', visitKey: visit.visitKey }) }, 'Open readiness drawer'),
                  React.createElement(
                    'select',
                    { defaultValue: color, onChange: (event) => dispatch({ type: 'set_arrival_lane', visitKey: visit.visitKey, lane: event.target.value }), 'aria-label': `Set arrival lane for ${visit.visitLabel}` },
                    ['green', 'yellow', 'red', 'black'].map((lane) => React.createElement('option', { key: lane, value: lane }, lane))
                  )
                )
              )
            )
        )
      )
    ),
    state.drawerOpen ? React.createElement(ReadinessDrawer, { view, dispatch }) : null
  );
}

function ScreenBody({ shell, view, state, dispatch }) {
  if (shell.screenId === 'M08-S02') return React.createElement(IdentityScreen, { view, state, dispatch });
  if (shell.screenId === 'M08-S03') return React.createElement(EligibilityScreen, { view, state, dispatch });
  if (shell.screenId === 'M08-S04') return React.createElement(FinancialScriptScreen, { view, state, dispatch });
  if (shell.screenId === 'M08-S05') return React.createElement(QueueScreen, { view, state, dispatch });
  return React.createElement(CommandScreen, { view, state, dispatch });
}

function BoundaryFooter() {
  return React.createElement(
    'section',
    { className: 'aura-safety-footer', 'aria-label': 'Synthetic FrontDesk runtime boundary' },
    React.createElement(StatusChip, null, 'Synthetic in-memory UI state'),
    React.createElement(StatusChip, null, 'No API calls'),
    React.createElement(StatusChip, null, 'No payer calls'),
    React.createElement(StatusChip, null, 'No identity-system calls'),
    React.createElement(StatusChip, null, 'No patient messages'),
    React.createElement(StatusChip, null, 'No check-in completion'),
    React.createElement(StatusChip, null, 'No writeback'),
    React.createElement(StatusChip, null, 'auditRef:not_persisted')
  );
}

export function M08FrontDeskVerticalSliceClient({ runtimeRoutes, shell }) {
  const { state, view, dispatch } = useSyntheticFrontDeskStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M08-S01'];
  const trace = React.createElement(DevTraceDrawer, {
    moduleId: shell.moduleId,
    screenId: shell.screenId,
    route: shell.route,
    sourceArtifacts: [
      'docs/roadmap/AURA_CLINICOS_MASTER_BUILD_PLAN.md',
      'docs/roadmap/CURRENT_ACTIVE_BUILD.md',
      'docs/roadmap/BUILD_QUEUE.md',
      'docs/decisions/2026-05-18-product-ui-synthetic-runtime-mode.md',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M08',
      'apps/web/src/m08-synthetic-frontdesk-slice.mjs'
    ],
    testRefs: ['apps/web/src/product-ui/m08-product-module-smoke.mjs'],
    disabledRuntimeFlags
  });

  return React.createElement(
    AuraProductShell,
    {
      title: copy.title,
      subtitle: copy.subtitle,
      eyebrow: 'M08 AURA FrontDesk',
      contextItems: [m08SyntheticFrontDeskScenario.siteLabel, 'Arrival readiness', 'Medicare Advantage / value-based primary care', 'Synthetic review mode'],
      trace
    },
    React.createElement(
      'section',
      {
        className: 'aura-command-center aura-m08-product-module',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId,
        'data-route': shell.route,
        'data-m08-product-module-ui': 'true',
        'data-m08-product-ui-finalized': 'true',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-api-calls': String(syntheticFrontDeskRuntimeSafety.callsApi),
        'data-event-emission': String(syntheticFrontDeskRuntimeSafety.emitsEvents),
        'data-database-access': String(syntheticFrontDeskRuntimeSafety.performsDatabaseAccess),
        'data-writeback': String(syntheticFrontDeskRuntimeSafety.performsWriteback),
        'data-patient-messages': String(syntheticFrontDeskRuntimeSafety.sendsPatientMessages),
        'data-payer-calls': String(syntheticFrontDeskRuntimeSafety.callsPayerSystems),
        'data-identity-calls': String(syntheticFrontDeskRuntimeSafety.callsIdentitySystems)
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(ScreenBody, { shell, view, state, dispatch }),
      React.createElement(
        'article',
        { className: 'aura-command-side-panel', 'aria-label': 'Local synthetic action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        view.actionLog.map((item) => React.createElement('span', { className: 'aura-action-log-item', key: item }, item))
      ),
      React.createElement(BoundaryFooter)
    )
  );
}
