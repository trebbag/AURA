import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const repoRoot = new URL('../../../../', import.meta.url);

function readRepo(path) {
  return readFileSync(new URL(path, repoRoot), 'utf8');
}

function parseCsvRows(csvText) {
  const [headerLine, ...lines] = csvText.trim().split('\n');
  const headers = headerLine.split(',');

  return lines.map((line) => {
    const values = [];
    let current = '';
    let quoted = false;

    for (const char of line) {
      if (char === '"') {
        quoted = !quoted;
        continue;
      }
      if (char === ',' && !quoted) {
        values.push(current);
        current = '';
        continue;
      }
      current += char;
    }
    values.push(current);

    return Object.fromEntries(headers.map((header, index) => [header, values[index] ?? '']));
  });
}

const routeMap = JSON.parse(readRepo('docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json'));
const sourceRoutesByModule = new Map(routeMap.routes.map((route) => [`${route.moduleId}:${route.screenId}:${route.route}`, route]));
const matrixRows = parseCsvRows(readRepo('docs/design/figma/FIGMA_RESPONSIVE_ROUTE_MATRIX.csv'));
const expectedModules = Array.from({ length: 36 }, (_, index) => `M${String(index).padStart(2, '0')}`);

assert.equal(matrixRows.length, 36, 'Responsive visual matrix must include one row per module');
assert.deepEqual(
  matrixRows.map((row) => row.module_id),
  expectedModules,
  'Responsive visual matrix must preserve M00-M35 order'
);

for (const row of matrixRows) {
  assert(sourceRoutesByModule.has(`${row.module_id}:${row.screen_id}:${row.route}`), `Matrix route is not source-backed: ${row.route}`);
  assert.equal(row.desktop_target, '1440x1000', `${row.module_id} missing desktop target`);
  assert.equal(row.tablet_target, '1024x900', `${row.module_id} missing tablet target`);
  assert.equal(row.mobile_target, '390x844', `${row.module_id} missing mobile target`);
  assert(row.review_focus.length > 24, `${row.module_id} review focus is too thin`);
  assert(row.runtime_boundary.includes('No runtime behavior'), `${row.module_id} missing runtime boundary`);
}

const checkpointDoc = readRepo('docs/design/LEVEL_3_RESPONSIVE_SCREENSHOT_MATRIX.md');
for (const requiredText of [
  '1440 x 1000',
  '1024 x 900',
  '390 x 844',
  'one source-backed route per module',
  '.codex-session/screenshots/level3-responsive-matrix/{moduleId}/{viewport}.png',
  'This checkpoint does not enable:'
]) {
  assert(checkpointDoc.includes(requiredText), `Responsive checkpoint doc missing ${requiredText}`);
}

const queue = readRepo('docs/roadmap/BUILD_QUEUE.md');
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

const visualReviewDoc = readRepo('docs/design/LEVEL_3_RESPONSIVE_VISUAL_REVIEW.md');
for (const requiredText of [
  '108 total screenshot files',
  'Narrow mobile captures could expose horizontal overflow',
  'The fix was applied at the shared shell/CSS layer',
  'node tools/visual-review/level3-responsive-screenshot-audit.mjs'
]) {
  assert(visualReviewDoc.includes(requiredText), `Responsive visual review doc missing ${requiredText}`);
}

const figmaReviewNotes = readRepo('docs/design/figma/FIGMA_RESPONSIVE_REVIEW_NOTES.md');
for (const requiredText of [
  '390 x 844',
  'ModuleRouteNav',
  'data-design-component="TaskDrawer"',
  'Figma must not decide:'
]) {
  assert(figmaReviewNotes.includes(requiredText), `Figma responsive review notes missing ${requiredText}`);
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
  checkpointDoc,
  visualReviewDoc,
  figmaReviewNotes,
  readRepo('docs/design/figma/FIGMA_RESPONSIVE_ROUTE_MATRIX.csv'),
  activeBuild
].join('\n');

for (const parts of forbiddenRuntimeParts) {
  const marker = parts.join('');
  assert(!scannedSurface.includes(marker), `Responsive matrix surface includes forbidden runtime marker ${marker}`);
}

console.log('AURA Level 3 responsive visual matrix smoke checks passed');
