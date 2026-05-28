'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { getM12SyntheticAuthScreen, m12SyntheticAuthScenario } from '../src/m12-synthetic-auth-slice.mjs';
import { syntheticAuthRuntimeSafety, useSyntheticAuthStore } from '../src/state/useSyntheticAuthStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M12-S01': {
    title: 'Payer Rules Library',
    subtitle: 'Review synthetic payer-rule source packets and route impacts without evaluating rules, calling payers, or publishing policy.'
  },
  'M12-S02': {
    title: 'Authorization Workbench',
    subtitle: 'Prepare authorization packet readiness labels as local review context only. No authorization is submitted or ingested.'
  },
  'M12-S03': {
    title: 'Referral Tracker',
    subtitle: 'Track referral readiness labels, owners, and due windows without referral routing, payer calls, or writeback.'
  },
  'M12-S04': {
    title: 'Medical Necessity Checker',
    subtitle: 'Show evidence-readiness and human-review boundaries without determining medical necessity or finalizing clinical or billing action.'
  },
  'M12-S05': {
    title: 'Denial-Prevention Queue',
    subtitle: 'Surface synthetic preventable-risk watch items without denial decisioning, claim behavior, appeals, payer calls, or care denial.'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'payer calls=false',
  'payer-rule evaluation=false',
  'authorization submission=false',
  'payer decision ingestion=false',
  'referral routing=false',
  'medical necessity checking=false',
  'medical necessity determination=false',
  'denial rule update=false',
  'denial decisioning=false',
  'claim submission=false',
  'care denial=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M12 Auth product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Auth filters and local controls' },
    React.createElement(
      'label',
      null,
      'Auth lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All auth lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest auth risk' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close auth drawer' : 'Open auth drawer')
  );
}

function AuthCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.authKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`),
      React.createElement(ReadinessBadge, { color: tone, label: readinessLabel(row.effectiveReadinessLabel) })
    ),
    React.createElement('h2', null, row.visitLabel),
    React.createElement('p', null, `${row.visitTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, row.effectiveOwnerLabel),
      React.createElement(StatusChip, null, row.npOwnerLabel),
      React.createElement(StatusChip, null, row.auditRef)
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Rules'), React.createElement('dd', null, row.ruleStatusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Auth'), React.createElement('dd', null, row.authorizationStatusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Referral'), React.createElement('dd', null, row.referralStatusLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Necessity'), React.createElement('dd', null, row.medicalNecessityLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Prevention'), React.createElement('dd', null, row.denialPreventionLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function AuthGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Auth readiness cards' },
    view.rows.map((row) =>
      React.createElement(AuthCard, {
        key: row.authKey,
        row,
        selected: row.authKey === view.selectedRow.authKey,
        onSelect: (authKey) => dispatch({ type: 'select_auth_item', authKey })
      })
    )
  );
}

function AuthDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm12-auth-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Auth readiness detail'),
    React.createElement('h2', { id: 'm12-auth-drawer-heading' }, view.selectedRow.visitLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveAuthScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Auth evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', authKey: item.authKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-inline-actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', authKey: view.selectedRow.authKey, ownerLabel: 'Auth Review Lead' }) }, 'Assign Auth Review Lead locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_auth_lane', authKey: view.selectedRow.authKey, laneLabel: 'auth_review' }) }, 'Move to auth review locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_auth_note', authKey: view.selectedRow.authKey, label: 'Local authorization review note' }) }, 'Add authorization note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_referral_note', authKey: view.selectedRow.authKey, label: 'Local referral review note' }) }, 'Add referral note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_denial_watch_note', authKey: view.selectedRow.authKey, label: 'Local denial-prevention watch note' }) }, 'Add prevention note')
    )
  );
}

function DistributionPanel({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-readiness-distribution', 'aria-label': 'Auth readiness distribution' },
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

function RulesPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm12-rules-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Payer rule packets staged for staff review only'),
    React.createElement('h2', { id: 'm12-rules-title' }, 'Synthetic payer rules library'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      view.laneDistribution.map((lane) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: lane.laneLabel },
          React.createElement('span', null, 'Auth lane'),
          React.createElement('strong', null, lane.laneLabel),
          React.createElement('em', null, `${lane.count} synthetic visits`),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', authKey: view.selectedRow.authKey, sectionKey: lane.laneLabel }) }, 'Mark lane reviewed locally')
        )
      )
    )
  );
}

function AuthorizationPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm12-authorization-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Authorization readiness without submission'),
    React.createElement('h2', { id: 'm12-authorization-title' }, 'Synthetic authorization workbench'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      ['authorizationStatusLabel', 'ruleStatusLabel', 'evidenceLabel', 'crossModuleLabel'].map((field) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: field },
          React.createElement('h3', null, field),
          React.createElement('p', null, view.selectedRow[field]),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', authKey: view.selectedRow.authKey, sectionKey: field }) }, 'Review locally')
        )
      )
    )
  );
}

function ReferralPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm12-referral-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Referral readiness context without routing'),
    React.createElement('h2', { id: 'm12-referral-title' }, 'Synthetic referral tracker'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      [view.selectedRow.referralStatusLabel, 'front-desk dependency label', 'owner and due-window label', 'referral routing disabled'].map((label) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: label },
          React.createElement('span', null, 'Referral context'),
          React.createElement('strong', null, label),
          React.createElement('em', null, 'metadata only')
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_referral_note', authKey: view.selectedRow.authKey, label: 'Local referral watch note' }) }, 'Add referral note locally')
  );
}

function NecessityPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm12-necessity-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Medical-necessity human-review boundary'),
    React.createElement('h2', { id: 'm12-necessity-title' }, 'Synthetic medical necessity checker'),
    React.createElement(
      'ol',
      { className: 'workflow-compact-stepper', 'aria-label': 'Medical-necessity review boundary steps' },
      ['Evidence readiness label only', 'Medical necessity determination disabled', 'NP decision-needed label', 'Clinical and billing finalization disabled'].map((step) =>
        React.createElement(
          'li',
          { className: 'workflow-compact-phase', key: step },
          React.createElement('span', null, 'Review'),
          React.createElement('strong', null, step),
          React.createElement('em', null, view.selectedRow.visitLabel)
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_necessity_note', authKey: view.selectedRow.authKey, label: 'Local medical-necessity boundary note' }) }, 'Add boundary note locally')
  );
}

function DenialPreventionPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-huddle-list', 'aria-label': 'Synthetic denial-prevention watchlist' },
    [view.selectedRow.denialPreventionLabel, 'denial action disabled', 'appeal and claim behavior disabled', 'no denial-of-care boundary'].map((label, index) =>
      React.createElement(
        'article',
        { className: 'aura-huddle-issue-card', key: label },
        React.createElement(
          'div',
          { className: 'aura-card-topline' },
          React.createElement('span', null, `Prevention item ${index + 1}`),
          React.createElement(StatusChip, { tone: 'yellow' }, 'human review required')
        ),
        React.createElement('h2', null, label),
        React.createElement('p', null, `${view.selectedRow.visitLabel} / ${view.selectedRow.effectiveOwnerLabel}`),
        React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_denial_watch_note', authKey: view.selectedRow.authKey, label: 'Local denial-prevention watch note' }) }, 'Add local watch note')
      )
    )
  );
}

function ScreenSpecificWorkbench({ shell, view, dispatch }) {
  if (shell.screenId === 'M12-S02') return React.createElement(AuthorizationPanel, { view, dispatch });
  if (shell.screenId === 'M12-S03') return React.createElement(ReferralPanel, { view, dispatch });
  if (shell.screenId === 'M12-S04') return React.createElement(NecessityPanel, { view, dispatch });
  if (shell.screenId === 'M12-S05') return React.createElement(DenialPreventionPanel, { view, dispatch });
  return React.createElement(RulesPanel, { view, dispatch });
}

function StateCoveragePanel() {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm12-state-coverage-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'PHI-safe state coverage'),
    React.createElement('h2', { id: 'm12-state-coverage-title' }, 'Auth state coverage'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      m12SyntheticAuthScenario.statePack.map((state) =>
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
    { className: 'previsit-panel', 'aria-label': 'Source-specified M12 Auth detail' },
    React.createElement('p', { className: 'shell-trace' }, 'static source detail preserved in developer controls'),
    React.createElement('p', { className: 'visually-hidden' }, 'safetyBoundary: API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / payer calls=false / authorization submission=false / referral routing=false / medical necessity determination=false / denial decisioning=false / claim submission=false / care denial=false / writeback=false / product behavior=false / auth.required.detected / medicalnecessity.risk.flagged'),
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

function DisabledActionRail() {
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': 'Disabled Auth actions' },
    React.createElement('h2', null, 'Disabled Auth actions'),
    m12SyntheticAuthScenario.disabledActionLabels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

export function M12AuthProductClient({ runtimeRoutes, shell }) {
  const screen = getM12SyntheticAuthScreen(shell.screenId);
  const screenPanel = m12SyntheticAuthScenario.screenPanels[shell.screenId];
  const copy = screenCopy[shell.screenId] ?? { title: shell.screenName, subtitle: 'Synthetic Auth product surface.' };
  const { state, view, dispatch } = useSyntheticAuthStore();

  return React.createElement(
    'div',
    {
      className: 'aura-product-module-page m12-auth-product-page',
      'data-module-id': shell.moduleId,
      'data-screen-id': shell.screenId,
      'data-route': shell.route,
      'data-m12-product-ui-finalized': 'true',
      'data-static-shell-primary': 'false',
      'data-product-behavior-implemented': 'false',
      'data-m12-auth-scenario-id': m12SyntheticAuthScenario.scenarioId,
      'data-synthetic-auth-safety': JSON.stringify(syntheticAuthRuntimeSafety)
    },
    React.createElement(
      AuraProductShell,
      {
        eyebrow: 'AURA Auth',
        title: copy.title,
        subtitle: copy.subtitle,
        contextItems: [
          m12SyntheticAuthScenario.siteLabel,
          'Tomorrow authorization readiness',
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
            sourceArtifacts: m12SyntheticAuthScenario.sourceArtifacts,
            testRefs: shell.sourceTrace.testRefs,
            disabledRuntimeFlags,
            buildPhase: 'Phase 2 Product UI Recovery / M12 full module review'
          }),
          React.createElement(SourceDetail, { shell })
        )
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('p', { className: 'visually-hidden' }, 'Synthetic review mode'),
      React.createElement('p', { className: 'visually-hidden' }, 'Synthetic Auth readiness board'),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.visitLabel, variant: 'compact' }),
      React.createElement(
        'section',
        { className: 'aura-command-summary', 'aria-label': 'M12 Auth operational summary' },
        React.createElement(MetricCard, { label: 'Synthetic visits', value: `${view.allRows.length}`, detail: 'Auth labels only', tone: 'green' }),
        React.createElement(MetricCard, { label: 'Open auth risk', value: `${view.openAuthRiskCount}`, detail: 'Human review labels', tone: view.openAuthRiskCount > 0 ? 'red' : 'green' }),
        React.createElement(MetricCard, { label: 'Evidence reviewed', value: `${view.reviewedEvidenceCount}`, detail: 'Local demo state only', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'Watch notes', value: `${view.denialWatchNoteCount}`, detail: 'No denial decisioning', tone: 'neutral' })
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(DistributionPanel, { view }),
      React.createElement(AuthGrid, { view, dispatch }),
      React.createElement(
        'section',
        { className: 'previsit-panel', 'aria-labelledby': 'm12-screen-role-title' },
        React.createElement('p', { className: 'aura-product-eyebrow' }, screenPanel?.roleLabel ?? 'source-backed labels only'),
        React.createElement('h2', { id: 'm12-screen-role-title' }, screenPanel?.title ?? screen?.title ?? shell.screenName),
        React.createElement(
          'div',
          { className: 'clinic-day-board-grid' },
          (screenPanel?.rows ?? []).map((row) =>
            React.createElement(
              'article',
              { className: 'clinic-day-board-card', key: row },
              React.createElement('span', null, 'Route-specific Auth content'),
              React.createElement('strong', null, row),
              React.createElement('em', null, 'synthetic label only')
            )
          )
        )
      ),
      React.createElement(ScreenSpecificWorkbench, { shell, view, dispatch }),
      state.drawerOpen ? React.createElement(AuthDrawer, { view, dispatch }) : null,
      React.createElement(StateCoveragePanel),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Synthetic Auth local action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        view.actionLog.map((entry) => React.createElement('p', { key: entry }, entry))
      ),
      React.createElement(DisabledActionRail, null),
      React.createElement('p', { className: 'visually-hidden' }, 'synthetic Auth product surface')
    )
  );
}
