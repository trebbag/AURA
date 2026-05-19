import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { valueBasedRuntimeRoutes } from '../src/value-based-shells.mjs';

export function M33ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Value-Based Contract',
    runtimeRoutes: valueBasedRuntimeRoutes,
    shell,
    stateKey
  });
}
