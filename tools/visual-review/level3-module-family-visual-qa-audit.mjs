import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const repoRoot = new URL('../../', import.meta.url);

function readRepo(path) {
  return readFileSync(new URL(path, repoRoot), 'utf8');
}

function existsRepo(path) {
  return existsSync(new URL(path, repoRoot));
}

const visualQa = readRepo('docs/design/LEVEL_3_MODULE_FAMILY_VISUAL_QA.md');
const figmaNotes = readRepo('docs/design/figma/FIGMA_MODULE_FAMILY_REVIEW_NOTES.md');
const componentMapping = readRepo('docs/design/figma/FIGMA_CODE_COMPONENT_MAPPING.md');
const moduleRouteNav = readRepo('apps/web/src/product-ui/module-route-nav.js');
const queue = readRepo('docs/roadmap/BUILD_QUEUE.md');
const activeBuild = readRepo('docs/roadmap/CURRENT_ACTIVE_BUILD.md');

for (const family of [
  'Clinic backbone',
  'Revenue, quality, care, safety',
  'Patient and operations',
  'Platform and governance',
  'Data, integration, intelligence, AI'
]) {
  assert(visualQa.includes(family), `Visual QA doc missing family ${family}`);
  assert(figmaNotes.includes(family), `Figma module-family notes missing family ${family}`);
}

for (const requiredModule of ['M00', 'M03', 'M07', 'M11', 'M14', 'M18', 'M23', 'M25', 'M35']) {
  assert(visualQa.includes(requiredModule), `Visual QA doc missing inspected sample ${requiredModule}`);
}

for (const requiredText of [
  'data-design-component',
  'ModuleRouteNav',
  'data-responsive-container',
  'aria-current',
  'runtimeRoute.route',
  'runtimeRoute.screenName'
]) {
  assert(moduleRouteNav.includes(requiredText), `ModuleRouteNav primitive missing ${requiredText}`);
}

assert(componentMapping.includes('apps/web/src/product-ui/module-route-nav.js'));
assert(componentMapping.includes('data-design-component="ModuleRouteNav"'));
assert(existsRepo('docs/design/figma/FIGMA_RESPONSIVE_REVIEW_NOTES.md'));

assert(queue.includes('| 40 | Level 3 responsive screenshot review | Screenshot capture, visual defect fix, and Figma responsive notes | Design System / Frontend Hardening | Done |'));
assert(queue.includes('| 41 | Level 3 module-family visual QA | Focused module-family screenshot review and route-nav primitive extraction | Design System / Frontend Hardening | Review |'));
assert(activeBuild.includes('Review / Level 3 Module-Family Visual QA'));
assert(activeBuild.includes('No runtime lane is active.'));

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'indexedDB']) {
  assert(![visualQa, figmaNotes, moduleRouteNav].join('\n').includes(forbiddenRuntime), `Module-family QA surface contains forbidden runtime marker ${forbiddenRuntime}`);
}

console.log('AURA Level 3 module-family visual QA audit passed');
