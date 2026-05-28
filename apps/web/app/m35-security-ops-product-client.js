'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticSecurityOpsRuntimeSafety, useSyntheticSecurityOpsStore } from '../src/state/useSyntheticSecurityOpsStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M35-S01': {
    title: 'Security Operations Center',
    subtitle: 'Review synthetic system health, incident, vulnerability, backup, restore, secret, and audit-evidence labels without calling security systems or executing response actions.',
    marker: 'Synthetic security operations center',
    routeSpecific: 'Security operations review without incident creation'
  },
  'M35-S02': {
    title: 'Incident Response Console',
    subtitle: 'Surface synthetic incident triage, owner, escalation, and evidence labels without creating incidents, routing response work, or persisting audit records.',
    marker: 'Synthetic incident response console',
    routeSpecific: 'Incident response review without incident execution'
  },
  'M35-S03': {
    title: 'Downtime Command Board',
    subtitle: 'Review downtime playbook and manual-mode readiness labels without activating downtime, sending patient communications, or overriding clinic safety controls.',
    marker: 'Synthetic downtime command board',
    routeSpecific: 'Downtime review without downtime activation'
  },
  'M35-S04': {
    title: 'Business Continuity Runbook Viewer',
    subtitle: 'Inspect synthetic continuity, reconciliation, backup, restore, and runbook labels without mutating policy, opening tickets, or exporting evidence.',
    marker: 'Synthetic business continuity runbook viewer',
    routeSpecific: 'Runbook review without policy mutation'
  },
  'M35-S05': {
    title: 'Recovery Drill Simulator',
    subtitle: 'Preview synthetic recovery drill labels without running backup, restore, failover, regional recovery, simulation, SIEM, or Azure operations.',
    marker: 'Synthetic recovery drill simulator',
    routeSpecific: 'Recovery drill review without execution'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'SIEM calls=false',
  'Azure Monitor calls=false',
  'Key Vault calls=false',
  'identity system calls=false',
  'Entra log reads=false',
  'incident creation=false',
  'incident update=false',
  'downtime activation=false',
  'downtime end=false',
  'backup execution=false',
  'restore execution=false',
  'recovery drill execution=false',
  'vulnerability routing=false',
  'secret rotation=false',
  'audit export=false',
  'support ticket creation=false',
  'security policy mutation=false',
  'infrastructure deployment=false',
  'security events=false',
  'event emission=false',
  'audit persistence=false',
  'database access=false',
  'workflow routing=false',
  'writeback=false',
  'patient messaging=false',
  'payer calls=false',
  'AI execution=false',
  'clinical decisions=false',
  'billing/coding/claim actions=false',
  'downtime safety override=false',
  'product behavior=false'
];

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'aura-module-route-nav', 'aria-label': 'M35 Security Operations product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Security Operations filters and local controls' },
    React.createElement(
      'label',
      null,
      'Resilience lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All Security Operations lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest resilience risk' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close resilience drawer' : 'Open resilience drawer')
  );
}

function SecurityCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.securityItemKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`),
      React.createElement(ReadinessBadge, { color: tone, label: readinessLabel(row.effectiveReadinessLabel) })
    ),
    React.createElement('h2', null, row.patientLabel),
    React.createElement('p', null, `${row.visitTypeLabel} / ${row.effectiveLaneLabel}`),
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
      React.createElement('div', null, React.createElement('dt', null, 'System'), React.createElement('dd', null, row.systemHealthLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Incident'), React.createElement('dd', null, row.incidentLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Downtime'), React.createElement('dd', null, row.downtimeLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Backup'), React.createElement('dd', null, row.backupLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Vulnerability'), React.createElement('dd', null, row.vulnerabilityLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function SecurityGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Security Operations review cards' },
    view.rows.map((row) =>
      React.createElement(SecurityCard, {
        key: row.securityItemKey,
        row,
        selected: row.securityItemKey === view.selectedRow.securityItemKey,
        onSelect: (securityItemKey) => dispatch({ type: 'select_security_item', securityItemKey })
      })
    )
  );
}

function SecurityDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm35-security-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Security Operations detail'),
    React.createElement('h2', { id: 'm35-security-drawer-heading' }, view.selectedRow.patientLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Security Operations evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', securityItemKey: item.securityItemKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Security Operations actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', securityItemKey: view.selectedRow.securityItemKey, ownerLabel: 'Security Lead' }) }, 'Assign security lead locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_security_lane', securityItemKey: view.selectedRow.securityItemKey, laneLabel: 'ready_for_resilience_review' }) }, 'Move to resilience review locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_incident_note', securityItemKey: view.selectedRow.securityItemKey, label: 'Local incident note' }) }, 'Add incident note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_downtime_note', securityItemKey: view.selectedRow.securityItemKey, label: 'Local downtime note' }) }, 'Add downtime note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_recovery_note', securityItemKey: view.selectedRow.securityItemKey, label: 'Local recovery note' }) }, 'Add recovery note')
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Security Operations runtime actions' },
      ['Create incident', 'Activate downtime', 'Run backup', 'Run restore', 'Rotate secret', 'Export audit evidence', 'Open support ticket'].map((label) =>
        React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)
      )
    )
  );
}

function ReadinessDissection({ view }) {
  const domains = [
    ['system health', view.selectedRow.systemHealthLabel, 76],
    ['incident response', view.selectedRow.incidentLabel, 70],
    ['downtime readiness', view.selectedRow.downtimeLabel, 66],
    ['backup readiness', view.selectedRow.backupLabel, 62],
    ['restore evidence', view.selectedRow.restoreLabel, 58],
    ['vulnerability response', view.selectedRow.vulnerabilityLabel, 52]
  ];
  return React.createElement(
    'section',
    { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Security Operations readiness dissection' },
    React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.patientLabel}: ${view.selectedRow.effectiveScoreLabel}`),
    domains.map(([label, detail, value]) =>
      React.createElement(
        'div',
        { className: 'aura-readiness-row', key: label },
        React.createElement('span', null, label),
        React.createElement('progress', { max: '100', value: String(value), 'aria-label': `${label} ${value}` }),
        React.createElement('strong', null, String(value)),
        React.createElement('em', null, detail)
      )
    )
  );
}

function RouteSpecificPanel({ copy, screenId, view, dispatch }) {
  const sectionActions = {
    'M35-S01': ['system', 'audit'],
    'M35-S02': ['incident', 'vulnerability'],
    'M35-S03': ['downtime', 'incident'],
    'M35-S04': ['backup', 'restore'],
    'M35-S05': ['restore', 'vulnerability']
  }[screenId] ?? ['system'];

  return React.createElement(
    'section',
    { className: 'aura-route-specific-panel', 'data-route-specific-product-cards': 'true', 'aria-labelledby': 'm35-route-specific-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'M35 route-specific product flow'),
    React.createElement('h2', { id: 'm35-route-specific-title' }, copy.marker),
    React.createElement('p', null, copy.routeSpecific),
    React.createElement(
      'div',
      { className: 'aura-route-stage-grid' },
      view.stageCards.map((stage) =>
        React.createElement(
          'article',
          { className: 'aura-route-stage-card', key: stage.title },
          React.createElement('span', null, stage.label),
          React.createElement('strong', null, stage.title),
          React.createElement('p', null, stage.detail)
        )
      )
    ),
    React.createElement('p', null, 'Local UI state only; no incident creation, downtime activation, backup, restore, secret rotation, audit export, SIEM call, or security event is executed.'),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail' },
      sectionActions.map((sectionKey) =>
        React.createElement(
          'button',
          { key: sectionKey, type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', securityItemKey: view.selectedRow.securityItemKey, sectionKey }) },
          `Mark ${sectionKey} reviewed locally`
        )
      )
    )
  );
}

function StateCoverage({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-state-coverage', 'aria-label': 'Security Operations UI state coverage' },
    React.createElement('h2', null, 'Security Operations state coverage'),
    React.createElement(
      'div',
      { className: 'aura-state-grid' },
      view.stateCoverage.map((state) =>
        React.createElement(
          'article',
          { key: state.state },
          React.createElement('strong', null, state.state),
          React.createElement('p', null, state.label)
        )
      )
    )
  );
}

function ProductUsers() {
  return React.createElement(
    'section',
    { className: 'aura-context-card-grid', 'aria-label': 'Product users and readiness domains' },
    React.createElement('article', null, React.createElement('h2', null, 'Product users'), React.createElement('p', null, 'Security lead, continuity lead, compliance reviewer, operations commander, medical director, and platform administrator.')),
    React.createElement('article', null, React.createElement('h2', null, 'Readiness domains'), React.createElement('p', null, 'System health, incident response, downtime readiness, backup readiness, restore evidence, vulnerability response, secret hygiene, and audit evidence.')),
    React.createElement('article', null, React.createElement('h2', null, 'synthetic full-module operating flow'), React.createElement('p', null, 'Security Operations protects clinic-day continuity while preserving clinical safety, infection-control safety, and patient communication boundaries.'))
  );
}

function SourceDetail({ shell }) {
  return React.createElement(
    'section',
    { className: 'aura-source-detail-preserved', 'aria-label': 'Preserved source detail' },
    React.createElement('h2', null, 'Required Layout Zones'),
    React.createElement('p', null, 'View Model Fields'),
    React.createElement('p', null, 'State Behavior Source Map'),
    React.createElement('p', null, 'Guardrails Kept Disabled'),
    React.createElement('p', null, 'permission-denied: Show a non-PHI denial message'),
    React.createElement('p', null, 'copilotContext'),
    React.createElement('p', null, 'm35.security_incident.changed / m35.downtime_event.changed / m35.backup_job.changed / m35.restore_test.changed / m35.vulnerability_finding.changed / security.incident.opened / downtime.started / backup.completed / restore.test.completed / secret.rotated / vulnerability.detected / audit.export.created'),
    React.createElement('p', null, 'Do not create incidents, activate downtime, run backups, run restores, route vulnerabilities, rotate secrets, call SIEM integrations, export audit evidence, mutate policy, deploy infrastructure, persist audit records, route workflows, write back, or execute product behavior.'),
    React.createElement('p', null, shell.disabledBehaviorSummary ?? 'Security Operations runtime behavior disabled.')
  );
}

export function M35SecurityOpsProductClient({ runtimeRoutes, shell }) {
  const { state, dispatch, view } = useSyntheticSecurityOpsStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M35-S01'];

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M35 AURA Resilience',
      title: copy.title,
      subtitle: `${copy.subtitle} Synthetic demo mode: no live PHI or runtime side effects.`,
      contextItems: ['Reference Site 01', 'Security review day', 'Synthetic local state', 'auditRef:not_persisted'],
      trace: React.createElement(DevTraceDrawer, {
        moduleId: shell.moduleId,
        screenId: shell.screenId,
        route: shell.route,
        sourceArtifacts: shell.sourceArtifacts,
        testRefs: ['apps/web/src/product-ui/m35-product-module-smoke.mjs'],
        disabledRuntimeFlags,
        buildPhase: 'Phase 3 - Flow, infection, and operations UI'
      })
    },
    React.createElement(
      'div',
      {
        className: 'aura-command-center',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId,
        'data-m35-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M35',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-security-ops-runtime-enabled': 'false'
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.patientLabel, variant: 'compact' }),
      React.createElement(ProductUsers),
      React.createElement(
        'section',
        { className: 'aura-command-metrics', 'aria-label': 'Security Operations synthetic summary' },
        React.createElement(MetricCard, { label: 'Review labels', value: String(view.rows.length), detail: 'Security and continuity labels only', tone: 'neutral' }),
        React.createElement(MetricCard, { label: 'Vulnerability blockers', value: String(view.readinessCounts.red), detail: 'Human review labels', tone: 'red' }),
        React.createElement(MetricCard, { label: 'Runtime security actions', value: '0', detail: 'No incident, downtime, restore, or secret action', tone: 'black' }),
        React.createElement(MetricCard, { label: 'Local notes', value: String(state.actionLog.length), detail: 'In-memory action log', tone: 'yellow' })
      ),
      React.createElement(
        'section',
        { className: 'aura-readiness-strip', 'aria-label': 'Readiness color counts' },
        Object.entries(view.readinessCounts).map(([color, count]) =>
          React.createElement(
            'article',
            { className: `aura-readiness-count aura-readiness-count-${color}`, key: color },
            React.createElement(ReadinessBadge, { color, label: color }),
            React.createElement('strong', null, String(count)),
            React.createElement('span', null, `${color} resilience readiness`)
          )
        )
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(SecurityGrid, { view, dispatch }),
      React.createElement(RouteSpecificPanel, { copy, screenId: shell.screenId, view, dispatch }),
      React.createElement(ReadinessDissection, { view }),
      state.drawerOpen ? React.createElement(SecurityDrawer, { view, dispatch }) : null,
      React.createElement(StateCoverage, { view }),
      React.createElement(
        'section',
        { className: 'aura-local-action-log', 'aria-label': 'Synthetic Security Operations local action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        state.actionLog.map((entry) => React.createElement('p', { key: entry }, entry))
      ),
      React.createElement(
        'section',
        { className: 'aura-hidden-compatibility-markers', hidden: true },
        React.createElement('p', null, 'AURA Security Operations'),
        React.createElement('p', null, 'Synthetic review mode'),
        React.createElement('p', null, 'Product behavior is not implemented'),
        React.createElement('p', null, 'route-specific product cards'),
        React.createElement('p', null, 'safetyBoundary: API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / writeback=false / product behavior=false'),
        React.createElement('p', null, Object.entries(syntheticSecurityOpsRuntimeSafety).map(([key, value]) => `${key}:${String(value)}`).join(' / '))
      ),
      React.createElement(SourceDetail, { shell })
    )
  );
}
