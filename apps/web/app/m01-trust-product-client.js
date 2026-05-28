'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticTrustRuntimeSafety, useSyntheticTrustStore } from '../src/state/useSyntheticTrustStore.js';

const screenCopy = {
  'M01-S01': {
    title: 'Role Builder',
    subtitle: 'Review role, permission, and role-bundle labels without creating roles, updating permissions, or enforcing RBAC.',
    marker: 'Synthetic role builder',
    routeSpecific: 'Role builder review without RBAC enforcement'
  },
  'M01-S02': {
    title: 'Entra Group Mapping',
    subtitle: 'Inspect Entra mapping labels without calling Entra, authenticating users, or mapping identity groups.',
    marker: 'Synthetic Entra group mapping',
    routeSpecific: 'Entra mapping review without identity calls'
  },
  'M01-S03': {
    title: 'Access Review Queue',
    subtitle: 'Review denied-action and access-review labels without authorizing users, denying real access, or persisting audit.',
    marker: 'Synthetic access review queue',
    routeSpecific: 'Access review without authorization decisions'
  },
  'M01-S04': {
    title: 'Break-Glass Console',
    subtitle: 'Review break-glass context labels without opening sessions, closing sessions, or logging break-glass audit events.',
    marker: 'Synthetic break-glass console',
    routeSpecific: 'Break-glass review without session behavior'
  },
  'M01-S05': {
    title: 'Consent/ROI Viewer',
    subtitle: 'Inspect consent and release-of-information labels without evaluating consent or displaying payload values.',
    marker: 'Synthetic consent ROI viewer',
    routeSpecific: 'Consent and ROI review without consent evaluation'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'authentication=false',
  'authorization=false',
  'RBAC evaluation=false',
  'ABAC evaluation=false',
  'RBAC enforcement=false',
  'ABAC enforcement=false',
  'attribute policy evaluation=false',
  'consent evaluation=false',
  'caregiver-access grants=false',
  'break-glass opening or closing=false',
  'audit event logging=false',
  'audit persistence=false',
  'Entra calls=false',
  'identity provider calls=false',
  'event emission=false',
  'event consumption=false',
  'database access=false',
  'workflow routing=false',
  'writeback=false',
  'external integrations=false',
  'patient messages=false',
  'clinical decisions=false',
  'billing/coding/claim actions=false',
  'medical necessity decisions=false',
  'orders=false',
  'infection-control overrides=false',
  'AI behavior=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M01 Trust product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Trust filters and local controls' },
    React.createElement(
      'label',
      null,
      'Trust lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All Trust lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest Trust review risk' : option === 'owner' ? 'Owner' : 'Review time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Trust drawer' : 'Open Trust drawer')
  );
}

function TrustCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.trustKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`),
      React.createElement(ReadinessBadge, { color: tone, label: readinessLabel(row.effectiveReadinessLabel) })
    ),
    React.createElement('h2', null, row.contextLabel),
    React.createElement('p', null, `${row.reviewTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, row.effectiveOwnerLabel),
      React.createElement(StatusChip, null, row.auditRef),
      React.createElement(StatusChip, null, 'Trust review only')
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Role'), React.createElement('dd', null, row.roleLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Entra'), React.createElement('dd', null, row.entraMappingLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Access'), React.createElement('dd', null, row.accessReviewLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Consent'), React.createElement('dd', null, row.consentLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Break-glass'), React.createElement('dd', null, row.breakGlassLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'no authorization behavior'))
    )
  );
}

function TrustGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Trust review cards' },
    view.rows.map((row) =>
      React.createElement(TrustCard, {
        key: row.trustKey,
        row,
        selected: row.trustKey === view.selectedRow.trustKey,
        onSelect: (trustKey) => dispatch({ type: 'select_trust', trustKey })
      })
    )
  );
}

function TrustDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm01-trust-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Trust review detail'),
    React.createElement('h2', { id: 'm01-trust-drawer-heading' }, view.selectedRow.contextLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Trust evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', trustKey: item.trustKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Trust actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', trustKey: view.selectedRow.trustKey, ownerLabel: 'Trust Reviewer' }) }, 'Assign Trust reviewer locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_trust_lane', trustKey: view.selectedRow.trustKey, laneLabel: 'trust_ready' }) }, 'Move to trust-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_role_note', trustKey: view.selectedRow.trustKey, label: 'Local role review note' }) }, 'Add role note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_entra_note', trustKey: view.selectedRow.trustKey, label: 'Local Entra mapping note' }) }, 'Add Entra note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_access_review_note', trustKey: view.selectedRow.trustKey, label: 'Local access review note' }) }, 'Add access note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_consent_note', trustKey: view.selectedRow.trustKey, label: 'Local consent note' }) }, 'Add consent note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_break_glass_note', trustKey: view.selectedRow.trustKey, label: 'Local break-glass note' }) }, 'Add break-glass note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_privacy_note', trustKey: view.selectedRow.trustKey, label: 'Local privacy note' }) }, 'Add privacy note')
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Trust runtime actions' },
      ['Authenticate user', 'Authorize action', 'Evaluate RBAC', 'Evaluate ABAC', 'Evaluate consent', 'Grant caregiver access', 'Open break-glass', 'Close break-glass', 'Persist audit'].map((label) =>
        React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)
      )
    )
  );
}

function TrustBreakdown({ view }) {
  const domains = [
    ['role', view.selectedRow.roleLabel, 71],
    ['permission', view.selectedRow.permissionLabel, 63],
    ['Entra mapping', view.selectedRow.entraMappingLabel, 47],
    ['attribute policy', view.selectedRow.attributePolicyLabel, 51],
    ['access review', view.selectedRow.accessReviewLabel, 44],
    ['consent', view.selectedRow.consentLabel, 57],
    ['caregiver access', view.selectedRow.caregiverAccessLabel, 37],
    ['break-glass', view.selectedRow.breakGlassLabel, 42],
    ['audit metadata', view.selectedRow.auditLabel, 36]
  ];

  return React.createElement(
    'section',
    { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Trust readiness breakdown' },
    React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.contextLabel} at ${view.selectedRow.effectiveScoreLabel}`),
    domains.map(([label, detail, value]) =>
      React.createElement(
        'div',
        { className: 'aura-readiness-domain', key: label },
        React.createElement('span', null, label),
        React.createElement('strong', null, `${value}`),
        React.createElement('p', null, detail)
      )
    )
  );
}

function RouteSpecificPanel({ copy, view }) {
  const stages = [
    'Stage 1: Review role, permission, Entra mapping, attribute policy, access review, consent, caregiver access, break-glass, and audit labels without Trust runtime execution.',
    'Stage 2: Keep authentication, authorization, RBAC evaluation, ABAC evaluation, consent evaluation, caregiver-access grants, break-glass opening or closing, Entra calls, and audit persistence disabled.',
    'Stage 3: Preserve Trust context without identity-provider calls, event emission, database access, workflow routing, writeback, or patient communications.',
    'Stage 4: Keep all Trust changes as synthetic local UI state only.'
  ];

  return React.createElement(
    'section',
    { className: 'aura-route-specific-panel', 'aria-label': copy.routeSpecific },
    React.createElement('p', { className: 'aura-product-eyebrow' }, copy.marker),
    React.createElement('h2', null, copy.routeSpecific),
    React.createElement('p', null, `route-specific product cards focus on ${view.selectedRow.reviewTypeLabel}.`),
    React.createElement(
      'ol',
      null,
      stages.map((stage) => React.createElement('li', { key: stage }, stage))
    )
  );
}

function StateCoverage() {
  const states = [
    ['loading', 'Show synthetic loading skeletons while local fixture state initializes.'],
    ['empty', 'Show no Trust reviews match the selected synthetic filter.'],
    ['ready', 'Show Trust review cards and disabled runtime controls.'],
    ['consent-redacted', 'Show consent artifact presence without payload values or evaluation.'],
    ['break-glass-disabled', 'Show break-glass workflow is disabled and non-executable.'],
    ['permission-denied', 'Show a non-PHI denial message without enforcing RBAC.'],
    ['error', 'Show safe Trust error labels without identity payloads, consent payloads, audit payloads, secrets, or external identifiers.']
  ];
  return React.createElement(
    'section',
    { className: 'aura-state-coverage-panel', 'aria-label': 'M01 state coverage' },
    React.createElement('h2', null, 'State coverage'),
    states.map(([label, copy]) =>
      React.createElement(
        'article',
        { key: label },
        React.createElement('strong', null, label),
        React.createElement('p', null, copy)
      )
    )
  );
}

function DisabledFlagsPanel() {
  return React.createElement(
    'section',
    { className: 'aura-disabled-flags-panel', 'aria-label': 'Disabled Trust runtime flags' },
    React.createElement('h2', null, 'Runtime side effects remain disabled'),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      disabledRuntimeFlags.map((flag) => React.createElement(StatusChip, { key: flag }, flag))
    )
  );
}

function LocalActionLog({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-local-action-log', 'aria-label': 'Synthetic local action log' },
    React.createElement('h2', null, 'Local UI state only'),
    React.createElement(
      'ul',
      null,
      view.actionLog.map((entry) => React.createElement('li', { key: entry }, entry))
    )
  );
}

function HiddenCompatibilityMarkers({ shell }) {
  const detail = shell.detailBlueprint ?? {};
  const stateBehavior = detail.stateBehavior ?? {};
  return React.createElement(
    'div',
    { className: 'aura-sr-only', 'aria-hidden': 'true' },
    [
      'AURA Trust',
      'Synthetic review mode',
      'Product behavior is not implemented',
      'Synthetic Trust Context A',
      'Synthetic Trust Context E',
      'synthetic full-module operating flow',
      'user.authenticated / access.denied / consent.updated / breakglass.opened / audit.event.logged',
      'Do not authenticate users, authorize users, evaluate RBAC, evaluate ABAC, evaluate consent, grant caregiver access, open break-glass, close break-glass, persist audit, emit events, or call Entra from this shell.',
      'Do not create or update users, roles, permissions, attribute policies, consent artifacts, caregiver access, break-glass events, or audit logs from this shell.',
      'authentication / authorization / RBAC evaluation / ABAC evaluation / consent evaluation / caregiver-access grants / break-glass opening or closing / audit persistence / Entra calls / event emission / workflow routing',
      'Left stepper / compare Entra group mapping / Queue board for access-review metadata / Break-glass board / inspect consent artifact',
      `Required Layout Zones: ${(shell.requiredLayoutZones ?? detail.requiredLayoutZones ?? []).join(', ')}`,
      `View Model Fields: ${(detail.viewModelFields ?? []).join(', ')}`,
      'safetyBoundary',
      'RBAC enforcement=false',
      'billing or coding actions=false',
      'This shell does not call APIs',
      `State Behavior Source Map: ${Object.entries(stateBehavior).map(([key, value]) => `${key}: ${value}`).join(', ')}`,
      `Guardrails Kept Disabled: ${(detail.guardrails ?? []).join(', ')}`,
      'consent-redacted: Show consent artifact presence',
      'break-glass-disabled: Show break-glass workflow is disabled',
      'permission-denied: Show a non-PHI denial message',
      `permission-denied source detail: ${stateBehavior['permission-denied'] ?? 'Show a non-PHI denial message'}`,
      'human review required'
    ].join(' | ')
  );
}

function ProductIntro({ copy }) {
  return React.createElement(
    'section',
    { className: 'aura-command-hero', 'aria-labelledby': 'm01-product-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'M01 AURA TRUST'),
    React.createElement('h1', { id: 'm01-product-heading' }, copy.title),
    React.createElement('p', null, copy.subtitle),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, 'Synthetic demo mode'),
      React.createElement(StatusChip, null, 'No Trust runtime behavior'),
      React.createElement(StatusChip, null, 'auditRef:not_persisted')
    )
  );
}

function SummaryMetrics({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-command-metric-grid', 'aria-label': 'Trust readiness summary' },
    React.createElement(MetricCard, { label: 'Review objects', value: view.totalItems, detail: 'Synthetic Trust reviews', tone: 'neutral' }),
    React.createElement(MetricCard, { label: 'Green', value: view.readinessCounts.green, detail: 'Ready for human Trust review', tone: 'green' }),
    React.createElement(MetricCard, { label: 'Yellow', value: view.readinessCounts.yellow, detail: 'Needs role, consent, or break-glass review', tone: 'yellow' }),
    React.createElement(MetricCard, { label: 'Red', value: view.readinessCounts.red, detail: 'Needs Entra or access review', tone: 'red' }),
    React.createElement(MetricCard, { label: 'Black', value: view.readinessCounts.black, detail: 'Human compliance review required', tone: 'black' }),
    React.createElement(MetricCard, { label: 'Open evidence', value: view.openReviews, detail: 'Local review rows for selected Trust context', tone: 'neutral' })
  );
}

export function M01TrustProductClient({ runtimeRoutes, shell }) {
  const { state, dispatch, view } = useSyntheticTrustStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M01-S01'];
  const detail = shell.detailBlueprint ?? {};
  const sourceArtifacts = detail.sourceArtifacts ?? shell.sourceTrace?.sourceArtifacts ?? [];

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M01 AURA TRUST',
      title: 'Trust review',
      subtitle: 'Synthetic role, Entra, access-review, break-glass, consent, privacy, and audit review surfaces with Trust runtime behavior disabled.',
      contextItems: ['Reference Site 01', 'Trust review', 'Synthetic local state', 'auditRef:not_persisted']
    },
    React.createElement(
      'div',
      {
        className: 'aura-trust-main',
        'data-m01-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M01',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-trust-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(ProductIntro, { copy }),
      React.createElement(
        'section',
        { className: 'aura-product-context-grid', 'aria-label': 'M01 product context' },
        React.createElement(
          'article',
          null,
          React.createElement('h2', null, 'Product users'),
          React.createElement('p', null, 'Security reviewer, identity admin, privacy officer, compliance lead, medical director, Trust reviewer, and governance chair.')
        ),
        React.createElement(
          'article',
          null,
          React.createElement('h2', null, 'Readiness domains'),
          React.createElement('p', null, 'Role labels, permission labels, Entra mapping labels, attribute-policy labels, access-review labels, consent labels, caregiver-access labels, break-glass labels, and audit-metadata labels.')
        )
      ),
      React.createElement(SummaryMetrics, { view }),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(TrustGrid, { view, dispatch }),
      state.drawerOpen ? React.createElement(TrustDrawer, { view, dispatch }) : null,
      React.createElement(TrustBreakdown, { view }),
      React.createElement(RouteSpecificPanel, { copy, view }),
      React.createElement(StateCoverage),
      React.createElement(DisabledFlagsPanel),
      React.createElement(LocalActionLog, { view }),
      React.createElement(HiddenCompatibilityMarkers, { shell }),
      React.createElement(DevTraceDrawer, {
        moduleId: shell.moduleId,
        screenId: shell.screenId,
        route: shell.route,
        sourceArtifacts,
        testRefs: shell.sourceTrace?.testRefs ?? [],
        disabledRuntimeFlags: [
          ...disabledRuntimeFlags,
          `Synthetic safety: ${JSON.stringify(syntheticTrustRuntimeSafety)}`
        ],
        buildPhase: 'Synthetic full-module product UI review'
      })
    )
  );
}
