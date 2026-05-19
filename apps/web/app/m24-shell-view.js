import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { governRuntimeRoutes } from '../src/govern-shells.mjs';

export function M24ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Govern',
    runtimeRoutes: governRuntimeRoutes,
    shell,
    stateKey
  });
}
