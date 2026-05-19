import { M30ShellView } from '../app/m30-shell-view.js';
import {
  getPlaybookRouteShellBySlug,
  playbookRuntimeRoutes,
  validatePlaybookShellCatalog
} from './playbook-shells.mjs';
import { runStaticRuntimeShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticRuntimeShellSmoke({
  moduleId: 'M30',
  label: 'Primary Care Service Playbook',
  expectedSlugs: Object.freeze([
    "primary-care-service-playbook-home",
    "awv-ippe-playbook-builder",
    "tcm-playbook-command-view",
    "chronic-disease-follow-up-playbook",
    "procedure-vaccine-lab-service-guardrail-board"
  ]),
  expectedDisabledText: Object.freeze([
    "execute playbooks",
    "calculate billing readiness"
  ]),
  getRouteShellBySlug: getPlaybookRouteShellBySlug,
  runtimeRoutes: playbookRuntimeRoutes,
  validateShellCatalog: validatePlaybookShellCatalog,
  ViewComponent: M30ShellView
});
