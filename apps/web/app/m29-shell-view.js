import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { excellenceRuntimeRoutes } from '../src/excellence-shells.mjs';

export function M29ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Excellence',
    runtimeRoutes: excellenceRuntimeRoutes,
    shell,
    stateKey
  });
}
