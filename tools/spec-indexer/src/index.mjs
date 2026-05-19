import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const specs = path.join(root, 'docs/specs/v6_1');
const frontend = path.join(root, 'docs/specs/frontend_v6_1');
const source = path.join(root, 'docs/source/previsit-operating-system');
const decisions = path.join(root, 'docs/decisions');
const generated = path.join(root, 'docs/generated');
fs.mkdirSync(generated, { recursive: true });

const REQUIRED_ARTIFACTS = [
  ['agents', 'AGENTS.md'],
  ['manifest', 'docs/specs/v6_1/AURA_ClinicOS_v6_1_manifest.json'],
  ['technicalSpec', 'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md'],
  ['frontendSpec', 'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md'],
  ['modules', 'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json'],
  ['openapi', 'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml'],
  ['sql', 'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql'],
  ['events', 'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json'],
  ['agentsRegistry', 'docs/specs/v6_1/AURA_ClinicOS_AI_Agent_Registry_v6_1.json'],
  ['backlog', 'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json'],
  ['rbac', 'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv'],
  ['tests', 'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json'],
  ['fhir', 'docs/specs/v6_1/AURA_ClinicOS_FHIR_Mapping_v6_1.json'],
  ['screenCatalog', 'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json'],
  ['componentRegistry', 'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Component_Registry_v6_1.json'],
  ['routeMap', 'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json'],
  ['previsitSourceReadme', 'docs/source/previsit-operating-system/README.md'],
  ['previsitSourceDocx', 'docs/source/previsit-operating-system/advanced_np_clinic_previsit_operations.docx'],
  ['decisionLocks', 'docs/decisions/decision-locks.md'],
  ['noLibertyRules', 'docs/decisions/no-liberty-rules.md'],
];

const GENERATED_FILES = {
  specIndex: path.join(generated, 'spec-index.md'),
  buildOrder: path.join(generated, 'build-order.md'),
  specGaps: path.join(generated, 'SPEC_GAPS.md'),
};

function abs(relPath) {
  return path.join(root, relPath);
}

function exists(file) {
  return fs.existsSync(file);
}

function read(file) {
  return fs.readFileSync(file, 'utf8');
}

function sourceContent(file) {
  const buffer = fs.readFileSync(file);
  if (file.endsWith('.docx')) return buffer;
  return Buffer.from(buffer.toString('utf8').replace(/\r\n/g, '\n').replace(/\r/g, '\n'), 'utf8');
}

function readJson(file) {
  return JSON.parse(read(file));
}

function rel(file) {
  return path.relative(root, file).replaceAll('\\', '/');
}

function sha256(file) {
  return crypto.createHash('sha256').update(sourceContent(file)).digest('hex');
}

function mdEscape(value) {
  return String(value ?? '')
    .replaceAll('|', '\\|')
    .replaceAll('\r', ' ')
    .replaceAll('\n', ' ')
    .trim();
}

function firstSentence(value, max = 160) {
  const text = String(value ?? '').replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trim()}...`;
}

function normalizeModuleId(value) {
  const match = String(value ?? '').match(/\bM\d{2}\b/i);
  return match ? match[0].toUpperCase() : '';
}

function listFiles(dir) {
  if (!exists(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return listFiles(full);
      return [full];
    })
    .sort();
}

function csvParse(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (char === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      row.push(field);
      field = '';
    } else if (char === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (char !== '\r') {
      field += char;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  const [header = [], ...data] = rows.filter((line) => line.some((value) => value.trim() !== ''));
  return data.map((line) =>
    Object.fromEntries(header.map((key, index) => [key.trim(), String(line[index] ?? '').trim()])),
  );
}

function extractMarkdownHeadings(file, maxDepth = 4) {
  if (!exists(file)) return [];
  const text = read(file);
  return [...text.matchAll(/^(#{1,6})\s+(.+)$/gm)]
    .map((match) => ({
      level: match[1].length,
      title: match[2].trim(),
      line: text.slice(0, match.index).split('\n').length,
    }))
    .filter((heading) => heading.level <= maxDepth);
}

function toArray(value, preferredKey) {
  if (Array.isArray(value)) return value;
  if (value && typeof value === 'object') {
    if (preferredKey && Array.isArray(value[preferredKey])) return value[preferredKey];
    for (const key of ['items', 'rows', 'records', 'data']) {
      if (Array.isArray(value[key])) return value[key];
    }
  }
  return [];
}

function decodeXmlText(value) {
  return String(value)
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&apos;', "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function readDocxText(file) {
  if (!exists(file)) return { available: false, reason: 'file missing', words: 0, characters: 0, preview: '' };
  try {
    const xml = execFileSync('unzip', ['-p', file, 'word/document.xml'], {
      encoding: 'utf8',
      maxBuffer: 20 * 1024 * 1024,
    });
    const text = decodeXmlText(
      [...xml.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)]
        .map((match) => match[1])
        .join(' '),
    );
    return {
      available: true,
      reason: '',
      words: text ? text.split(/\s+/).length : 0,
      characters: text.length,
      preview: firstSentence(text, 240),
    };
  } catch (error) {
    return {
      available: false,
      reason: error instanceof Error ? error.message : String(error),
      words: 0,
      characters: 0,
      preview: '',
    };
  }
}

function collectArtifacts() {
  const required = REQUIRED_ARTIFACTS.map(([key, relPath]) => {
    const file = abs(relPath);
    if (!exists(file)) {
      return { key, path: relPath, exists: false, size: 0, sha256: '' };
    }
    const content = sourceContent(file);
    return { key, path: relPath, exists: true, size: content.byteLength, sha256: sha256(file) };
  });

  const additional = [
    ...listFiles(specs),
    ...listFiles(frontend),
    ...listFiles(source),
    ...listFiles(decisions),
  ]
    .map((file) => rel(file))
    .filter((filePath) => !required.some((artifact) => artifact.path === filePath))
    .map((relPath) => {
      const file = abs(relPath);
      const content = sourceContent(file);
      return { key: 'additional', path: relPath, exists: true, size: content.byteLength, sha256: sha256(file) };
    });

  return [...required, ...additional].sort((a, b) => a.path.localeCompare(b.path));
}

function generationMarker(artifacts) {
  const hash = crypto.createHash('sha256');
  for (const artifact of artifacts) {
    hash.update(artifact.path);
    hash.update('\0');
    hash.update(String(artifact.size));
    hash.update('\0');
    hash.update(artifact.sha256);
    hash.update('\0');
  }
  return `source-content-sha256:${hash.digest('hex')}`;
}

function parseOpenApi(text) {
  const operations = [];
  const lines = text.split(/\r?\n/);
  let currentPath = '';
  let currentMethod = '';
  let currentModule = '';
  let summary = '';
  let authorizedRoles = '';
  let operationId = '';

  function flush() {
    if (!operationId) return;
    operations.push({
      operationId,
      method: currentMethod.toUpperCase(),
      path: currentPath,
      moduleId: currentModule || normalizeModuleId(currentPath),
      summary,
      authorizedRoles,
    });
  }

  for (const line of lines) {
    const pathMatch = line.match(/^  (\/[^:]+):\s*$/);
    if (pathMatch) {
      flush();
      currentPath = pathMatch[1];
      currentMethod = '';
      currentModule = normalizeModuleId(currentPath);
      summary = '';
      authorizedRoles = '';
      operationId = '';
      continue;
    }

    const methodMatch = line.match(/^    (get|post|put|patch|delete):\s*$/i);
    if (methodMatch) {
      flush();
      currentMethod = methodMatch[1].toLowerCase();
      summary = '';
      authorizedRoles = '';
      operationId = '';
      continue;
    }

    const summaryMatch = line.match(/^\s+summary:\s*(.+)$/);
    if (summaryMatch && currentPath && currentMethod) summary = summaryMatch[1].trim();

    const roleMatch = line.match(/^\s+x-authorized-roles:\s*(.+)$/);
    if (roleMatch && currentPath && currentMethod) authorizedRoles = roleMatch[1].trim();

    const opMatch = line.match(/^\s+operationId:\s*([A-Za-z0-9_.:-]+)\s*$/);
    if (opMatch && currentPath && currentMethod) operationId = opMatch[1];
  }

  flush();
  return operations;
}

function parseSqlObjects(text) {
  const tables = [];
  const indexes = [];
  const triggers = [];
  const functions = [];
  const schemas = [];
  const extensions = [];

  for (const match of text.matchAll(/CREATE\s+SCHEMA\s+IF\s+NOT\s+EXISTS\s+([A-Za-z0-9_".]+)/gim)) {
    schemas.push(match[1].replaceAll('"', ''));
  }
  for (const match of text.matchAll(/CREATE\s+EXTENSION\s+IF\s+NOT\s+EXISTS\s+([A-Za-z0-9_".-]+)/gim)) {
    extensions.push(match[1].replaceAll('"', ''));
  }
  for (const match of text.matchAll(/CREATE\s+OR\s+REPLACE\s+FUNCTION\s+([A-Za-z0-9_".]+)\s*\(/gim)) {
    functions.push(match[1].replaceAll('"', ''));
  }
  for (const match of text.matchAll(/CREATE\s+TRIGGER\s+([A-Za-z0-9_"]+)\s+[^;]*?\sON\s+([A-Za-z0-9_".]+)/gim)) {
    triggers.push({ name: match[1].replaceAll('"', ''), table: match[2].replaceAll('"', '') });
  }
  for (const match of text.matchAll(/CREATE\s+INDEX\s+IF\s+NOT\s+EXISTS\s+([A-Za-z0-9_"]+)\s+ON\s+([A-Za-z0-9_".]+)\s*\(([^)]+)\)/gim)) {
    indexes.push({
      name: match[1].replaceAll('"', ''),
      table: match[2].replaceAll('"', ''),
      columns: match[3].split(',').map((column) => column.trim().replaceAll('"', '')),
    });
  }

  const tableRegex = /CREATE\s+TABLE\s+IF\s+NOT\s+EXISTS\s+([A-Za-z0-9_".]+)\s*\(([\s\S]*?)\n\);/gim;
  for (const match of text.matchAll(tableRegex)) {
    const name = match[1].replaceAll('"', '');
    const body = match[2];
    const columns = [];
    const references = [];

    for (const rawLine of body.split(/\r?\n/)) {
      const line = rawLine.trim().replace(/,$/, '');
      const columnMatch = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s+(.+)$/);
      if (!columnMatch) continue;
      const columnName = columnMatch[1];
      if (['CONSTRAINT', 'PRIMARY', 'FOREIGN', 'UNIQUE', 'CHECK'].includes(columnName.toUpperCase())) continue;
      columns.push(columnName);

      const referenceMatch = line.match(/REFERENCES\s+([A-Za-z0-9_".]+)\s*\(([^)]+)\)/i);
      if (referenceMatch) {
        references.push({
          column: columnName,
          table: referenceMatch[1].replaceAll('"', ''),
          referencedColumn: referenceMatch[2].trim().replaceAll('"', ''),
        });
      }
    }

    tables.push({ name, columns, references });
  }

  return { extensions, schemas, functions, tables, indexes, triggers };
}

function buildIndexes() {
  const criticalGaps = [];
  const specGaps = [];
  const missingEventRefs = new Map();
  const artifacts = collectArtifacts();

  for (const artifact of artifacts.filter((item) => !item.exists)) {
    criticalGaps.push({
      id: 'SPEC_GAP-AUTO-CRITICAL-ARTIFACT',
      title: `Missing source artifact: ${artifact.path}`,
      area: 'source-of-truth inventory',
      sources: [artifact.path],
      detail: 'The required artifact is absent from the working tree.',
      fallback: 'Do not implement behavior that depends on this artifact.',
      recommendation: 'Restore the artifact or update AGENTS.md only after an explicit source-of-truth decision.',
      status: 'open',
      severity: 'critical',
    });
  }

  const files = Object.fromEntries(REQUIRED_ARTIFACTS.map(([key, relPath]) => [key, abs(relPath)]));
  const modules = exists(files.modules) ? readJson(files.modules) : [];
  const events = exists(files.events) ? readJson(files.events) : [];
  const agents = exists(files.agentsRegistry) ? readJson(files.agentsRegistry) : [];
  const backlog = exists(files.backlog) ? readJson(files.backlog) : [];
  const testsJson = exists(files.tests) ? readJson(files.tests) : {};
  const fhirMappings = exists(files.fhir) ? readJson(files.fhir) : [];
  const previsitDocx = readDocxText(files.previsitSourceDocx);
  const screenCatalog = exists(files.screenCatalog) ? readJson(files.screenCatalog) : {};
  const componentRegistry = exists(files.componentRegistry) ? readJson(files.componentRegistry) : {};
  const routeMap = exists(files.routeMap) ? readJson(files.routeMap) : {};
  const manifest = exists(files.manifest) ? readJson(files.manifest) : {};
  const frontendManifest = exists(abs('docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_v6_1_manifest.json'))
    ? readJson(abs('docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_v6_1_manifest.json'))
    : {};

  const moduleRows = toArray(modules).map((module) => ({
    moduleId: module.module_code ?? module.moduleId ?? module.module_id,
    name: module.name,
    domain: module.domain,
    entities: module.entities ?? [],
    screens: module.screens ?? [],
    apis: module.apis ?? [],
    events: module.events ?? [],
    requirements: module.normative_requirements ?? [],
  }));
  const moduleIds = new Set(moduleRows.map((module) => module.moduleId).filter(Boolean));

  const screenRows = toArray(screenCatalog, 'screens').map((screen) => ({
    screenId: screen.screenId ?? screen.screen_id ?? screen.id,
    screenName: screen.screenName ?? screen.name ?? screen.title,
    moduleId: screen.moduleId ?? screen.module_code ?? screen.module ?? screen.module_id,
    moduleName: screen.moduleName ?? '',
    route: screen.route ?? screen.path,
    archetype: screen.archetype ?? '',
    apiDependencies: screen.apiDependencies ?? [],
    events: screen.eventSubscriptionsOrEmissions ?? [],
    acceptanceCriteria: screen.acceptanceCriteria ?? [],
  }));

  const routeRows = toArray(routeMap, 'routes').map((route) => ({
    route: route.route ?? route.path,
    screenId: route.screenId ?? route.screen_id,
    screenName: route.screenName ?? route.name ?? '',
    moduleId: route.moduleId ?? route.module_code ?? route.module,
    archetype: route.archetype ?? '',
  }));

  const componentRows = toArray(componentRegistry, 'components').map((component) => ({
    name: component.name ?? component.component_id ?? component.id,
    purpose: component.purpose ?? '',
    props: component.props ?? [],
    rules: component.frontend_rules ?? component.rules ?? [],
  }));

  const eventRows = toArray(events).map((event) => ({
    eventName: event.event_type ?? event.event_name ?? event.name ?? event.event,
    moduleId: event.module_code ?? event.moduleId ?? event.module_id,
    schemaVersion: event.schema_version ?? '',
    producers: event.producers ?? [],
    consumers: event.consumers ?? [],
    contractStatus: event.contract_status ?? '',
    privacy: event.privacy ?? '',
  }));

  const agentRows = toArray(agents).map((agent) => ({
    agent: agent.agent_or_model ?? agent.agent_id ?? agent.id ?? agent.name,
    moduleId: agent.module_id ?? agent.module_code ?? agent.moduleId,
    reviewRequired: agent.review_required,
    sourceLinksRequired: agent.source_links_required,
    writebackPolicy: agent.writeback_policy ?? '',
  }));

  const backlogRows = toArray(backlog).map((item) => ({
    backlogId: item.epic_id ?? item.id ?? item.backlog_id,
    moduleId: item.module_id ?? item.module_code ?? item.moduleId,
    title: item.title ?? item.name,
    stories: item.stories ?? [],
    acceptance: item.acceptance ?? [],
  }));

  const testRows = toArray(testsJson, 'testCases').map((test) => ({
    testRef: test.test_id ?? test.id ?? test.caseName ?? test.name,
    moduleId: test.moduleId ?? test.module_id ?? test.module_code,
    family: test.testFamily ?? test.family ?? '',
    objective: test.objective ?? '',
    acceptance: test.acceptance ?? '',
  }));

  const fhirRows = toArray(fhirMappings).map((mapping) => ({
    moduleId: mapping.module_code ?? mapping.moduleId ?? mapping.module_id,
    module: mapping.module ?? '',
    entities: mapping.canonical_entities ?? [],
    fhirResources: mapping.fhir_resources ?? [],
    hl7v2: mapping.hl7_v2 ?? [],
    x12: mapping.x12 ?? [],
    writebackBoundary: mapping.writeback_boundary ?? '',
  }));

  const rbacRows = exists(files.rbac) ? csvParse(read(files.rbac)) : [];
  const rbacPermissionColumns = rbacRows.length
    ? Object.keys(rbacRows[0]).filter((key) => !['role', 'module', 'v6_1_rule'].includes(key))
    : [];
  const rbacPermissions = rbacRows.flatMap((row) =>
    rbacPermissionColumns
      .filter((permission) => row[permission]?.toLowerCase() === 'yes')
      .map((permission) => ({
        role: row.role,
        moduleId: row.module,
        permission,
        rule: row.v6_1_rule,
      })),
  );

  const openApiOperations = exists(files.openapi) ? parseOpenApi(read(files.openapi)) : [];
  const operationIds = new Set(openApiOperations.map((operation) => operation.operationId));
  const sqlObjects = exists(files.sql) ? parseSqlObjects(read(files.sql)) : {
    extensions: [],
    schemas: [],
    functions: [],
    tables: [],
    indexes: [],
    triggers: [],
  };

  const technicalHeadings = extractMarkdownHeadings(files.technicalSpec, 3);
  const frontendHeadings = extractMarkdownHeadings(files.frontendSpec, 4);
  const decisionHeadings = listFiles(decisions)
    .filter((file) => file.endsWith('.md'))
    .flatMap((file) => extractMarkdownHeadings(file, 3).map((heading) => ({ ...heading, file: rel(file) })));

  const routeByScreen = new Map(routeRows.map((route) => [route.screenId, route]));
  const screenById = new Map(screenRows.map((screen) => [screen.screenId, screen]));
  const tableByName = new Map(sqlObjects.tables.map((table) => [table.name, table]));
  const eventNames = new Set(eventRows.map((event) => event.eventName).filter(Boolean));

  function recordMissingEvent(eventName, refType, refId) {
    const current = missingEventRefs.get(eventName) ?? { modules: new Set(), screens: new Set() };
    if (refType === 'module') current.modules.add(refId);
    if (refType === 'screen') current.screens.add(refId);
    missingEventRefs.set(eventName, current);
  }

  for (const module of moduleRows) {
    if (!module.moduleId) {
      specGaps.push(gap('Module registry entry missing module ID', 'module registry', [rel(files.modules)], 'A module entry lacks a module_code/moduleId field.', 'Exclude the entry from implementation traceability until corrected.'));
    }
  }

  for (const screen of screenRows) {
    if (!screen.screenId || !screen.moduleId || !screen.route) {
      specGaps.push(gap(`Screen catalog entry has missing required identity fields: ${screen.screenId || screen.screenName || 'unknown screen'}`, 'frontend screen catalog', [rel(files.screenCatalog)], 'Each screen needs screenId, moduleId, and route for implementation traceability.', 'Do not implement this screen until identity fields are complete.'));
    }
    if (screen.moduleId && !moduleIds.has(screen.moduleId)) {
      specGaps.push(gap(`Screen references unknown module ${screen.moduleId}: ${screen.screenId}`, 'frontend screen catalog', [rel(files.screenCatalog), rel(files.modules)], 'The screen catalog points to a module not present in the module registry.', 'Do not implement this screen until the module mapping is reconciled.'));
    }
    const matchingRoute = routeByScreen.get(screen.screenId);
    if (!matchingRoute) {
      specGaps.push(gap(`Screen missing route-map row: ${screen.screenId}`, 'frontend route traceability', [rel(files.screenCatalog), rel(files.routeMap)], 'The screen exists in the screen catalog but not in the route map.', 'Treat the screen as not routable until the route map is updated.'));
    } else if (matchingRoute.route !== screen.route || matchingRoute.moduleId !== screen.moduleId) {
      specGaps.push(gap(`Screen route mismatch: ${screen.screenId}`, 'frontend route traceability', [rel(files.screenCatalog), rel(files.routeMap)], `Screen catalog has ${screen.moduleId} ${screen.route}; route map has ${matchingRoute.moduleId} ${matchingRoute.route}.`, 'Use neither mapping for implementation until reconciled.'));
    }
    for (const api of screen.apiDependencies) {
      if (!moduleRows.some((module) => module.apis.includes(api))) {
        specGaps.push(gap(`Screen API dependency is not listed in module registry: ${screen.screenId} -> ${api}`, 'frontend/API traceability', [rel(files.screenCatalog), rel(files.modules), rel(files.openapi)], 'A screen depends on an API path that is not listed on any module registry entry.', 'Keep the API dependency as a traceability warning until source artifacts are reconciled.', 'warning'));
      }
    }
    for (const eventName of screen.events) {
      if (!eventNames.has(eventName)) {
        recordMissingEvent(eventName, 'screen', screen.screenId);
      }
    }
  }

  for (const route of routeRows) {
    if (!screenById.has(route.screenId)) {
      specGaps.push(gap(`Route-map row missing screen catalog entry: ${route.screenId}`, 'frontend route traceability', [rel(files.routeMap), rel(files.screenCatalog)], 'The route map points to a screen ID absent from the screen catalog.', 'Do not implement the route until the screen catalog is reconciled.'));
    }
    if (route.moduleId && !moduleIds.has(route.moduleId)) {
      specGaps.push(gap(`Route references unknown module ${route.moduleId}: ${route.route}`, 'frontend route map', [rel(files.routeMap), rel(files.modules)], 'The route map points to a module not present in the module registry.', 'Do not implement this route until the module mapping is reconciled.'));
    }
  }

  for (const operation of openApiOperations) {
    if (!operation.moduleId || !moduleIds.has(operation.moduleId)) {
      specGaps.push(gap(`OpenAPI operation has unknown module mapping: ${operation.operationId}`, 'OpenAPI traceability', [rel(files.openapi), rel(files.modules)], `Operation path ${operation.method} ${operation.path} does not map to a known module ID.`, 'Implement only after module ownership is explicit.'));
    }
  }

  for (const module of moduleRows) {
    for (const api of module.apis) {
      const hasOperation = openApiOperations.some((operation) => operation.path === api);
      if (!hasOperation) {
        specGaps.push(gap(`Module API path missing OpenAPI operation: ${module.moduleId} -> ${api}`, 'module/OpenAPI traceability', [rel(files.modules), rel(files.openapi)], 'The module registry lists an API path that has no parsed operation in OpenAPI.', 'Do not implement this endpoint until the OpenAPI path is reconciled.'));
      }
    }
    for (const eventName of module.events) {
      if (!eventNames.has(eventName)) {
        recordMissingEvent(eventName, 'module', module.moduleId);
      }
    }
  }

  for (const [eventName, refs] of [...missingEventRefs.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    const moduleList = [...refs.modules].sort();
    const screenList = [...refs.screens].sort();
    specGaps.push(
      gap(
        `Event reference missing from event catalog: ${eventName}`,
        'event traceability',
        [rel(files.modules), rel(files.screenCatalog), rel(files.events)],
        `Referenced by modules: ${moduleList.join(', ') || 'none'}; screens: ${screenList.join(', ') || 'none'}.`,
        'Do not implement event emission/consumption until the canonical event exists.',
      ),
    );
  }

  for (const event of eventRows) {
    if (!event.eventName || !event.moduleId || !moduleIds.has(event.moduleId)) {
      specGaps.push(gap(`Event catalog entry has missing or unknown module: ${event.eventName || 'unknown event'}`, 'event catalog', [rel(files.events), rel(files.modules)], 'Event traceability requires event_type and a valid module_code.', 'Do not implement this event until ownership is explicit.'));
    }
  }

  for (const row of rbacRows) {
    if (!moduleIds.has(row.module)) {
      specGaps.push(gap(`RBAC row references unknown module: ${row.module}`, 'RBAC matrix', [rel(files.rbac), rel(files.modules)], 'RBAC must map to module registry module IDs.', 'Do not enforce this row until the module reference is reconciled.'));
    }
  }

  for (const row of [...backlogRows, ...testRows, ...fhirRows, ...agentRows]) {
    if (row.moduleId && !moduleIds.has(row.moduleId)) {
      specGaps.push(gap(`Traceability row references unknown module: ${row.moduleId}`, 'cross-artifact traceability', [rel(files.modules)], 'A non-module artifact points to a module ID absent from the module registry.', 'Keep the row out of implementation traceability until reconciled.'));
    }
  }

  for (const index of sqlObjects.indexes) {
    const table = tableByName.get(index.table);
    if (!table) {
      specGaps.push(gap(`SQL index references unknown table: ${index.name} -> ${index.table}`, 'data model', [rel(files.sql)], 'A CREATE INDEX statement targets a table not parsed from CREATE TABLE statements.', 'Do not create the index until the table definition is reconciled.'));
      continue;
    }
    for (const column of index.columns) {
      if (!table.columns.includes(column)) {
        specGaps.push(gap(`SQL index references missing column: ${index.name} -> ${index.table}.${column}`, 'data model', [rel(files.sql)], `Table ${index.table} columns are ${table.columns.join(', ')}.`, 'Do not apply this index in migrations until the intended column is corrected.'));
      }
    }
  }

  for (const table of sqlObjects.tables) {
    for (const reference of table.references) {
      const target = tableByName.get(reference.table);
      if (!target) {
        specGaps.push(gap(`SQL foreign key references unknown table: ${table.name}.${reference.column} -> ${reference.table}`, 'data model', [rel(files.sql)], 'A REFERENCES clause points to a table not parsed from the data model.', 'Do not apply this FK in migrations until reconciled.'));
      } else if (!target.columns.includes(reference.referencedColumn)) {
        specGaps.push(gap(`SQL foreign key references missing column: ${table.name}.${reference.column} -> ${reference.table}.${reference.referencedColumn}`, 'data model', [rel(files.sql)], 'A REFERENCES clause points to a column absent from the referenced table.', 'Do not apply this FK in migrations until reconciled.'));
      }
    }
  }

  return {
    artifacts,
    manifest,
    frontendManifest,
    modules: moduleRows,
    screens: screenRows,
    routes: routeRows,
    components: componentRows,
    openApiOperations,
    sqlObjects,
    events: eventRows,
    agents: agentRows,
    backlog: backlogRows,
    rbacRows,
    rbacPermissions,
    rbacPermissionColumns,
    tests: testRows,
    fhir: fhirRows,
    previsitDocx,
    headings: {
      technical: technicalHeadings,
      frontend: frontendHeadings,
      decisions: decisionHeadings,
    },
    generationMarker: generationMarker(artifacts),
    gaps: [...criticalGaps, ...dedupeGaps(specGaps)],
    criticalGaps,
  };
}

function gap(title, area, sources, detail, fallback, severity = 'spec-gap') {
  return {
    id: '',
    title,
    area,
    sources,
    detail,
    fallback,
    recommendation: 'Update the authoritative source artifacts; do not infer missing clinical, billing, permission, event, API, or data behavior in code.',
    status: 'open',
    severity,
  };
}

function dedupeGaps(gaps) {
  const seen = new Set();
  const result = [];
  for (const item of gaps) {
    const key = `${item.title}|${item.detail}`;
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(item);
  }
  return result;
}

function countBy(rows, key) {
  const counts = new Map();
  for (const row of rows) {
    const value = row[key] || 'unmapped';
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts.entries()].sort(([a], [b]) => a.localeCompare(b));
}

function buildSpecIndex(index) {
  let md = '';
  md += '# AURA ClinicOS Generated Spec Index\n\n';
  md += `Generated: ${index.generationMarker}\n\n`;
  md += 'This file is generated by `tools/spec-indexer/src/index.mjs`. It indexes source-of-truth artifacts only; it does not create product behavior.\n\n';

  md += '## Summary Counts\n\n';
  md += '| Category | Count |\n|---|---:|\n';
  md += `| Source artifacts inventoried | ${index.artifacts.length} |\n`;
  md += `| Modules | ${index.modules.length} |\n`;
  md += `| Screens | ${index.screens.length} |\n`;
  md += `| Routes | ${index.routes.length} |\n`;
  md += `| OpenAPI operations | ${index.openApiOperations.length} |\n`;
  md += `| Database tables | ${index.sqlObjects.tables.length} |\n`;
  md += `| Database indexes | ${index.sqlObjects.indexes.length} |\n`;
  md += `| Database triggers | ${index.sqlObjects.triggers.length} |\n`;
  md += `| Event names | ${index.events.length} |\n`;
  md += `| RBAC permission grants | ${index.rbacPermissions.length} |\n`;
  md += `| Test references | ${index.tests.length} |\n`;
  md += `| Backlog items | ${index.backlog.length} |\n`;
  md += `| Generated SPEC_GAP items | ${index.gaps.length} |\n\n`;

  md += '## Source Artifact Inventory\n\n';
  md += '| Artifact | Present | Bytes | SHA-256 |\n|---|---:|---:|---|\n';
  for (const artifact of index.artifacts) {
    md += `| ${mdEscape(artifact.path)} | ${artifact.exists ? 'yes' : 'no'} | ${artifact.size} | ${artifact.sha256 || ''} |\n`;
  }

  md += '\n## Markdown Source Headings\n\n';
  md += '### Pre-Visit Source Document\n\n';
  md += `- DOCX text extraction: ${index.previsitDocx.available ? 'available' : 'unavailable'}\n`;
  md += `- Word count: ${index.previsitDocx.words}\n`;
  md += `- Character count: ${index.previsitDocx.characters}\n`;
  if (index.previsitDocx.preview) md += `- Preview: ${mdEscape(index.previsitDocx.preview)}\n`;
  if (index.previsitDocx.reason) md += `- Extraction note: ${mdEscape(index.previsitDocx.reason)}\n`;
  md += '\n';

  md += '### Technical Specification\n\n';
  for (const heading of index.headings.technical.slice(0, 260)) {
    md += `- ${'  '.repeat(Math.max(0, heading.level - 1))}${mdEscape(heading.title)} (line ${heading.line})\n`;
  }
  md += '\n### Front-End Specification\n\n';
  for (const heading of index.headings.frontend.slice(0, 260)) {
    md += `- ${'  '.repeat(Math.max(0, heading.level - 1))}${mdEscape(heading.title)} (line ${heading.line})\n`;
  }
  md += '\n### Decisions\n\n';
  for (const heading of index.headings.decisions) {
    md += `- ${mdEscape(heading.file)}:${heading.line} ${mdEscape(heading.title)}\n`;
  }

  md += '\n## Modules\n\n';
  md += '| Module | Name | Domain | Requirements | API Paths | Events |\n|---|---|---|---:|---:|---:|\n';
  for (const module of index.modules) {
    md += `| ${mdEscape(module.moduleId)} | ${mdEscape(module.name)} | ${mdEscape(module.domain)} | ${module.requirements.length} | ${module.apis.length} | ${module.events.length} |\n`;
  }

  md += '\n## Module Traceability Counts\n\n';
  md += '| Module | Screens | Routes | OpenAPI Ops | Events | RBAC Grants | Tests | Backlog Items | AI Agents | FHIR Rows |\n|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|\n';
  for (const module of index.modules) {
    const moduleId = module.moduleId;
    md += `| ${mdEscape(moduleId)} | ${index.screens.filter((row) => row.moduleId === moduleId).length} | ${index.routes.filter((row) => row.moduleId === moduleId).length} | ${index.openApiOperations.filter((row) => row.moduleId === moduleId).length} | ${index.events.filter((row) => row.moduleId === moduleId).length} | ${index.rbacPermissions.filter((row) => row.moduleId === moduleId).length} | ${index.tests.filter((row) => row.moduleId === moduleId).length} | ${index.backlog.filter((row) => row.moduleId === moduleId).length} | ${index.agents.filter((row) => row.moduleId === moduleId).length} | ${index.fhir.filter((row) => row.moduleId === moduleId).length} |\n`;
  }

  md += '\n## Screens\n\n';
  md += '| Screen ID | Name | Module | Route | Archetype | API Deps | Events | Acceptance Criteria |\n|---|---|---|---|---|---:|---:|---:|\n';
  for (const screen of index.screens) {
    md += `| ${mdEscape(screen.screenId)} | ${mdEscape(screen.screenName)} | ${mdEscape(screen.moduleId)} | ${mdEscape(screen.route)} | ${mdEscape(screen.archetype)} | ${screen.apiDependencies.length} | ${screen.events.length} | ${screen.acceptanceCriteria.length} |\n`;
  }

  md += '\n## Routes\n\n';
  md += '| Route | Screen ID | Screen Name | Module | Archetype |\n|---|---|---|---|---|\n';
  for (const route of index.routes) {
    md += `| ${mdEscape(route.route)} | ${mdEscape(route.screenId)} | ${mdEscape(route.screenName)} | ${mdEscape(route.moduleId)} | ${mdEscape(route.archetype)} |\n`;
  }

  md += '\n## OpenAPI Operation IDs\n\n';
  md += '| Operation ID | Method | Path | Module | Authorized Roles | Summary |\n|---|---|---|---|---|---|\n';
  for (const operation of index.openApiOperations) {
    md += `| ${mdEscape(operation.operationId)} | ${mdEscape(operation.method)} | ${mdEscape(operation.path)} | ${mdEscape(operation.moduleId)} | ${mdEscape(operation.authorizedRoles)} | ${mdEscape(operation.summary)} |\n`;
  }

  md += '\n## Database Objects\n\n';
  md += '### Schemas, Extensions, Functions\n\n';
  md += `- Extensions: ${index.sqlObjects.extensions.map(mdEscape).join(', ') || 'none parsed'}\n`;
  md += `- Schemas: ${index.sqlObjects.schemas.map(mdEscape).join(', ') || 'none parsed'}\n`;
  md += `- Functions: ${index.sqlObjects.functions.map(mdEscape).join(', ') || 'none parsed'}\n\n`;
  md += '### Tables\n\n';
  md += '| Table | Columns | Foreign Key References |\n|---|---:|---|\n';
  for (const table of index.sqlObjects.tables) {
    md += `| ${mdEscape(table.name)} | ${table.columns.length} | ${mdEscape(table.references.map((ref) => `${ref.column}->${ref.table}.${ref.referencedColumn}`).join(', '))} |\n`;
  }
  md += '\n### Indexes\n\n';
  md += '| Index | Table | Columns |\n|---|---|---|\n';
  for (const indexRow of index.sqlObjects.indexes) {
    md += `| ${mdEscape(indexRow.name)} | ${mdEscape(indexRow.table)} | ${mdEscape(indexRow.columns.join(', '))} |\n`;
  }
  md += '\n### Triggers\n\n';
  md += '| Trigger | Table |\n|---|---|\n';
  for (const trigger of index.sqlObjects.triggers) {
    md += `| ${mdEscape(trigger.name)} | ${mdEscape(trigger.table)} |\n`;
  }

  md += '\n## Event Names\n\n';
  md += '| Event | Module | Version | Producers | Consumers | Contract Status |\n|---|---|---|---|---|---|\n';
  for (const event of index.events) {
    md += `| ${mdEscape(event.eventName)} | ${mdEscape(event.moduleId)} | ${mdEscape(event.schemaVersion)} | ${mdEscape(event.producers.join(', '))} | ${mdEscape(event.consumers.join(', '))} | ${mdEscape(event.contractStatus)} |\n`;
  }

  md += '\n## RBAC Permissions\n\n';
  md += `Permission columns: ${index.rbacPermissionColumns.map((permission) => `\`${permission}\``).join(', ')}\n\n`;
  md += '| Role | Module | Granted Permissions | Rule |\n|---|---|---|---|\n';
  for (const row of index.rbacRows) {
    const grants = index.rbacPermissionColumns.filter((permission) => row[permission]?.toLowerCase() === 'yes');
    md += `| ${mdEscape(row.role)} | ${mdEscape(row.module)} | ${mdEscape(grants.join(', '))} | ${mdEscape(row.v6_1_rule)} |\n`;
  }

  md += '\n## Test References\n\n';
  md += '| Test Ref | Module | Family | Objective | Acceptance |\n|---|---|---|---|---|\n';
  for (const test of index.tests) {
    md += `| ${mdEscape(test.testRef)} | ${mdEscape(test.moduleId)} | ${mdEscape(test.family)} | ${mdEscape(test.objective)} | ${mdEscape(firstSentence(test.acceptance))} |\n`;
  }

  md += '\n## Backlog Items\n\n';
  md += '| Backlog ID | Module | Title | Stories | Acceptance Items |\n|---|---|---|---:|---:|\n';
  for (const item of index.backlog) {
    md += `| ${mdEscape(item.backlogId)} | ${mdEscape(item.moduleId)} | ${mdEscape(item.title)} | ${item.stories.length} | ${item.acceptance.length} |\n`;
  }

  md += '\n## AI Agent Registry\n\n';
  md += '| Agent / Model | Module | Review Required | Source Links Required | Writeback Policy |\n|---|---|---:|---:|---|\n';
  for (const agent of index.agents) {
    md += `| ${mdEscape(agent.agent)} | ${mdEscape(agent.moduleId)} | ${agent.reviewRequired === true ? 'yes' : 'no'} | ${agent.sourceLinksRequired === true ? 'yes' : 'no'} | ${mdEscape(agent.writebackPolicy)} |\n`;
  }

  md += '\n## FHIR / Integration Mapping\n\n';
  md += '| Module | Canonical Entities | FHIR Resources | HL7 v2 | X12 | Writeback Boundary |\n|---|---|---|---|---|---|\n';
  for (const mapping of index.fhir) {
    md += `| ${mdEscape(mapping.moduleId)} | ${mdEscape(mapping.entities.join(', '))} | ${mdEscape(mapping.fhirResources.join(', '))} | ${mdEscape(mapping.hl7v2.join(', '))} | ${mdEscape(mapping.x12.join(', '))} | ${mdEscape(mapping.writebackBoundary)} |\n`;
  }

  md += '\n## Component Registry\n\n';
  md += '| Component | Purpose | Props | Rules |\n|---|---|---:|---:|\n';
  for (const component of index.components) {
    md += `| ${mdEscape(component.name)} | ${mdEscape(component.purpose)} | ${component.props.length} | ${component.rules.length} |\n`;
  }

  md += '\n## Generated SPEC_GAP Summary\n\n';
  if (index.gaps.length === 0) {
    md += 'No automatic artifact gaps detected. This does not replace human review.\n';
  } else {
    md += '| ID | Area | Title | Severity |\n|---|---|---|---|\n';
    index.gaps.forEach((item, idx) => {
      md += `| SPEC_GAP-AUTO-${String(idx + 1).padStart(4, '0')} | ${mdEscape(item.area)} | ${mdEscape(item.title)} | ${mdEscape(item.severity)} |\n`;
    });
  }

  return md;
}

function buildOrder(index) {
  const moduleOrder = [
    ['M34', 'Keep the spec-indexer/build harness current before feature implementation.'],
    ['M00', 'Monorepo build/test scaffold and platform shell foundations.'],
    ['M01', 'Shared identity/RBAC/ABAC contracts before protected workflows.'],
    ['M03', 'Readiness Graph contracts and shared encounter state.'],
    ['M04', 'Work queue/event fabric contracts and deterministic task routing.'],
    ['M07', 'AURA PreVisit vertical slice using source-cataloged routes: M07-S01 Pre-Visit Command Center, M07-S02 Day-before scrub board, M07-S03 Huddle board, M07-S04 Readiness lock console, M07-S05 NP handoff builder, and Audit Log.'],
    ['M08', 'FrontDesk shell after PreVisit readiness inputs are traceable.'],
    ['M16', 'Rooming shell and final NP handoff support.'],
    ['M11', 'RevCycle shell with human-reviewed, compliant revenue readiness only.'],
    ['M13', 'QualityGuard shell for HEDIS/STARS/MIPS-visible readiness.'],
    ['M14', 'InfectionShield shell for room/equipment/PPE/direct-rooming safety workflows.'],
    ['M15', 'CareOps shell for TCM/CCM/APCM/RPM opportunity routing with human review.'],
    ['M02', 'Flow/RTLS mock adapter only; no live RTLS integration.'],
    ['M23', 'Copilot draft-only layer after deterministic workflows, RBAC, audit, and source attribution exist.'],
  ];

  let md = '';
  md += '# Recommended Build Order\n\n';
  md += `Generated: ${index.generationMarker}\n\n`;
  md += 'This order is derived from `AGENTS.md` first-build rules plus current source-of-truth artifact traceability. It is not a feature implementation plan.\n\n';
  md += '## Guardrails\n\n';
  md += '- Use synthetic data only until production-grade security and compliance are separately reviewed.\n';
  md += '- Do not implement live AI, live payer, live EHR, live PHI, live claims, or live RTLS integrations in the first build sequence.\n';
  md += '- Clinical, billing, coding, infection-control, privacy, compliance, revenue integrity, and high-risk financial actions must remain human-reviewed and auditable.\n';
  md += '- Any missing endpoint, permission, event, data field, workflow branch, or UI state remains a SPEC_GAP instead of an implementation assumption.\n\n';

  md += '## Sequence\n\n';
  md += '1. Spec indexer and generated source-of-truth map.\n';
  md += '2. Monorepo scaffold and CI/test harness.\n';
  md += '3. Shared contracts from OpenAPI, event catalog, RBAC, route map, screen catalog, data model, and test plan.\n';
  md += '4. Synthetic fixture model for the reference clinic: 4 NPs, 1 MA per NP, mostly 30-minute visits, supervising physician chart-review queue.\n';
  md += '5. AURA PreVisit vertical slice and adjacent shells in the module order below.\n\n';

  md += '## Module Implementation Order\n\n';
  md += '| Order | Module | Rationale | Traceability Snapshot |\n|---:|---|---|---|\n';
  moduleOrder.forEach(([moduleId, rationale], indexNumber) => {
    const screens = index.screens.filter((screen) => screen.moduleId === moduleId).length;
    const ops = index.openApiOperations.filter((operation) => operation.moduleId === moduleId).length;
    const events = index.events.filter((event) => event.moduleId === moduleId).length;
    const tests = index.tests.filter((test) => test.moduleId === moduleId).length;
    md += `| ${indexNumber + 1} | ${moduleId} | ${mdEscape(rationale)} | ${screens} screens, ${ops} operations, ${events} events, ${tests} tests |\n`;
  });

  md += '\n## Deferred Until Foundations Are Stable\n\n';
  md += '- Live EHR/PM, payer, claims, RTLS, SMS, device, and production identity integrations.\n';
  md += '- Autonomous diagnosis, final coding, final charges, final medical necessity, clinical orders, claim submission, care denial, and collections pressure.\n';
  md += '- Level 5/autopilot behavior except disabled scaffolding explicitly protected by feature flags and governance controls.\n\n';

  return md;
}

function buildSpecGaps(index) {
  let md = '';
  md += '# Generated SPEC_GAPS\n\n';
  md += `Generated: ${index.generationMarker}\n\n`;
  md += 'This file is generated by `tools/spec-indexer/src/index.mjs`. It captures machine-detectable source-of-truth gaps only. It does not authorize inferred product behavior.\n\n';

  if (index.gaps.length === 0) {
    md += 'No automatic artifact gaps detected. This does not replace deeper human/Codex review.\n';
    return md;
  }

  index.gaps.forEach((item, idx) => {
    const id = item.id || `SPEC_GAP-AUTO-${String(idx + 1).padStart(4, '0')}`;
    md += `## ${id}: ${item.title}\n\n`;
    md += `- Area/module: ${mdEscape(item.area)}\n`;
    md += `- Source artifact(s): ${item.sources.map((sourcePath) => `\`${sourcePath}\``).join(', ')}\n`;
    md += `- Missing or conflicting detail: ${mdEscape(item.detail)}\n`;
    md += '- Why Codex cannot decide: resolving this would require inventing or overriding an authoritative source-of-truth artifact.\n';
    md += `- Safe implementation fallback: ${mdEscape(item.fallback)}\n`;
    md += '- Recommended decision options: update the higher-priority artifact, update the lower-priority artifact, or explicitly mark the item out of scope.\n';
    md += `- Recommended option: ${mdEscape(item.recommendation)}\n`;
    md += `- Status: ${mdEscape(item.status)}\n\n`;
  });

  return md;
}

function writeOutputs(index) {
  fs.writeFileSync(GENERATED_FILES.specIndex, `${buildSpecIndex(index).trimEnd()}\n`);
  fs.writeFileSync(GENERATED_FILES.buildOrder, `${buildOrder(index).trimEnd()}\n`);
  fs.writeFileSync(GENERATED_FILES.specGaps, `${buildSpecGaps(index).trimEnd()}\n`);
}

const index = buildIndexes();
writeOutputs(index);

const summary = {
  sourceArtifacts: index.artifacts.length,
  missingRequiredArtifacts: index.artifacts.filter((artifact) => !artifact.exists).length,
  modules: index.modules.length,
  screens: index.screens.length,
  routes: index.routes.length,
  openapiOperations: index.openApiOperations.length,
  databaseTables: index.sqlObjects.tables.length,
  databaseIndexes: index.sqlObjects.indexes.length,
  databaseTriggers: index.sqlObjects.triggers.length,
  events: index.events.length,
  rbacPermissionGrants: index.rbacPermissions.length,
  tests: index.tests.length,
  backlogItems: index.backlog.length,
  generatedSpecGaps: index.gaps.length,
};

console.log(JSON.stringify(summary, null, 2));

if (process.argv.includes('--check') && index.criticalGaps.length > 0) {
  process.exitCode = 1;
}
