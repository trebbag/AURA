import { M09ShellView } from '../app/m09-shell-view.js';
import {
  getRecordsRouteShellBySlug,
  recordsRuntimeRoutes,
  validateRecordsShellCatalog
} from './records-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M09',
  label: 'Records',
  expectedSlugs: Object.freeze([
    'records-retrieval-workbench',
    'adt-event-feed',
    'outside-document-summarizer',
    'missing-data-queue',
    'source-provenance-viewer'
  ]),
  expectedDisabledText: Object.freeze(['adt.received', 'record.received', 'Do not request external records']),
  getRouteShellBySlug: getRecordsRouteShellBySlug,
  runtimeRoutes: recordsRuntimeRoutes,
  validateShellCatalog: validateRecordsShellCatalog,
  ViewComponent: M09ShellView
});

