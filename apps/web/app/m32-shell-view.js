import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { supervisionRuntimeRoutes } from '../src/supervision-shells.mjs';

export function M32ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Supervision',
    runtimeRoutes: supervisionRuntimeRoutes,
    shell,
    stateKey
  });
}
