import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { securityOpsRuntimeRoutes } from '../src/security-ops-shells.mjs';

export function M35ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Security Operations',
    runtimeRoutes: securityOpsRuntimeRoutes,
    shell,
    stateKey
  });
}
