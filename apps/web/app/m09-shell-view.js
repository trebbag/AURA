import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { recordsRuntimeRoutes } from '../src/records-shells.mjs';

export function M09ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Records',
    runtimeRoutes: recordsRuntimeRoutes,
    shell,
    stateKey
  });
}

