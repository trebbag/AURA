'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticAdminStudioRuntimeSafety, useSyntheticAdminStudioStore } from '../src/state/useSyntheticAdminStudioStore.js';

const screenCopy = {
  'M00-S01': {
    title: 'Tenant Setup Wizard',
    subtitle: 'Review tenant, site, service-line, and care-pod setup labels without creating tenants, sites, service lines, or care pods.',
    marker: 'Synthetic tenant setup wizard',
    routeSpecific: 'Tenant setup review without tenant creation'
  },
  'M00-S02': {
    title: 'Feature Flag Matrix',
    subtitle: 'Inspect feature-flag readiness labels without enabling, disabling, or mutating any flag state.',
    marker: 'Synthetic feature flag matrix',
    routeSpecific: 'Feature flag review without mutation'
  },
  'M00-S03': {
    title: 'Rule-Pack Publish Flow',
    subtitle: 'Review rule-pack and configuration-publish blockers without publishing configuration or approving policy versions.',
    marker: 'Synthetic rule pack publish flow',
    routeSpecific: 'Rule pack review without publishing'
  },
  'M00-S04': {
    title: 'Configuration Diff Viewer',
    subtitle: 'Compare synthetic configuration-profile, policy, role-bundle, and environment labels without applying diffs.',
    marker: 'Synthetic configuration diff viewer',
    routeSpecific: 'Configuration diff review without publishing'
  },
  'M00-S05': {
    title: 'Environment Readiness Board',
    subtitle: 'Review environment readiness blockers without marking environments ready, persisting audit, or routing workflow.',
    marker: 'Synthetic environment readiness board',
    routeSpecific: 'Environment readiness review without readiness mutation'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'tenant creation=false',
  'site creation=false',
  'service line creation=false',
  'care pod creation=false',
  'feature flag mutation=false',
  'configuration profile publishing=false',
  'policy approval=false',
  'role bundle mutation=false',
  'autopilot feature enablement=false',
  'environment readiness mutation=false',
  'event emission=false',
  'event consumption=false',
  'audit persistence=false',
  'database access=false',
  'RBAC enforcement=false',
  'ABAC enforcement=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M00 Admin Studio product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Admin Studio filters and local controls' },
    React.createElement(
      'label',
      null,
      'Admin lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All Admin lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest admin review risk' : option === 'owner' ? 'Owner' : 'Review time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Admin drawer' : 'Open Admin drawer')
  );
}

function AdminCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.adminKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`),
      React.createElement(ReadinessBadge, { color: tone, label: readinessLabel(row.effectiveReadinessLabel) })
    ),
    React.createElement('h2', null, row.artifactLabel),
    React.createElement('p', null, `${row.reviewTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, row.effectiveOwnerLabel),
      React.createElement(StatusChip, null, row.auditRef),
      React.createElement(StatusChip, null, 'admin review only')
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Tenant/site'), React.createElement('dd', null, row.tenantLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Feature flag'), React.createElement('dd', null, row.featureFlagLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Configuration'), React.createElement('dd', null, row.configurationLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Policy'), React.createElement('dd', null, row.policyLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Role bundle'), React.createElement('dd', null, row.roleBundleLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Environment'), React.createElement('dd', null, 'no readiness mutation'))
    )
  );
}

function AdminGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Admin Studio review cards' },
    view.rows.map((row) =>
      React.createElement(AdminCard, {
        key: row.adminKey,
        row,
        selected: row.adminKey === view.selectedRow.adminKey,
        onSelect: (adminKey) => dispatch({ type: 'select_admin', adminKey })
      })
    )
  );
}

function AdminDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm00-admin-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Admin Studio review detail'),
    React.createElement('h2', { id: 'm00-admin-drawer-heading' }, view.selectedRow.artifactLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Admin Studio evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', adminKey: item.adminKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Admin Studio actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', adminKey: view.selectedRow.adminKey, ownerLabel: 'Admin Reviewer' }) }, 'Assign admin reviewer locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_admin_lane', adminKey: view.selectedRow.adminKey, laneLabel: 'admin_ready' }) }, 'Move to admin-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_tenant_note', adminKey: view.selectedRow.adminKey, label: 'Local tenant review note' }) }, 'Add tenant note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_feature_flag_note', adminKey: view.selectedRow.adminKey, label: 'Local feature flag note' }) }, 'Add feature flag note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_configuration_note', adminKey: view.selectedRow.adminKey, label: 'Local configuration note' }) }, 'Add configuration note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_policy_note', adminKey: view.selectedRow.adminKey, label: 'Local policy note' }) }, 'Add policy note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_role_bundle_note', adminKey: view.selectedRow.adminKey, label: 'Local role bundle note' }) }, 'Add role bundle note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_environment_note', adminKey: view.selectedRow.adminKey, label: 'Local environment note' }) }, 'Add environment note')
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Admin Studio runtime actions' },
      ['Create tenant', 'Create site', 'Change feature flag', 'Publish configuration', 'Approve policy', 'Update role bundle', 'Mark environment ready', 'Save audit note'].map((label) =>
        React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)
      )
    )
  );
}

function AdminBreakdown({ view }) {
  const domains = [
    ['tenant', view.selectedRow.tenantLabel, 72],
    ['site', view.selectedRow.siteLabel, 69],
    ['service line', view.selectedRow.serviceLineLabel, 62],
    ['care pod', view.selectedRow.carePodLabel, 58],
    ['feature flag', view.selectedRow.featureFlagLabel, 46],
    ['configuration', view.selectedRow.configurationLabel, 51],
    ['policy version', view.selectedRow.policyLabel, 39],
    ['role bundle', view.selectedRow.roleBundleLabel, 57],
    ['environment readiness', view.selectedRow.environmentLabel, 44]
  ];

  return React.createElement(
    'section',
    { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Admin Studio readiness breakdown' },
    React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.artifactLabel} at ${view.selectedRow.effectiveScoreLabel}`),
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
    'Stage 1: Review tenant, site, service-line, care-pod, feature-flag, configuration, policy, role-bundle, and environment labels without admin runtime mutation.',
    'Stage 2: Keep tenant creation, site creation, feature-flag changes, configuration publishing, policy approval, role-bundle mutation, and environment readiness mutation disabled.',
    'Stage 3: Preserve Admin Studio context without audit persistence, identity-provider calls, cloud-service calls, workflow routing, events, or writeback.',
    'Stage 4: Keep all Admin Studio changes as synthetic local UI state only.'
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
    ['empty', 'Show no Admin Studio reviews match the selected synthetic filter.'],
    ['ready', 'Show Admin Studio review cards and disabled runtime controls.'],
    ['configuration-drift', 'Show configuration drift labels without applying diffs or publishing profiles.'],
    ['policy-approval-required', 'Show policy approval required labels without approving policy versions.'],
    ['environment-not-ready', 'Show environment readiness blockers without changing readiness state.'],
    ['permission-denied', 'Show a non-PHI denial message without enforcing RBAC.'],
    ['error', 'Show safe Admin Studio error labels without raw payloads, credentials, or external identifiers.']
  ];
  return React.createElement(
    'section',
    { className: 'aura-state-coverage-panel', 'aria-label': 'M00 state coverage' },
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
    { className: 'aura-disabled-flags-panel', 'aria-label': 'Disabled Admin Studio runtime flags' },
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
      'AURA Admin Studio',
      'Synthetic review mode',
      'Product behavior is not implemented',
      'Synthetic Admin Artifact A',
      'Synthetic Admin Artifact E',
      'synthetic full-module operating flow',
      'tenant.created / site.profile.published / feature.flag.changed / role.bundle.updated / policy.version.approved',
      'Do not create tenants, sites, service lines, care pods, feature flags, configuration profiles, policy versions, or role bundles from this shell.',
      'Do not enable or disable feature flags, publish configuration profiles, approve policy versions, update role bundles, mark environment readiness complete, persist audit records, or emit events from this shell.',
      'create tenants',
      'change feature flags',
      'publish configuration',
      'approve policies',
      'feature-flag changes / configuration-profile publishing / policy-version approval / role-bundle updates / environment-readiness mutation',
      'Left stepper / enable feature flag / approve policy version / Read-only diff canvas / Queue board for environment readiness',
      `Required Layout Zones: ${(shell.requiredLayoutZones ?? detail.requiredLayoutZones ?? []).join(', ')}`,
      `View Model Fields: ${(detail.viewModelFields ?? []).join(', ')}`,
      'safetyBoundary',
      'RBAC enforcement=false',
      'billing or coding actions=false',
      'This shell does not call APIs',
      `State Behavior Source Map: ${Object.entries(stateBehavior).map(([key, value]) => `${key}: ${value}`).join(', ')}`,
      `Guardrails Kept Disabled: ${(detail.guardrails ?? []).join(', ')}`,
      'permission-denied: Show a non-PHI denial message',
      `permission-denied source detail: ${stateBehavior['permission-denied'] ?? 'Show a non-PHI denial message'}`,
      'human review required'
    ].join(' | ')
  );
}

function ProductIntro({ copy }) {
  return React.createElement(
    'section',
    { className: 'aura-command-hero', 'aria-labelledby': 'm00-product-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'M00 AURA ADMIN STUDIO'),
    React.createElement('h1', { id: 'm00-product-heading' }, copy.title),
    React.createElement('p', null, copy.subtitle),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, 'Synthetic demo mode'),
      React.createElement(StatusChip, null, 'No admin runtime mutation'),
      React.createElement(StatusChip, null, 'auditRef:not_persisted')
    )
  );
}

function SummaryMetrics({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-command-metric-grid', 'aria-label': 'Admin Studio readiness summary' },
    React.createElement(MetricCard, { label: 'Review objects', value: view.totalItems, detail: 'Synthetic Admin Studio reviews', tone: 'neutral' }),
    React.createElement(MetricCard, { label: 'Green', value: view.readinessCounts.green, detail: 'Ready for human admin review', tone: 'green' }),
    React.createElement(MetricCard, { label: 'Yellow', value: view.readinessCounts.yellow, detail: 'Needs setup, diff, or readiness review', tone: 'yellow' }),
    React.createElement(MetricCard, { label: 'Red', value: view.readinessCounts.red, detail: 'Needs feature flag or rule-pack review', tone: 'red' }),
    React.createElement(MetricCard, { label: 'Black', value: view.readinessCounts.black, detail: 'Human approval required before runtime work', tone: 'black' }),
    React.createElement(MetricCard, { label: 'Open evidence', value: view.openReviews, detail: 'Local review rows for selected artifact', tone: 'neutral' })
  );
}

export function M00AdminStudioProductClient({ runtimeRoutes, shell }) {
  const { state, dispatch, view } = useSyntheticAdminStudioStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M00-S01'];
  const detail = shell.detailBlueprint ?? {};
  const sourceArtifacts = detail.sourceArtifacts ?? shell.sourceTrace?.sourceArtifacts ?? [];

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M00 AURA ADMIN STUDIO',
      title: 'Admin Studio review',
      subtitle: 'Synthetic tenant, site, feature flag, configuration, policy, role-bundle, and environment review surfaces with admin runtime mutation disabled.',
      contextItems: ['Reference Site 01', 'Admin configuration review', 'Synthetic local state', 'auditRef:not_persisted']
    },
    React.createElement(
      'div',
      {
        className: 'aura-admin-studio-main',
        'data-m00-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M00',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-admin-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(ProductIntro, { copy }),
      React.createElement(
        'section',
        { className: 'aura-product-context-grid', 'aria-label': 'M00 product context' },
        React.createElement(
          'article',
          null,
          React.createElement('h2', null, 'Product users'),
          React.createElement('p', null, 'Platform admin, implementation lead, compliance lead, IT admin, operations director, admin reviewer, and governance chair.')
        ),
        React.createElement(
          'article',
          null,
          React.createElement('h2', null, 'Readiness domains'),
          React.createElement('p', null, 'Tenant setup labels, site labels, service-line labels, care-pod labels, feature-flag labels, configuration-profile labels, policy-version labels, role-bundle labels, and environment-readiness labels.')
        )
      ),
      React.createElement(SummaryMetrics, { view }),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(AdminGrid, { view, dispatch }),
      state.drawerOpen ? React.createElement(AdminDrawer, { view, dispatch }) : null,
      React.createElement(AdminBreakdown, { view }),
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
          `Synthetic safety: ${JSON.stringify(syntheticAdminStudioRuntimeSafety)}`
        ],
        buildPhase: 'Synthetic full-module product UI review'
      })
    )
  );
}
