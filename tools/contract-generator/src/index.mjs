import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const specs = path.join(root, 'docs/specs/v6_1');
const frontend = path.join(root, 'docs/specs/frontend_v6_1');
const outputRoot = path.join(root, 'packages/contracts/src/generated');

const sourceFiles = {
  agents: 'AGENTS.md',
  manifest: 'docs/specs/v6_1/AURA_ClinicOS_v6_1_manifest.json',
  technicalSpec: 'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md',
  frontendSpec: 'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md',
  modules: 'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json',
  openapi: 'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml',
  sql: 'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql',
  events: 'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json',
  aiAgents: 'docs/specs/v6_1/AURA_ClinicOS_AI_Agent_Registry_v6_1.json',
  backlog: 'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
  rbac: 'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
  tests: 'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json',
  fhir: 'docs/specs/v6_1/AURA_ClinicOS_FHIR_Mapping_v6_1.json',
  screens: 'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
  components: 'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Component_Registry_v6_1.json',
  routes: 'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
  previsitSourceReadme: 'docs/source/previsit-operating-system/README.md',
  previsitSourceDocx: 'docs/source/previsit-operating-system/advanced_np_clinic_previsit_operations.docx',
  decisionLocks: 'docs/decisions/decision-locks.md',
  noLibertyRules: 'docs/decisions/no-liberty-rules.md',
};

const generatedGapsFile = 'docs/generated/SPEC_GAPS.md';

const outputs = {
  json: path.join(outputRoot, 'spec-contracts.json'),
  mjs: path.join(outputRoot, 'spec-contracts.mjs'),
  dts: path.join(outputRoot, 'spec-contracts.d.ts'),
};

function abs(relPath) {
  return path.join(root, relPath);
}

function read(file) {
  return fs.readFileSync(file, 'utf8');
}

function sourceContent(relPath) {
  const buffer = fs.readFileSync(abs(relPath));
  if (relPath.endsWith('.docx')) return buffer;
  return Buffer.from(buffer.toString('utf8').replace(/\r\n/g, '\n').replace(/\r/g, '\n'), 'utf8');
}

function readJson(relPath) {
  return JSON.parse(read(abs(relPath)));
}

function sha256(relPath) {
  return crypto.createHash('sha256').update(sourceContent(relPath)).digest('hex');
}

function normalizeModuleId(value) {
  const match = String(value ?? '').match(/\bM\d{2}\b/i);
  return match ? match[0].toUpperCase() : '';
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

function csvParse(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];

    if (inQuotes) {
      if (char === '"' && next === '"') {
        field += '"';
        index += 1;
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

function parseOpenApi(text) {
  const operations = [];
  const lines = text.split(/\r?\n/);
  let currentPath = '';
  let currentMethod = '';
  let summary = '';
  let authorizedRoles = '';
  let operationId = '';

  function flush() {
    if (!operationId) return;
    operations.push({
      operationId,
      method: currentMethod.toUpperCase(),
      path: currentPath,
      moduleId: normalizeModuleId(currentPath),
      authorizedRoles,
      summary,
    });
  }

  for (const line of lines) {
    const pathMatch = line.match(/^  (\/[^:]+):\s*$/);
    if (pathMatch) {
      flush();
      currentPath = pathMatch[1];
      currentMethod = '';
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

function parseSql(text) {
  const tables = [];
  const indexes = [];
  const triggers = [];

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

  for (const match of text.matchAll(/CREATE\s+INDEX\s+IF\s+NOT\s+EXISTS\s+([A-Za-z0-9_"]+)\s+ON\s+([A-Za-z0-9_".]+)\s*\(([^)]+)\)/gim)) {
    indexes.push({
      name: match[1].replaceAll('"', ''),
      table: match[2].replaceAll('"', ''),
      columns: match[3].split(',').map((column) => column.trim().replaceAll('"', '')),
    });
  }

  for (const match of text.matchAll(/CREATE\s+TRIGGER\s+([A-Za-z0-9_"]+)\s+[^;]*?\sON\s+([A-Za-z0-9_".]+)/gim)) {
    triggers.push({ name: match[1].replaceAll('"', ''), table: match[2].replaceAll('"', '') });
  }

  return { tables, indexes, triggers };
}

function unresolvedGeneratedGapCount() {
  const text = read(abs(generatedGapsFile));
  return [...text.matchAll(/^## SPEC_GAP-AUTO-/gm)].length;
}

function artifactInventory() {
  return Object.entries(sourceFiles).map(([key, relPath]) => {
    const content = sourceContent(relPath);
    return {
      key,
      path: relPath,
      bytes: content.byteLength,
      sha256: sha256(relPath),
    };
  });
}

function sourceContentFingerprint() {
  const hash = crypto.createHash('sha256');
  for (const relPath of Object.values(sourceFiles).sort()) {
    hash.update(relPath);
    hash.update('\0');
    hash.update(sourceContent(relPath));
    hash.update('\0');
  }
  return `source-content-sha256:${hash.digest('hex')}`;
}

function buildContracts() {
  const modules = toArray(readJson(sourceFiles.modules)).map((module) => ({
    moduleId: module.module_code,
    name: module.name,
    domain: module.domain,
    entities: module.entities ?? [],
    apiPaths: module.apis ?? [],
    eventNames: module.events ?? [],
    requirementIds: (module.normative_requirements ?? []).map((requirement) => requirement.id).filter(Boolean),
  }));

  const screens = toArray(readJson(sourceFiles.screens), 'screens').map((screen) => ({
    screenId: screen.screenId,
    moduleId: screen.moduleId,
    screenName: screen.screenName,
    route: screen.route,
    archetype: screen.archetype,
    apiDependencies: screen.apiDependencies ?? [],
    eventNames: screen.eventSubscriptionsOrEmissions ?? [],
    acceptanceCriteria: screen.acceptanceCriteria ?? [],
  }));

  const routes = toArray(readJson(sourceFiles.routes), 'routes').map((route) => ({
    route: route.route,
    screenId: route.screenId,
    moduleId: route.moduleId,
    screenName: route.screenName,
    archetype: route.archetype,
  }));

  const components = toArray(readJson(sourceFiles.components), 'components').map((component) => ({
    name: component.name,
    purpose: component.purpose,
    props: component.props ?? [],
    rules: component.frontend_rules ?? [],
  }));

  const events = toArray(readJson(sourceFiles.events)).map((event) => ({
    eventName: event.event_type,
    moduleId: event.module_code,
    schemaVersion: event.schema_version,
    requiredEnvelopeFields: event.envelope_required ?? [],
    producers: event.producers ?? [],
    consumers: event.consumers ?? [],
    contractStatus: event.contract_status,
  }));

  const aiAgents = toArray(readJson(sourceFiles.aiAgents)).map((agent) => ({
    moduleId: agent.module_id,
    agentOrModel: agent.agent_or_model,
    reviewRequired: agent.review_required === true,
    sourceLinksRequired: agent.source_links_required === true,
    writebackPolicy: agent.writeback_policy,
  }));

  const backlogItems = toArray(readJson(sourceFiles.backlog)).map((item) => ({
    backlogId: item.epic_id,
    moduleId: item.module_id,
    title: item.title,
    stories: item.stories ?? [],
    acceptance: item.acceptance ?? [],
  }));

  const testReferences = toArray(readJson(sourceFiles.tests), 'testCases').map((test) => ({
    testRef: test.caseName,
    moduleId: test.moduleId,
    testFamily: test.testFamily,
    objective: test.objective,
    fixtures: test.fixtures ?? [],
    acceptance: test.acceptance,
  }));

  const fhirMappings = toArray(readJson(sourceFiles.fhir)).map((mapping) => ({
    moduleId: mapping.module_code,
    canonicalEntities: mapping.canonical_entities ?? [],
    fhirResources: mapping.fhir_resources ?? [],
    hl7v2: mapping.hl7_v2 ?? [],
    x12: mapping.x12 ?? [],
    writebackBoundary: mapping.writeback_boundary,
  }));

  const rbacRows = csvParse(read(abs(sourceFiles.rbac)));
  const permissionColumns = rbacRows.length
    ? Object.keys(rbacRows[0]).filter((key) => !['role', 'module', 'v6_1_rule'].includes(key))
    : [];
  const rbacPermissions = rbacRows.map((row) => ({
    role: row.role,
    moduleId: row.module,
    grantedPermissions: permissionColumns.filter((permission) => row[permission]?.toLowerCase() === 'yes'),
    rule: row.v6_1_rule,
  }));

  const openapiOperations = parseOpenApi(read(path.join(specs, 'AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml')));
  const database = parseSql(read(path.join(specs, 'AURA_ClinicOS_Data_Model_v6_1.sql')));
  const generatedSpecGaps = unresolvedGeneratedGapCount();
  const rbacPermissionNames = [...new Set(rbacPermissions.flatMap((row) => row.grantedPermissions))].sort();

  return {
    contractName: 'AURA ClinicOS shared source-of-truth contracts',
    contractVersion: '0.1.0',
    generatedAt: sourceContentFingerprint(),
    safety: {
      syntheticDataOnly: true,
      productBehaviorImplemented: false,
      noAutonomousClinicalBillingCodingOrClaimActions: true,
      sourceOfTruthOnly: true,
    },
    sourceHealth: {
      generatedSpecGaps,
      canGenerateContracts: generatedSpecGaps === 0,
    },
    sourceArtifacts: artifactInventory(),
    identifiers: {
      moduleIds: modules.map((module) => module.moduleId),
      screenIds: screens.map((screen) => screen.screenId),
      routePaths: routes.map((route) => route.route),
      operationIds: openapiOperations.map((operation) => operation.operationId),
      eventNames: events.map((event) => event.eventName),
      rbacPermissionNames,
      databaseTableNames: database.tables.map((table) => table.name),
      testRefs: testReferences.map((test) => test.testRef),
      backlogIds: backlogItems.map((item) => item.backlogId),
    },
    modules,
    screens,
    routes,
    components,
    openapiOperations,
    database,
    events,
    rbacPermissions,
    testReferences,
    backlogItems,
    aiAgents,
    fhirMappings,
  };
}

function renderJson(contracts) {
  return `${JSON.stringify(contracts, null, 2)}\n`;
}

function renderMjs(contracts) {
  return `// Generated by tools/contract-generator/src/index.mjs. Do not edit by hand.\nexport const contracts = ${JSON.stringify(contracts, null, 2)};\n\nfunction mapBy(rows, key) {\n  return Object.freeze(Object.fromEntries(rows.map((row) => [row[key], row]).filter(([value]) => value)));\n}\n\nfunction groupBy(rows, key) {\n  const grouped = {};\n  for (const row of rows) {\n    const value = row[key];\n    if (!value) continue;\n    grouped[value] ??= [];\n    grouped[value].push(row);\n  }\n  for (const value of Object.values(grouped)) Object.freeze(value);\n  return Object.freeze(grouped);\n}\n\nexport const modules = contracts.modules;\nexport const screens = contracts.screens;\nexport const routes = contracts.routes;\nexport const operations = contracts.openapiOperations;\nexport const events = contracts.events;\nexport const rbacGrants = contracts.rbacPermissions;\nexport const testReferences = contracts.testReferences;\nexport const backlogItems = contracts.backlogItems;\n\nexport const modulesById = mapBy(modules, 'moduleId');\nexport const screensById = mapBy(screens, 'screenId');\nexport const routesByPath = mapBy(routes, 'route');\nexport const operationsById = mapBy(operations, 'operationId');\nexport const eventsByName = mapBy(events, 'eventName');\nexport const rbacGrantsByModule = groupBy(rbacGrants, 'moduleId');\nexport const testsByModule = groupBy(testReferences, 'moduleId');\nexport const backlogItemsByModule = groupBy(backlogItems, 'moduleId');\nexport const databaseTablesByName = mapBy(contracts.database.tables, 'name');\n\nexport const databaseObjects = Object.freeze({\n  ...contracts.database,\n  tablesByName: databaseTablesByName,\n  indexesByName: mapBy(contracts.database.indexes, 'name'),\n  triggersByName: mapBy(contracts.database.triggers, 'name'),\n});\n\nexport const contractMaps = Object.freeze({\n  modulesById,\n  screensById,\n  routesByPath,\n  operationsById,\n  eventsByName,\n  rbacGrantsByModule,\n  testsByModule,\n  backlogItemsByModule,\n  databaseTablesByName,\n});\n\nconst emptyArray = Object.freeze([]);\n\nexport function getModule(moduleId) {\n  return modulesById[moduleId];\n}\n\nexport function getScreen(screenId) {\n  return screensById[screenId];\n}\n\nexport function getRoute(routePath) {\n  return routesByPath[routePath];\n}\n\nexport function getOperation(operationId) {\n  return operationsById[operationId];\n}\n\nexport function getEvent(eventName) {\n  return eventsByName[eventName];\n}\n\nexport function getRbacGrantsForModule(moduleId) {\n  return rbacGrantsByModule[moduleId] ?? emptyArray;\n}\n\nexport function getTestsForModule(moduleId) {\n  return testsByModule[moduleId] ?? emptyArray;\n}\n\nexport default contracts;\n`;
}

function stringUnion(values, fallback = 'string') {
  const unique = [...new Set(values.filter(Boolean))].sort();
  if (unique.length === 0) return fallback;
  return unique.map((value) => JSON.stringify(value)).join(' | ');
}

function renderDts(contracts) {
  const moduleId = stringUnion(contracts.identifiers.moduleIds);
  const screenId = stringUnion(contracts.identifiers.screenIds);
  const routePath = stringUnion(contracts.identifiers.routePaths);
  const operationId = stringUnion(contracts.identifiers.operationIds);
  const eventName = stringUnion(contracts.identifiers.eventNames);
  const rbacPermissionName = stringUnion(contracts.identifiers.rbacPermissionNames);
  const databaseTableName = stringUnion(contracts.identifiers.databaseTableNames);
  const testRef = stringUnion(contracts.identifiers.testRefs);
  const backlogId = stringUnion(contracts.identifiers.backlogIds);

  return `// Generated by tools/contract-generator/src/index.mjs. Do not edit by hand.
export type ModuleId = ${moduleId};
export type ScreenId = ${screenId};
export type RoutePath = ${routePath};
export type OperationId = ${operationId};
export type EventName = ${eventName};
export type RbacPermissionName = ${rbacPermissionName};
export type DatabaseTableName = ${databaseTableName};
export type TestRef = ${testRef};
export type BacklogId = ${backlogId};

export interface SourceArtifactContract {
  key: string;
  path: string;
  bytes: number;
  sha256: string;
}

export interface ModuleContract {
  moduleId: ModuleId;
  name: string;
  domain: string;
  entities: string[];
  apiPaths: string[];
  eventNames: string[];
  requirementIds: string[];
}

export interface ScreenContract {
  screenId: ScreenId;
  moduleId: ModuleId;
  screenName: string;
  route: RoutePath;
  archetype: string;
  apiDependencies: string[];
  eventNames: string[];
  acceptanceCriteria: string[];
}

export interface RouteContract {
  route: RoutePath;
  screenId: ScreenId;
  moduleId: ModuleId;
  screenName: string;
  archetype: string;
}

export interface OpenApiOperationContract {
  operationId: OperationId;
  method: string;
  path: string;
  moduleId: ModuleId;
  authorizedRoles: string;
  summary: string;
}

export interface DatabaseTableContract {
  name: DatabaseTableName;
  columns: string[];
  references: Array<{ column: string; table: string; referencedColumn: string }>;
}

export interface DatabaseContract {
  tables: DatabaseTableContract[];
  indexes: Array<{ name: string; table: string; columns: string[] }>;
  triggers: Array<{ name: string; table: string }>;
}

export interface EventContract {
  eventName: EventName;
  moduleId: ModuleId;
  schemaVersion: string;
  requiredEnvelopeFields: string[];
  producers: string[];
  consumers: string[];
  contractStatus: string;
}

export interface RbacPermissionContract {
  role: string;
  moduleId: ModuleId;
  grantedPermissions: RbacPermissionName[];
  rule: string;
}

export interface ContractMaps {
  modulesById: Partial<Record<ModuleId, ModuleContract>>;
  screensById: Partial<Record<ScreenId, ScreenContract>>;
  routesByPath: Partial<Record<RoutePath, RouteContract>>;
  operationsById: Partial<Record<OperationId, OpenApiOperationContract>>;
  eventsByName: Partial<Record<EventName, EventContract>>;
  rbacGrantsByModule: Partial<Record<ModuleId, RbacPermissionContract[]>>;
  testsByModule: Partial<Record<ModuleId, Array<Record<string, unknown>>>>;
  backlogItemsByModule: Partial<Record<ModuleId, Array<Record<string, unknown>>>>;
  databaseTablesByName: Partial<Record<DatabaseTableName, DatabaseTableContract>>;
}

export interface DatabaseObjectsContract extends DatabaseContract {
  tablesByName: Partial<Record<DatabaseTableName, DatabaseTableContract>>;
  indexesByName: Record<string, { name: string; table: string; columns: string[] }>;
  triggersByName: Record<string, { name: string; table: string }>;
}

export interface AuraSpecContracts {
  contractName: string;
  contractVersion: string;
  generatedAt: string;
  safety: {
    syntheticDataOnly: boolean;
    productBehaviorImplemented: boolean;
    noAutonomousClinicalBillingCodingOrClaimActions: boolean;
    sourceOfTruthOnly: boolean;
  };
  sourceHealth: {
    generatedSpecGaps: number;
    canGenerateContracts: boolean;
  };
  sourceArtifacts: SourceArtifactContract[];
  identifiers: {
    moduleIds: ModuleId[];
    screenIds: ScreenId[];
    routePaths: RoutePath[];
    operationIds: OperationId[];
    eventNames: EventName[];
    rbacPermissionNames: RbacPermissionName[];
    databaseTableNames: DatabaseTableName[];
    testRefs: TestRef[];
    backlogIds: BacklogId[];
  };
  modules: readonly ModuleContract[];
  screens: readonly ScreenContract[];
  routes: readonly RouteContract[];
  components: Array<{ name: string; purpose: string; props: string[]; rules: string[] }>;
  openapiOperations: readonly OpenApiOperationContract[];
  database: DatabaseContract;
  events: readonly EventContract[];
  rbacPermissions: readonly RbacPermissionContract[];
  testReferences: ReadonlyArray<Record<string, unknown>>;
  backlogItems: ReadonlyArray<Record<string, unknown>>;
  aiAgents: Array<Record<string, unknown>>;
  fhirMappings: Array<Record<string, unknown>>;
}

export declare const contracts: AuraSpecContracts;
export declare const modules: readonly ModuleContract[];
export declare const screens: readonly ScreenContract[];
export declare const routes: readonly RouteContract[];
export declare const operations: readonly OpenApiOperationContract[];
export declare const events: readonly EventContract[];
export declare const rbacGrants: readonly RbacPermissionContract[];
export declare const databaseObjects: DatabaseObjectsContract;
export declare const testReferences: ReadonlyArray<Record<string, unknown>>;
export declare const backlogItems: ReadonlyArray<Record<string, unknown>>;
export declare const contractMaps: ContractMaps;
export declare const modulesById: ContractMaps['modulesById'];
export declare const screensById: ContractMaps['screensById'];
export declare const routesByPath: ContractMaps['routesByPath'];
export declare const operationsById: ContractMaps['operationsById'];
export declare const eventsByName: ContractMaps['eventsByName'];
export declare const rbacGrantsByModule: ContractMaps['rbacGrantsByModule'];
export declare const testsByModule: ContractMaps['testsByModule'];
export declare const databaseTablesByName: ContractMaps['databaseTablesByName'];
export declare function getModule(moduleId: ModuleId | string): ModuleContract | undefined;
export declare function getScreen(screenId: ScreenId | string): ScreenContract | undefined;
export declare function getRoute(routePath: RoutePath | string): RouteContract | undefined;
export declare function getOperation(operationId: OperationId | string): OpenApiOperationContract | undefined;
export declare function getEvent(eventName: EventName | string): EventContract | undefined;
export declare function getRbacGrantsForModule(moduleId: ModuleId | string): readonly RbacPermissionContract[];
export declare function getTestsForModule(moduleId: ModuleId | string): ReadonlyArray<Record<string, unknown>>;
export default contracts;
`;
}

function getOutputContent(contracts) {
  return {
    [outputs.json]: renderJson(contracts),
    [outputs.mjs]: renderMjs(contracts),
    [outputs.dts]: renderDts(contracts),
  };
}

function writeContracts(contentByFile) {
  fs.mkdirSync(outputRoot, { recursive: true });
  for (const [file, content] of Object.entries(contentByFile)) {
    fs.writeFileSync(file, content);
  }
}

function checkContracts(contentByFile) {
  const stale = [];
  for (const [file, expected] of Object.entries(contentByFile)) {
    if (!fs.existsSync(file)) {
      stale.push(`${path.relative(root, file)} is missing`);
      continue;
    }
    const actual = fs.readFileSync(file, 'utf8');
    if (actual !== expected) stale.push(`${path.relative(root, file)} is stale`);
  }
  return stale;
}

const contracts = buildContracts();
const contentByFile = getOutputContent(contracts);
const isCheck = process.argv.includes('--check');

if (contracts.sourceHealth.generatedSpecGaps > 0) {
  console.error(
    `Cannot generate shared contracts while ${contracts.sourceHealth.generatedSpecGaps} generated SPEC_GAP item(s) remain open.`,
  );
  process.exit(1);
}

if (isCheck) {
  const stale = checkContracts(contentByFile);
  if (stale.length > 0) {
    console.error(stale.join('\n'));
    process.exit(1);
  }
} else {
  writeContracts(contentByFile);
}

console.log(
  JSON.stringify(
    {
      modules: contracts.modules.length,
      screens: contracts.screens.length,
      routes: contracts.routes.length,
      openapiOperations: contracts.openapiOperations.length,
      databaseTables: contracts.database.tables.length,
      events: contracts.events.length,
      rbacPermissionRows: contracts.rbacPermissions.length,
      testReferences: contracts.testReferences.length,
      backlogItems: contracts.backlogItems.length,
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
    },
    null,
    2,
  ),
);
