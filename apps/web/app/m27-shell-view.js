import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { virtualCareRuntimeRoutes } from '../src/virtualcare-shells.mjs';

export function M27ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'VirtualCare',
    runtimeRoutes: virtualCareRuntimeRoutes,
    shell,
    stateKey
  });
}
