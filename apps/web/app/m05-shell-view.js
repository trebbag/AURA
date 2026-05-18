import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { panelRuntimeRoutes } from '../src/panel-shells.mjs';

export function M05ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Panel',
    runtimeRoutes: panelRuntimeRoutes,
    shell,
    stateKey
  });
}

