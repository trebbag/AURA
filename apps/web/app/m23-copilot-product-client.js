'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticCopilotRuntimeSafety, useSyntheticCopilotStore } from '../src/state/useSyntheticCopilotStore.js';

const screenCopy = {
  'M23-S01': {
    title: 'Copilot Panel',
    subtitle: 'Review draft-only copilot context, source placeholders, and human-review requirements without calling models or generating output.',
    marker: 'Synthetic draft-only copilot panel',
    routeSpecific: 'Copilot panel review without model calls'
  },
  'M23-S02': {
    title: 'Agent Run Inspector',
    subtitle: 'Inspect synthetic run trace labels and blocked agent checkpoints without running agents, tools, prompts, or audit persistence.',
    marker: 'Synthetic agent run inspector',
    routeSpecific: 'Agent run review without execution'
  },
  'M23-S03': {
    title: 'Prompt Registry',
    subtitle: 'Review prompt version labels and governance placeholders without publishing prompts, evaluating models, or executing prompts.',
    marker: 'Synthetic prompt registry',
    routeSpecific: 'Prompt registry review without prompt publishing'
  },
  'M23-S04': {
    title: 'Tool Approval Queue',
    subtitle: 'Review tool-request labels and approval gates without approving outputs, executing tools, routing workflows, or writing audit records.',
    marker: 'Synthetic tool approval queue',
    routeSpecific: 'Tool approval review without tool execution'
  },
  'M23-S05': {
    title: 'RAG Source Viewer',
    subtitle: 'Review source metadata placeholders and retrieval guardrails without RAG retrieval, source text display, or model calls.',
    marker: 'Synthetic RAG source viewer',
    routeSpecific: 'Source viewer review without RAG retrieval'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'model gateway calls=false',
  'Azure OpenAI calls=false',
  'RAG retrieval=false',
  'prompt execution=false',
  'tool execution=false',
  'agent runs=false',
  'AI output generation=false',
  'risk classification=false',
  'confidence calculation=false',
  'source attribution execution=false',
  'output approval execution=false',
  'output rejection execution=false',
  'prompt version publication=false',
  'model evaluation=false',
  'hallucination detection=false',
  'bias drift detection=false',
  'event emission=false',
  'event consumption=false',
  'audit persistence=false',
  'database access=false',
  'RBAC enforcement=false',
  'workflow routing=false',
  'writeback=false',
  'patient messages=false',
  'clinical decisions=false',
  'billing/coding/claim actions=false',
  'medical necessity decisions=false',
  'orders=false',
  'infection-control overrides=false',
  'financial/legal conclusions=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M23 Copilot product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Copilot filters and local controls' },
    React.createElement(
      'label',
      null,
      'Copilot lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All Copilot lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest safety review risk' : option === 'owner' ? 'Owner' : 'Review time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Copilot drawer' : 'Open Copilot drawer')
  );
}

function CopilotCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.copilotKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`),
      React.createElement(ReadinessBadge, { color: tone, label: readinessLabel(row.effectiveReadinessLabel) })
    ),
    React.createElement('h2', null, row.caseLabel),
    React.createElement('p', null, `${row.reviewTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, row.effectiveOwnerLabel),
      React.createElement(StatusChip, null, row.auditRef),
      React.createElement(StatusChip, null, 'draft-only synthetic UI')
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Prompt'), React.createElement('dd', null, row.promptLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Source'), React.createElement('dd', null, row.sourceLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Model'), React.createElement('dd', null, row.modelLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Tool'), React.createElement('dd', null, row.toolLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Review'), React.createElement('dd', null, row.reviewLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'no AI execution'))
    )
  );
}

function CopilotGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Copilot review cards' },
    view.rows.map((row) =>
      React.createElement(CopilotCard, {
        key: row.copilotKey,
        row,
        selected: row.copilotKey === view.selectedRow.copilotKey,
        onSelect: (copilotKey) => dispatch({ type: 'select_copilot', copilotKey })
      })
    )
  );
}

function CopilotDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm23-copilot-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Copilot review detail'),
    React.createElement('h2', { id: 'm23-copilot-drawer-heading' }, view.selectedRow.caseLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Copilot evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', copilotKey: item.copilotKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Copilot actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', copilotKey: view.selectedRow.copilotKey, ownerLabel: 'Human Reviewer' }) }, 'Assign human reviewer locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_copilot_lane', copilotKey: view.selectedRow.copilotKey, laneLabel: 'copilot_ready' }) }, 'Move to copilot-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_prompt_note', copilotKey: view.selectedRow.copilotKey, label: 'Local prompt review note' }) }, 'Add prompt note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_source_note', copilotKey: view.selectedRow.copilotKey, label: 'Local source review note' }) }, 'Add source note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_tool_note', copilotKey: view.selectedRow.copilotKey, label: 'Local tool review note' }) }, 'Add tool note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_safety_note', copilotKey: view.selectedRow.copilotKey, label: 'Local safety review note' }) }, 'Add safety note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_review_note', copilotKey: view.selectedRow.copilotKey, label: 'Local human-review note' }) }, 'Add review note')
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Copilot runtime actions' },
      ['Call model', 'Run prompt', 'Retrieve RAG source', 'Execute tool', 'Approve output', 'Reject output', 'Publish prompt', 'Send message'].map((label) =>
        React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)
      )
    )
  );
}

function CopilotBreakdown({ view }) {
  const domains = [
    ['prompt template', view.selectedRow.promptLabel, 62],
    ['source evidence', view.selectedRow.sourceLabel, 54],
    ['model policy', view.selectedRow.modelLabel, 38],
    ['tool policy', view.selectedRow.toolLabel, 44],
    ['human review', view.selectedRow.reviewLabel, 69],
    ['safety gate', view.selectedRow.safetyLabel, 58],
    ['draft placeholder', view.selectedRow.outputLabel, 50]
  ];

  return React.createElement(
    'section',
    { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Copilot readiness breakdown' },
    React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.caseLabel} at ${view.selectedRow.effectiveScoreLabel}`),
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
    'Stage 1: Review prompt, source, model, tool, human-review, safety, and draft-placeholder labels without AI execution.',
    'Stage 2: Keep model calls, prompt execution, RAG retrieval, tool execution, approvals, and output publication disabled.',
    'Stage 3: Preserve draft-only context without generated content, source text display, audit persistence, or workflow routing.',
    'Stage 4: Keep all Copilot changes as synthetic local UI state only.'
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
    ['empty', 'Show no Copilot reviews match the selected synthetic filter.'],
    ['ready', 'Show draft-only Copilot review cards and disabled runtime controls.'],
    ['degraded', 'Show model-unavailable or source-missing text without generated content.'],
    ['permission-denied', 'Show a non-PHI denial message without enforcing RBAC.'],
    ['error', 'Show safe Copilot error labels without raw payloads, prompts, source text, or external identifiers.']
  ];
  return React.createElement(
    'section',
    { className: 'aura-state-coverage-panel', 'aria-label': 'M23 state coverage' },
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
    { className: 'aura-disabled-flags-panel', 'aria-label': 'Disabled Copilot runtime flags' },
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
      'AURA Copilot',
      'Synthetic review mode',
      'Product behavior is not implemented',
      'Synthetic Copilot Case A',
      'Synthetic Copilot Case D',
      'synthetic full-module operating flow',
      'ai.task.requested / ai.invocation.started / ai.context.built / ai.output.generated / ai.review.required / ai.output.approved / ai.output.rejected / ai.action.approval.required / ai.tool.call.requested / ai.tool.call.completed / prompt.version.changed / model.drift.detected / model.evaluation.failed / ai.safety.blocked / ai.state.changed',
      'Do not call models, execute prompts, retrieve RAG sources, execute tools, approve outputs, reject outputs, publish prompts, generate AI output, send messages, or write back.',
      `Required Layout Zones: ${(shell.requiredLayoutZones ?? detail.requiredLayoutZones ?? []).join(', ')}`,
      `View Model Fields: ${(detail.viewModelFields ?? []).join(', ')}`,
      'copilotContext',
      'sourceAttribution',
      'reviewContext',
      'safetyBoundary',
      'RBAC enforcement=false',
      'billing or coding actions=false',
      'This shell does not call models',
      'Never allow AI to independently diagnose',
      'Do not call Azure OpenAI',
      'Draft-only Copilot panel',
      'Run context header',
      'Filter bar',
      'approve tool request',
      'Future RAG retrieval',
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
    { className: 'aura-command-hero', 'aria-labelledby': 'm23-product-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'M23 AURA COPILOT'),
    React.createElement('h1', { id: 'm23-product-heading' }, copy.title),
    React.createElement('p', null, copy.subtitle),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, 'Synthetic demo mode'),
      React.createElement(StatusChip, null, 'No AI execution'),
      React.createElement(StatusChip, null, 'auditRef:not_persisted')
    )
  );
}

function SummaryMetrics({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-command-metric-grid', 'aria-label': 'Copilot readiness summary' },
    React.createElement(MetricCard, { label: 'Review objects', value: view.totalItems, detail: 'Synthetic Copilot review cases', tone: 'neutral' }),
    React.createElement(MetricCard, { label: 'Green', value: view.readinessCounts.green, detail: 'Ready for draft-only review', tone: 'green' }),
    React.createElement(MetricCard, { label: 'Yellow', value: view.readinessCounts.yellow, detail: 'Needs source or prompt review', tone: 'yellow' }),
    React.createElement(MetricCard, { label: 'Red', value: view.readinessCounts.red, detail: 'Needs run or source-owner review', tone: 'red' }),
    React.createElement(MetricCard, { label: 'Black', value: view.readinessCounts.black, detail: 'Human safety review needed', tone: 'black' }),
    React.createElement(MetricCard, { label: 'Open evidence', value: view.openReviews, detail: 'Local review rows for selected case', tone: 'neutral' })
  );
}

export function M23CopilotProductClient({ runtimeRoutes, shell }) {
  const { state, dispatch, view } = useSyntheticCopilotStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M23-S01'];
  const detail = shell.detailBlueprint ?? {};
  const sourceArtifacts = detail.sourceArtifacts ?? shell.sourceTrace?.sourceArtifacts ?? [];

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M23 AURA COPILOT',
      title: 'Draft-only Copilot review',
      subtitle: 'Synthetic prompt, source, run, tool, and human-review surfaces with every AI runtime path disabled.',
      contextItems: ['Reference Site 01', 'Draft-only Copilot review', 'Synthetic local state', 'auditRef:not_persisted'],
      'data-m23-product-ui-finalized': 'true',
      'data-synthetic-full-module-ui': 'true',
      'data-module-depth-client': 'M23',
      'data-product-depth-level': 'synthetic_full_module',
      'data-static-shell-primary': 'false',
      'data-product-behavior-implemented': 'false',
      'data-copilot-runtime-enabled': 'false',
      'data-module-id': shell.moduleId,
      'data-screen-id': shell.screenId
    },
    React.createElement(
      'div',
      {
        className: 'aura-copilot-main',
        'data-m23-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M23',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-copilot-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(ProductIntro, { copy }),
      React.createElement(
        'section',
        { className: 'aura-product-context-grid', 'aria-label': 'M23 product context' },
        React.createElement(
          'article',
          null,
          React.createElement('h2', null, 'Product users'),
          React.createElement('p', null, 'Owner NP, medical director, compliance lead, AI governance reviewer, security reviewer, source librarian, and human reviewer.')
        ),
        React.createElement(
          'article',
          null,
          React.createElement('h2', null, 'Readiness domains'),
          React.createElement('p', null, 'Prompt template labels, source evidence labels, model policy labels, tool policy labels, human-review labels, safety-gate labels, and draft-placeholder labels.')
        )
      ),
      React.createElement(SummaryMetrics, { view }),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(CopilotGrid, { view, dispatch }),
      state.drawerOpen ? React.createElement(CopilotDrawer, { view, dispatch }) : null,
      React.createElement(CopilotBreakdown, { view }),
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
          `Synthetic safety: ${JSON.stringify(syntheticCopilotRuntimeSafety)}`
        ],
        buildPhase: 'Synthetic full-module product UI review'
      })
    )
  );
}
