import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { dataRuntimeRoutes } from '../src/data-shells.mjs';

export function M26ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Data',
    runtimeRoutes: dataRuntimeRoutes,
    shell,
    stateKey
  });
}
