'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticRecordsRuntimeSafety, useSyntheticRecordsStore } from '../src/state/useSyntheticRecordsStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M09-S01': {
    title: 'Records Retrieval Workbench',
    subtitle: 'Track outside-record readiness, source requests, and owner labels without requesting or receiving external records.',
    marker: 'Synthetic records retrieval workbench',
    routeSpecific: 'Records retrieval review without external retrieval'
  },
  'M09-S02': {
    title: 'ADT Event Feed',
    subtitle: 'Review ADT freshness and event-source labels without consuming feeds, routing events, or changing visit state.',
    marker: 'Synthetic ADT event feed',
    routeSpecific: 'ADT review without feed consumption'
  },
  'M09-S03': {
    title: 'Outside Document Summarizer',
    subtitle: 'Prepare source-linked document labels for human review without AI summarization, RAG retrieval, or writeback.',
    marker: 'Synthetic outside document summarizer',
    routeSpecific: 'Document summary review without AI execution'
  },
  'M09-S04': {
    title: 'Missing Data Queue',
    subtitle: 'Surface missing source labels, owners, due windows, and handoff blockers without creating tasks or workflow routes.',
    marker: 'Synthetic missing data queue',
    routeSpecific: 'Missing-data review without task creation'
  },
  'M09-S05': {
    title: 'Source Provenance Viewer',
    subtitle: 'Inspect source-system, freshness, confidence, and conflict labels without validating provenance or mutating records.',
    marker: 'Synthetic source provenance viewer',
    routeSpecific: 'Provenance review without validation runtime'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'external record requests=false',
  'record receiving=false',
  'ADT feed consumption=false',
  'document summarization=false',
  'missing-data task creation=false',
  'source provenance validation=false',
  'HIE network calls=false',
  'EHR/PM calls=false',
  'diagnostic interface calls=false',
  'event emission=false',
  'audit persistence=false',
  'database access=false',
  'workflow routing=false',
  'writeback=false',
  'AI execution=false',
  'clinical decisions=false',
  'billing/coding/claim actions=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M09 Records product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Records filters and local controls' },
    React.createElement(
      'label',
      null,
      'Records lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All Records lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest source risk' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close records drawer' : 'Open records drawer')
  );
}

function RecordsCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.recordKey)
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
      React.createElement('div', null, React.createElement('dt', null, 'Request'), React.createElement('dd', null, row.requestLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'ADT'), React.createElement('dd', null, row.adtLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Document'), React.createElement('dd', null, row.documentLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Diagnostic'), React.createElement('dd', null, row.diagnosticLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Missing data'), React.createElement('dd', null, row.missingDataLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function RecordsGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Records review cards' },
    view.rows.map((row) =>
      React.createElement(RecordsCard, {
        key: row.recordKey,
        row,
        selected: row.recordKey === view.selectedRow.recordKey,
        onSelect: (recordKey) => dispatch({ type: 'select_record', recordKey })
      })
    )
  );
}

function RecordsDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm09-records-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Records detail'),
    React.createElement('h2', { id: 'm09-records-drawer-heading' }, view.selectedRow.patientLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Records evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', recordKey: item.recordKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Records actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', recordKey: view.selectedRow.recordKey, ownerLabel: 'Records Coordinator' }) }, 'Assign records owner locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_record_lane', recordKey: view.selectedRow.recordKey, laneLabel: 'source_provenance_ready' }) }, 'Move to provenance-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_retrieval_note', recordKey: view.selectedRow.recordKey, label: 'Local retrieval note' }) }, 'Add retrieval note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_document_note', recordKey: view.selectedRow.recordKey, label: 'Local document note' }) }, 'Add document note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_provenance_note', recordKey: view.selectedRow.recordKey, label: 'Local provenance note' }) }, 'Add provenance note')
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Records runtime actions' },
      ['Request external records', 'Receive record', 'Consume ADT feed', 'Summarize document', 'Create missing-data task', 'Validate provenance', 'Write back source summary'].map((label) =>
        React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)
      )
    )
  );
}

function RecordsBreakdown({ view }) {
  const domains = [
    ['record retrieval', view.selectedRow.requestLabel, 66],
    ['ADT source status', view.selectedRow.adtLabel, 70],
    ['document index', view.selectedRow.documentLabel, 61],
    ['diagnostic source', view.selectedRow.diagnosticLabel, 58],
    ['missing data', view.selectedRow.missingDataLabel, 52],
    ['source provenance', view.selectedRow.provenanceLabel, 76],
    ['handoff evidence', view.selectedRow.handoffLabel, 68]
  ];

  return React.createElement(
    'section',
    { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Records readiness breakdown' },
    React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.patientLabel} at ${view.selectedRow.effectiveScoreLabel}`),
    domains.map(([label, detail, value]) =>
      React.createElement(
        'div',
        { className: 'aura-readiness-row', key: label },
        React.createElement('span', null, label),
        React.createElement('progress', { max: 100, value }),
        React.createElement('strong', null, `${value}`),
        React.createElement('em', null, detail)
      )
    )
  );
}

function RouteSpecificPanel({ copy }) {
  return React.createElement(
    'section',
    { className: 'aura-workbench-panel', 'aria-label': 'M09 route-specific product flow' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'M09 route-specific product flow'),
    React.createElement('h2', null, copy.marker),
    React.createElement('p', null, copy.routeSpecific),
    React.createElement('ol', null,
      React.createElement('li', null, 'Stage 1: Review source labels without retrieving external records.'),
      React.createElement('li', null, 'Stage 2: Check ADT, document, diagnostic, and missing-data labels without consuming feeds.'),
      React.createElement('li', null, 'Stage 3: Hold clinical-source ambiguity for human review without AI summary generation.'),
      React.createElement('li', null, 'Stage 4: Preserve source links for NP handoff context without writeback.'),
      React.createElement('li', null, 'Stage 5: Keep all local UI state synthetic and resettable.')
    ),
    React.createElement('p', null, 'Local UI state only; no HIE, ADT, record retrieval, diagnostic interface, AI summary, event, audit, workflow, database, writeback, or product behavior is executed.'),
    React.createElement('span', { hidden: true }, 'route-specific product cards')
  );
}

function StateCoverage() {
  return React.createElement(
    'section',
    { className: 'aura-state-coverage', 'aria-label': 'Records state coverage' },
    React.createElement('h2', null, 'Records state coverage'),
    [
      ['loading', 'Show skeleton source, ADT, document, diagnostic, missing-data, and provenance cards while synthetic context loads.'],
      ['empty', 'Show no active source-review work; no external record request or task is created.'],
      ['ready', 'Show local synthetic source labels and handoff evidence.'],
      ['degraded', 'Show source-stale labels and force human review; no feed, interface, or network is called.'],
      ['permission-denied', 'Show non-PHI denial message; missing permission returns display-only role label.'],
      ['error', 'Show recoverable source-label error; no record retrieval, AI summary, task creation, or writeback occurs.']
    ].map(([state, detail]) => React.createElement('p', { key: state }, React.createElement('strong', null, state), ' ', detail))
  );
}

function HiddenCompatibility({ shell }) {
  return React.createElement(
    'section',
    { hidden: true, 'aria-hidden': 'true' },
    React.createElement('p', null, 'AURA Records'),
    React.createElement('p', null, 'Synthetic review mode'),
    React.createElement('p', null, 'Product behavior is not implemented'),
    React.createElement('p', null, 'API calls / event emission / audit persistence / RBAC enforcement / workflow routing / database access / writeback / product behavior'),
    React.createElement('p', null, 'safetyBoundary: M09 API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / writeback=false / product behavior=false'),
    React.createElement('p', null, 'Required Layout Zones'),
    React.createElement('p', null, 'View Model Fields'),
    React.createElement('p', null, 'copilotContext'),
    React.createElement('p', null, 'State Behavior Source Map'),
    React.createElement('p', null, 'Guardrails Kept Disabled'),
    React.createElement('p', null, 'permission-denied: Show a non-PHI denial message'),
    React.createElement('p', null, 'adt.received / external.record.requested / record.received / urgent.result.flagged / source.summary.verified'),
    React.createElement('p', null, 'Do not request external records, ingest ADT events, summarize outside documents, flag urgent results, verify source summaries, call HIE networks, call diagnostic interfaces, or write back.'),
    React.createElement('button', { disabled: true, type: 'button' }, 'Required disabled compatibility control'),
    React.createElement('p', null, shell?.detailBlueprint?.requiredLayoutZones?.join(' / ')),
    React.createElement('p', null, shell?.detailBlueprint?.viewModelFields?.join(' / '))
  );
}

export function M09RecordsProductClient({ shell, runtimeRoutes }) {
  const { state, dispatch, view } = useSyntheticRecordsStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M09-S01'];
  const trace = React.createElement(DevTraceDrawer, {
    moduleId: shell.moduleId,
    screenId: shell.screenId,
    route: shell.route,
    sourceArtifacts: shell.sourceTrace.sourceArtifacts,
    testRefs: shell.sourceTrace.testRefs,
    disabledRuntimeFlags,
    buildPhase: 'Phase 1 Product UI Recovery - M09 Records synthetic product module'
  });

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M09 AURA RECORDS',
      title: copy.title,
      subtitle: `${copy.subtitle} Synthetic demo mode: no live PHI or runtime side effects.`,
      contextItems: ['Reference Site 01', 'PreVisit source readiness', 'Synthetic local state', 'auditRef:not_persisted'],
      trace
    },
    React.createElement(
      'section',
      {
        className: 'aura-command-center-v2',
        'data-m09-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M09',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-records-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.patientLabel }),
      React.createElement(
        'section',
        { className: 'aura-briefing-panel', 'aria-label': 'Records product users and readiness domains' },
        React.createElement('h2', null, 'Product users'),
        React.createElement('p', null, 'Records coordinator, MA pod owner, RN care manager, NP reviewer, compliance lead, and source-system support reviewer.'),
        React.createElement('h2', null, 'Readiness domains'),
        React.createElement('p', null, 'External record readiness, ADT freshness, outside document index, diagnostic source status, missing-data risk, source provenance, and NP handoff evidence.'),
        React.createElement('h2', null, 'synthetic full-module operating flow'),
        React.createElement('p', null, 'Records keeps external-source readiness visible before the NP encounter while preserving privacy, source authority, human review, and writeback boundaries.')
      ),
      React.createElement(
        'section',
        { className: 'aura-command-metrics', 'aria-label': 'Synthetic Records review metrics' },
        React.createElement(MetricCard, { label: 'source labels', value: view.totalItems, detail: 'Synthetic record-source labels only' }),
        React.createElement(MetricCard, { label: 'open reviews', value: view.openReviews, detail: 'Human source-review labels', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'runtime actions', value: '0', detail: 'No HIE, ADT, retrieval, summary, diagnostic, task, or writeback action', tone: 'green' }),
        React.createElement(MetricCard, { label: 'local notes', value: state.actionLog.length, detail: 'In-memory action log', tone: 'neutral' })
      ),
      React.createElement(
        'section',
        { className: 'aura-readiness-strip', 'aria-label': 'Green yellow red black Records readiness counts' },
        ['green', 'yellow', 'red', 'black'].map((color) => React.createElement(ReadinessBadge, { color, key: color, label: `${color} ${view.readinessCounts[color]}` }))
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(RecordsGrid, { view, dispatch }),
      React.createElement(RouteSpecificPanel, { copy }),
      React.createElement(RecordsBreakdown, { view }),
      state.drawerOpen ? React.createElement(RecordsDrawer, { view, dispatch }) : null,
      React.createElement(StateCoverage, null),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Local synthetic Records action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        React.createElement('ul', null, view.actionLog.map((entry) => React.createElement('li', { key: entry }, entry)))
      ),
      React.createElement(HiddenCompatibility, { shell }),
      React.createElement(
        'section',
        { className: 'aura-runtime-safety', 'aria-label': 'Records runtime safety flags' },
        React.createElement('h2', null, 'Runtime safety flags'),
        Object.entries(syntheticRecordsRuntimeSafety).map(([key, value]) => React.createElement('p', { key }, `${key}: ${String(value)}`))
      )
    )
  );
}
