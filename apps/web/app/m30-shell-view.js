import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { playbookRuntimeRoutes } from '../src/playbook-shells.mjs';

export function M30ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Primary Care Service Playbook',
    runtimeRoutes: playbookRuntimeRoutes,
    shell,
    stateKey
  });
}
