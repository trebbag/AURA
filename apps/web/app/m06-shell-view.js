import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { accessRuntimeRoutes } from '../src/access-shells.mjs';

export function M06ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Access',
    runtimeRoutes: accessRuntimeRoutes,
    shell,
    stateKey
  });
}

