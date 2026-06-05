import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { DesignUiKitClient } from '../../app/design-ui-kit-client.js';

const repoRoot = new URL('../../../../', import.meta.url);
const appRoot = new URL('../../', import.meta.url);

function readRepo(path) {
  return readFileSync(new URL(path, repoRoot), 'utf8');
}

function readApp(path) {
  return readFileSync(new URL(path, appRoot), 'utf8');
}

const queue = readRepo('docs/roadmap/BUILD_QUEUE.md');
assert(queue.includes('| 37 | Synthetic product UI queue closure | Roadmap and evidence reconciliation checkpoint | Synthetic UI / Figma Baseline | Done |'));
assert(queue.includes('| 38 | Level 3 design system and frontend hardening | Non-runtime frontend hardening checkpoint | Design System / Frontend Hardening | Done |'));
assert(queue.includes('| 39 | Level 3 responsive visual matrix | Representative route and viewport review matrix | Design System / Frontend Hardening | Done |'));
assert(
  queue.includes('| 40 | Level 3 responsive screenshot review | Screenshot capture, visual defect fix, and Figma responsive notes | Design System / Frontend Hardening | Review |') ||
    queue.includes('| 40 | Level 3 responsive screenshot review | Screenshot capture, visual defect fix, and Figma responsive notes | Design System / Frontend Hardening | Done |')
);
if (queue.includes('| 41 | Level 3 module-family visual QA |')) {
  assert(
    queue.includes('| 41 | Level 3 module-family visual QA | Focused module-family screenshot review and route-nav primitive extraction | Design System / Frontend Hardening | Review |') ||
      queue.includes('| 41 | Level 3 module-family visual QA | Focused module-family screenshot review and route-nav primitive extraction | Design System / Frontend Hardening | Done |')
  );
}

const activeBuild = readRepo('docs/roadmap/CURRENT_ACTIVE_BUILD.md');
assert(
    activeBuild.includes('Review / Level 3 Design System And Frontend Hardening') ||
    activeBuild.includes('Review / Level 3 Responsive Visual Matrix') ||
    activeBuild.includes('Review / Level 3 Responsive Screenshot Review') ||
    activeBuild.includes('Review / Level 3 Module-Family Visual QA') ||
    activeBuild.includes('Review / Import-Only Synthetic Event + Workflow Runtime Foundation') ||
    activeBuild.includes('Review / M07 DB Persistence Decision + M04 Dev Workflow Route') ||
    activeBuild.includes('Review / M07 Synthetic DB Harness + Dev-Only Event Runtime') ||
    activeBuild.includes('Review / M07 Dev Task-State Route + Browser Bridge + Adapter Skeleton') ||
    activeBuild.includes('Review / M04 Workflow DB Harness + Synthetic Event Persistence and Correlation Decisions') ||
    activeBuild.includes('Review / Runtime Transition Checkpoint 64') ||
    activeBuild.includes('Review / Runtime Transition Checkpoint 69') ||
    activeBuild.includes('Review / Runtime Transition Checkpoint 72') ||
    activeBuild.includes('Review / Runtime Transition Checkpoints 73-76 + UI/UX Completeness Audit') ||
    activeBuild.includes('Review / Runtime Transition Checkpoints 77-81') ||
	    activeBuild.includes('Review / Runtime Transition Checkpoint 82') ||
	    activeBuild.includes('Review / Runtime Transition Checkpoint 83') ||
	    activeBuild.includes('Review / Runtime Transition Checkpoints 84-93') ||
	    activeBuild.includes('Review / Production Readiness Checkpoints 94-108') ||
	    activeBuild.includes('Review / Production Readiness Checkpoints 109-123') ||
	    activeBuild.includes('Review / Production Readiness Checkpoints 124-138') ||
	    activeBuild.includes('Review / Production Readiness Checkpoints 139-153') ||
	    activeBuild.includes('Review / Production Readiness Checkpoints 154-163')
	  );
assert(
  activeBuild.includes('No runtime lane is active.') ||
    activeBuild.includes('Import-only synthetic event foundation') ||
    activeBuild.includes('M07 database-backed synthetic task-state persistence decision packet') ||
    activeBuild.includes('M07 database-backed synthetic task-state persistence foundation') ||
    activeBuild.includes('M07 dev-only synthetic task-state route over the process-local database harness') ||
    activeBuild.includes('M04 synthetic workflow/task database harness') ||
	    activeBuild.includes('import-only event-to-workflow correlation preview') ||
	    activeBuild.includes('M07 synthetic task DB-backed review segment') ||
	    activeBuild.includes('M04 synthetic workflow DB adapter preview segment') ||
		    activeBuild.includes('explicit-start synthetic dev route pilots and event envelope persistence decisions') ||
			    activeBuild.includes('event dead-letter, replay, event-workflow correlation, and workflow-worker activation decisions') ||
				    activeBuild.includes('RBAC enforcement implementation decision') ||
				    activeBuild.includes('audit persistence implementation decision') ||
				    activeBuild.includes('auth/RBAC/audit and workflow-runtime readiness decisions') ||
				    activeBuild.includes('Production Readiness Rebaseline') ||
				    activeBuild.includes('Close items 94-108 as a combined decision/control package') ||
				    activeBuild.includes('Production Readiness Runtime-Boundary Decisions') ||
				    activeBuild.includes('Close items 109-123 as a combined decision/control package') ||
				    activeBuild.includes('Production Readiness Workflow/Event/Integration Runtime-Boundary Decisions') ||
				    activeBuild.includes('Close items 124-138 as a combined decision/control package') ||
				    activeBuild.includes('Production Readiness Integration/Data Runtime-Boundary Decisions') ||
				    activeBuild.includes('Close items 139-153 as a combined decision/control package') ||
				    activeBuild.includes('Production Readiness AI/Healthcare Safety Runtime-Boundary Decisions') ||
				    activeBuild.includes('Close items 154-163 as a combined decision/control package')
			);
assert(activeBuild.includes('Forbidden runtime actions remain blocked') || activeBuild.includes('Explicitly not active'));

const hardeningDoc = readRepo('docs/design/LEVEL_3_FRONTEND_HARDENING_CHECKPOINT.md');
for (const requiredText of [
  'Shared Components Hardened',
  'Token Mapping',
  'Runtime Boundary',
  'data-design-component="AuraProductShell"',
  '--aura-color-focus-ring',
  'This checkpoint does not enable:'
]) {
  assert(hardeningDoc.includes(requiredText), `Level 3 checkpoint doc missing ${requiredText}`);
}

const figmaMapping = readRepo('docs/design/figma/FIGMA_CODE_COMPONENT_MAPPING.md');
for (const requiredText of [
  'AuraAppShell',
  'StatusChip',
  'ReadinessBadge',
  'PatientVisitCard',
  'SourceTraceDrawer',
  'data-design-component="DevTraceDrawer"'
]) {
  assert(figmaMapping.includes(requiredText), `Figma code mapping missing ${requiredText}`);
}

const css = readApp('app/globals.css');
for (const token of [
  '--aura-color-canvas',
  '--aura-color-surface',
  '--aura-color-text-primary',
  '--aura-color-focus-ring',
  '--aura-readiness-green',
  '--aura-readiness-yellow',
  '--aura-readiness-red',
  '--aura-readiness-black',
  '--aura-radius-card',
  '--aura-shadow-panel'
]) {
  assert(css.includes(token), `globals.css missing token ${token}`);
}
for (const responsiveRule of [
  'overflow-x: hidden',
  'overflow-x: clip',
  'overscroll-behavior-inline: contain',
  'max-width: min(72vw, 280px)'
]) {
  assert(css.includes(responsiveRule), `globals.css missing responsive containment rule ${responsiveRule}`);
}
assert(!css.includes('letter-spacing: 0.08em'), 'Level 3 typography must not use viewport or decorative tracking in product labels');
assert(css.includes(':focus-visible'));
assert(css.includes('outline: 3px solid var(--aura-color-focus-ring)'));

const primitiveFiles = {
  AuraProductShell: 'src/product-ui/aura-product-shell.js',
  ModuleRouteNav: 'src/product-ui/module-route-nav.js',
  StatusChip: 'src/product-ui/status-chip.js',
  ReadinessBadge: 'src/product-ui/readiness-badge.js',
  PatientVisitCard: 'src/product-ui/patient-visit-card.js',
  DevTraceDrawer: 'src/product-ui/dev-trace-drawer.js',
  TaskDrawer: 'src/product-ui/task-drawer.js',
  ReadinessBreakdown: 'src/product-ui/readiness-breakdown.js',
  HuddleIssueCard: 'src/product-ui/huddle-issue-card.js',
  HandoffPreviewPanel: 'src/product-ui/handoff-preview.js'
};

for (const [componentName, path] of Object.entries(primitiveFiles)) {
  const source = readApp(path);
  assert(source.includes(`data-design-component': '${componentName}`) || source.includes(`data-design-component": "${componentName}`), `${componentName} missing design-component marker`);
}

const uiKitMarkup = renderToStaticMarkup(React.createElement(DesignUiKitClient));
for (const marker of [
  'data-level3-hardening="true"',
  'data-design-component="AuraProductShell"',
  'data-design-component="TopContextBar"',
  'data-design-component="ModuleRouteNav"',
  'data-design-component="StatusChip"',
  'data-design-component="ReadinessBadge"',
  'data-design-component="PatientVisitCard"',
  'data-design-component="TaskDrawer"',
  'data-design-component="ReadinessBreakdown"',
  'data-design-component="HuddleIssueCard"',
  'data-design-component="HandoffPreviewPanel"',
  'data-design-component="DevTraceDrawer"',
  'data-responsive-review-surface="true"',
  'data-source-trace-primary="false"',
  'data-product-behavior-implemented="false"'
]) {
  assert(uiKitMarkup.includes(marker), `UI kit markup missing marker ${marker}`);
}

const forbiddenRuntimeParts = [
  ['fetch', '('],
  ['XML', 'HttpRequest'],
  ['Web', 'Socket'],
  ['Event', 'Source'],
  ['send', 'Beacon'],
  ['indexed', 'DB']
];
const scannedSurface = [
  readApp('src/product-ui/aura-product-shell.js'),
  readApp('src/product-ui/module-route-nav.js'),
  readApp('src/product-ui/status-chip.js'),
  readApp('src/product-ui/readiness-badge.js'),
  readApp('src/product-ui/patient-visit-card.js'),
  readApp('src/product-ui/dev-trace-drawer.js'),
  hardeningDoc,
  figmaMapping
].join('\n');

for (const parts of forbiddenRuntimeParts) {
  const marker = parts.join('');
  assert(!scannedSurface.includes(marker), `Level 3 hardening surface includes forbidden runtime marker ${marker}`);
}

console.log('AURA Level 3 frontend hardening smoke checks passed');
