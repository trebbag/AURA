import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { integrateRuntimeRoutes } from '../src/integrate-shells.mjs';

export function M25ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Integrate',
    runtimeRoutes: integrateRuntimeRoutes,
    shell,
    stateKey
  });
}
