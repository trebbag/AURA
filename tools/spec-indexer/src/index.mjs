import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const specs = path.join(root, 'docs/specs/v6_1');
const frontend = path.join(root, 'docs/specs/frontend_v6_1');
const generated = path.join(root, 'docs/generated');
fs.mkdirSync(generated, { recursive: true });

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}
function exists(file) {
  return fs.existsSync(file);
}
function read(file) {
  return fs.readFileSync(file, 'utf8');
}
function rel(file) {
  return path.relative(root, file).replaceAll('\\', '/');
}
function mdEscape(s) {
  return String(s ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');
}

const files = {
  modules: path.join(specs, 'AURA_ClinicOS_Module_Registry_v6_1.json'),
  events: path.join(specs, 'AURA_ClinicOS_Event_Catalog_v6_1.json'),
  agents: path.join(specs, 'AURA_ClinicOS_AI_Agent_Registry_v6_1.json'),
  backlog: path.join(specs, 'AURA_ClinicOS_Codex_Backlog_v6_1.json'),
  screens: path.join(frontend, 'AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json'),
  components: path.join(frontend, 'AURA_ClinicOS_Frontend_Component_Registry_v6_1.json'),
  routes: path.join(frontend, 'AURA_ClinicOS_Frontend_Route_Map_v6_1.json'),
  rbac: path.join(specs, 'AURA_ClinicOS_RBAC_Matrix_v6_1.csv'),
  openapi: path.join(specs, 'AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml'),
  sql: path.join(specs, 'AURA_ClinicOS_Data_Model_v6_1.sql'),
  tests: path.join(specs, 'AURA_ClinicOS_Test_Plan_v6_1.json'),
};

const gaps = [];
for (const [key, file] of Object.entries(files)) {
  if (!exists(file)) gaps.push(`Missing ${key} artifact: ${rel(file)}`);
}

const modules = exists(files.modules) ? readJson(files.modules) : [];
const events = exists(files.events) ? readJson(files.events) : [];
const agents = exists(files.agents) ? readJson(files.agents) : [];
const backlog = exists(files.backlog) ? readJson(files.backlog) : [];
const screens = exists(files.screens) ? readJson(files.screens) : [];
const components = exists(files.components) ? readJson(files.components) : [];
const routes = exists(files.routes) ? readJson(files.routes) : [];
const tests = exists(files.tests) ? readJson(files.tests) : [];

const openapiText = exists(files.openapi) ? read(files.openapi) : '';
const operationIds = [...openapiText.matchAll(/^\s*operationId:\s*([A-Za-z0-9_.:-]+)/gm)].map(m => m[1]);
const sqlText = exists(files.sql) ? read(files.sql) : '';
const tableNames = [...sqlText.matchAll(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([A-Za-z0-9_\.\"]+)/gim)].map(m => m[1].replaceAll('"',''));

const routeRows = Array.isArray(routes) ? routes : routes.routes ?? [];
const screenRows = Array.isArray(screens) ? screens : screens.screens ?? [];
const componentRows = Array.isArray(components) ? components : components.components ?? [];
const eventRows = Array.isArray(events) ? events : events.events ?? [];
const agentRows = Array.isArray(agents) ? agents : agents.agents ?? [];
const backlogRows = Array.isArray(backlog) ? backlog : backlog.items ?? backlog.backlog ?? [];
const testRows = Array.isArray(tests) ? tests : tests.testCases ?? tests.tests ?? [];

const moduleCodes = new Set(modules.map(m => m.module_code).filter(Boolean));
for (const s of screenRows) {
  const mod = s.module_code || s.module || s.moduleId || s.module_id;
  if (mod && !moduleCodes.has(mod)) gaps.push(`Screen references unknown module ${mod}: ${s.screen_id || s.id || s.name}`);
}

let md = '';
md += '# AURA ClinicOS Generated Spec Index\n\n';
md += `Generated: ${new Date().toISOString()}\n\n`;
md += '## Artifact inventory\n\n';
for (const [key, file] of Object.entries(files)) md += `- ${key}: ${exists(file) ? rel(file) : 'MISSING'}\n`;
md += '\n## Modules\n\n| Module | Name | Domain |\n|---|---|---|\n';
for (const m of modules) md += `| ${mdEscape(m.module_code)} | ${mdEscape(m.name)} | ${mdEscape(m.domain)} |\n`;
md += '\n## Screens\n\n| Screen ID | Name | Module | Route |\n|---|---|---|---|\n';
for (const s of screenRows.slice(0, 500)) md += `| ${mdEscape(s.screen_id || s.id)} | ${mdEscape(s.name || s.title)} | ${mdEscape(s.module_code || s.module || s.moduleId || s.module_id)} | ${mdEscape(s.route || s.path)} |\n`;
md += '\n## Routes\n\n| Path | Screen ID | Module |\n|---|---|---|\n';
for (const r of routeRows.slice(0, 500)) md += `| ${mdEscape(r.path || r.route)} | ${mdEscape(r.screen_id || r.screenId)} | ${mdEscape(r.module_code || r.module)} |\n`;
md += '\n## OpenAPI operation IDs\n\n';
for (const id of operationIds.slice(0, 1500)) md += `- ${id}\n`;
md += '\n## Database tables\n\n';
for (const t of tableNames.slice(0, 1000)) md += `- ${t}\n`;
md += '\n## Events\n\n';
for (const e of eventRows.slice(0, 1000)) md += `- ${e.event_name || e.name || e.event || JSON.stringify(e).slice(0, 120)}\n`;
md += '\n## AI Agents\n\n';
for (const a of agentRows.slice(0, 500)) md += `- ${a.agent_id || a.id || a.name}: ${a.name || a.title || ''}\n`;
md += '\n## Components\n\n';
for (const c of componentRows.slice(0, 500)) md += `- ${c.component_id || c.id || c.name}: ${c.name || c.title || ''}\n`;
md += '\n## Backlog items\n\n';
for (const b of backlogRows.slice(0, 500)) md += `- ${b.id || b.backlog_id || b.title || b.name}: ${b.title || b.name || ''}\n`;
md += '\n## Tests\n\n';
for (const t of testRows.slice(0, 500)) md += `- ${t.test_id || t.id || t.name}: ${t.name || t.title || ''}\n`;
fs.writeFileSync(path.join(generated, 'spec-index.md'), md);

const buildOrder = `# Recommended Build Order\n\nGenerated: ${new Date().toISOString()}\n\n1. Spec indexer and source-of-truth map.\n2. Monorepo build/test scaffold.\n3. Shared contracts from OpenAPI, events, RBAC, route map, and screen catalog.\n4. Synthetic clinic fixtures for the reference 4-NP site.\n5. AURA PreVisit vertical slice: Schedule Readiness Board, Visit Readiness Detail, Role-Based Work Queue, Morning Huddle Board, NP Handoff Viewer, Audit Log.\n6. AURA FrontDesk and Rooming shell.\n7. AURA RevCycle shell.\n8. AURA QualityGuard shell.\n9. AURA InfectionShield shell.\n10. AURA CareOps shell.\n11. AURA Flow/RTLS mock adapter.\n12. AURA Copilot draft-only layer.\n\nDo not implement live AI, live payer, live EHR, live PHI, live claims, or live RTLS until deterministic workflows, tests, RBAC, audit logs, and mocks are stable.\n`;
fs.writeFileSync(path.join(generated, 'build-order.md'), buildOrder);

let gapText = '# Generated SPEC_GAPS\n\n';
if (gaps.length === 0) {
  gapText += 'No automatic artifact gaps detected by the starter spec-indexer. This does not replace deeper human/Codex review.\n';
} else {
  gaps.forEach((g, i) => {
    gapText += `## SPEC_GAP-AUTO-${String(i + 1).padStart(4, '0')}\n\n${g}\n\n`;
  });
}
fs.writeFileSync(path.join(generated, 'SPEC_GAPS.md'), gapText);

console.log(JSON.stringify({
  modules: modules.length,
  screens: screenRows.length,
  routes: routeRows.length,
  openapiOperations: operationIds.length,
  tables: tableNames.length,
  events: eventRows.length,
  components: componentRows.length,
  aiAgents: agentRows.length,
  backlogItems: backlogRows.length,
  tests: testRows.length,
  gaps: gaps.length,
}, null, 2));

if (process.argv.includes('--check') && gaps.length > 0) {
  process.exitCode = 1;
}
