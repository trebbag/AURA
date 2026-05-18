import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { commandCenterRuntimeRoutes } from '../src/command-center-shells.mjs';

export function M19ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Command Center',
    runtimeRoutes: commandCenterRuntimeRoutes,
    shell,
    stateKey
  });
}

