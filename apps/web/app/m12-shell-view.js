import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { authRuntimeRoutes } from '../src/auth-shells.mjs';

export function M12ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Auth',
    runtimeRoutes: authRuntimeRoutes,
    shell,
    stateKey
  });
}

