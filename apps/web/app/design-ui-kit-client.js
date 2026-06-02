'use client';

import React from 'react';

import { preVisitHandoffs } from '../src/fixtures/previsit-handoffs.js';
import { preVisitHuddleItems } from '../src/fixtures/previsit-huddle-items.js';
import { preVisitReadinessScores } from '../src/fixtures/previsit-readiness-scores.js';
import { preVisitSyntheticTasks } from '../src/fixtures/previsit-synthetic-tasks.js';
import { preVisitSyntheticVisits } from '../src/fixtures/previsit-synthetic-visits.js';
import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { HandoffPreview } from '../src/product-ui/handoff-preview.js';
import { HuddleIssueCard } from '../src/product-ui/huddle-issue-card.js';
import { ModuleRouteNav } from '../src/product-ui/module-route-nav.js';
import { PatientVisitCard } from '../src/product-ui/patient-visit-card.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { ReadinessBreakdown } from '../src/product-ui/readiness-breakdown.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { TaskDrawer } from '../src/product-ui/task-drawer.js';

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

const noop = () => {};

const sampleRoutes = [
  { screenId: 'M07-S01', screenName: 'Pre-Visit Command Center', route: '/app/m07/pre-visit-command-center' },
  { screenId: 'M07-S02', screenName: 'Day-Before Scrub Board', route: '/app/m07/day-before-scrub-board' },
  { screenId: 'M07-S03', screenName: 'Huddle Board', route: '/app/m07/huddle-board' },
  { screenId: 'M07-S04', screenName: 'Readiness Lock Console', route: '/app/m07/readiness-lock-console' },
  { screenId: 'M07-S05', screenName: 'NP Handoff Builder', route: '/app/m07/np-handoff-builder' }
];

function StateExample({ label, detail }) {
  return React.createElement(
    'article',
    { className: 'previsit-handoff-section' },
    React.createElement('h3', null, label),
    React.createElement('p', null, detail)
  );
}

function TokenPreview() {
  const tokens = [
    ['Readiness green', 'ready / safe to proceed with review'],
    ['Readiness yellow', 'watch / rooming-completable'],
    ['Readiness red', 'needs pre-visit action'],
    ['Readiness black', 'hard stop / decision needed'],
    ['Human review', 'review-required controls'],
    ['Disabled runtime', 'non-executable action state']
  ];

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'design-token-preview-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Design token preview'),
    React.createElement('h2', { id: 'design-token-preview-title' }, 'Semantic token roles'),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      tokens.map(([label, detail]) => React.createElement(StatusChip, { key: label }, `${label}: ${detail}`))
    )
  );
}

export function DesignUiKitClient() {
  const visit = preVisitSyntheticVisits[0];
  const score = preVisitReadinessScores[0];
  const tasks = preVisitSyntheticTasks.filter((task) => task.visitKey === visit.visitKey).slice(0, 3);
  const huddleItem = preVisitHuddleItems.find((item) => item.visitKey === visit.visitKey) ?? preVisitHuddleItems[0];
  const handoffs = preVisitHandoffs.filter((handoff) => handoff.visitKey === visit.visitKey).slice(0, 3);

  return React.createElement(
    AuraProductShell,
    {
      title: 'AURA ClinicOS UI Kit',
      subtitle: 'Static synthetic component gallery for Figma baseline, design review, and product UI hardening.',
      eyebrow: 'Figma design handoff',
      contextItems: ['Synthetic static route', 'No runtime side effects', 'Design baseline']
    },
    React.createElement(
      'section',
      {
        className: 'previsit-panel',
        'data-design-ui-kit': 'true',
        'data-product-behavior-implemented': 'false',
        'aria-labelledby': 'ui-kit-components-title'
      },
      React.createElement('p', { className: 'aura-product-eyebrow' }, 'Component inventory'),
      React.createElement('h2', { id: 'ui-kit-components-title' }, 'Core product UI components'),
      React.createElement(ModuleRouteNav, {
        currentScreenId: 'M07-S01',
        runtimeRoutes: sampleRoutes,
        label: 'Design-system module route navigation sample'
      }),
      React.createElement(
        'div',
        { className: 'aura-card-chip-row' },
        React.createElement(ReadinessBadge, { color: 'green', label: 'Green ready' }),
        React.createElement(ReadinessBadge, { color: 'yellow', label: 'Yellow watch' }),
        React.createElement(ReadinessBadge, { color: 'red', label: 'Red action needed' }),
        React.createElement(ReadinessBadge, { color: 'black', label: 'Black stop' }),
        React.createElement(StatusChip, null, 'Synthetic demo state'),
        React.createElement(StatusChip, { tone: 'yellow' }, 'Human review required')
      )
    ),
    React.createElement(
      'section',
      { className: 'aura-command-layout', 'aria-label': 'Card and drawer examples' },
      React.createElement(
        'div',
        { className: 'shell-stack' },
        React.createElement(PatientVisitCard, { visit, score, selected: true, onSelect: noop }),
        React.createElement(ReadinessBreakdown, { score }),
        React.createElement(HuddleIssueCard, { item: huddleItem, visit, planLabel: 'Synthetic plan label only', onDiscuss: noop, onPlan: noop, onAddToHandoff: noop }),
        React.createElement(HandoffPreview, {
          visit,
          handoffs,
          verifiedKeys: [],
          compact: false,
          onVerify: noop,
          onFlagDecision: noop,
          onToggleCompact: noop
        })
      ),
      React.createElement(TaskDrawer, {
        visit,
        tasks,
        owners: ['MA Pod 1', 'MA Pod 2', 'NP Owner', 'Reference Site Lead'],
        onCompleteTask: noop,
        onAssignOwner: noop,
        onAddHuddleItem: noop,
        onAddHandoffItem: noop
      })
    ),
    React.createElement(
      'section',
      { className: 'previsit-panel', 'aria-labelledby': 'ui-kit-state-title' },
      React.createElement('p', { className: 'aura-product-eyebrow' }, 'State examples'),
      React.createElement('h2', { id: 'ui-kit-state-title' }, 'Required state variants'),
      React.createElement(
        'div',
        { className: 'previsit-handoff-grid' },
        React.createElement(StateExample, { label: 'Loading', detail: 'Skeleton structure for cards, work queues, and drawers.' }),
        React.createElement(StateExample, { label: 'Empty', detail: 'Clear empty-state explanation with safe next action.' }),
        React.createElement(StateExample, { label: 'Error', detail: 'Non-sensitive error label, retry path, and no payload echo.' }),
        React.createElement(StateExample, { label: 'Permission denied', detail: 'Safe denial category with no PHI disclosure.' }),
        React.createElement(StateExample, { label: 'Human review required', detail: 'Reviewer role, reason, due window, and blocked final action.' }),
        React.createElement(StateExample, { label: 'Synthetic demo', detail: 'Local UI state only; refresh may reset interaction state.' })
      )
    ),
    React.createElement(
      'section',
      { className: 'previsit-action-rail', 'aria-label': 'Disabled runtime control examples' },
      React.createElement('h2', null, 'Disabled runtime buttons'),
      ['Call API disabled', 'Persist database disabled', 'Send patient message disabled', 'Execute AI disabled', 'Writeback disabled'].map((label) =>
        React.createElement('button', { disabled: true, key: label, type: 'button' }, label)
      )
    ),
    React.createElement(TokenPreview),
    React.createElement(DevTraceDrawer, {
      moduleId: 'DESIGN',
      screenId: 'DESIGN-UI-KIT',
      route: '/app/design/ui-kit',
      sourceArtifacts: [
        'docs/design/figma/FIGMA_COMPONENT_INVENTORY.md',
        'docs/design/figma/FIGMA_COMPONENT_PROPS.json',
        'docs/design/figma/FIGMA_DESIGN_TOKENS.json'
      ],
      testRefs: ['apps/web/src/product-ui/commercial-readiness-rebaseline-smoke.mjs'],
      disabledRuntimeFlags,
      buildPhase: 'Commercial Readiness Rebaseline and Figma UI Baseline'
    })
  );
}
