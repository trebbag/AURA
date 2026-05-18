import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { npCockpitRuntimeRoutes } from '../src/np-cockpit-shells.mjs';

export function M17ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'NP Cockpit',
    runtimeRoutes: npCockpitRuntimeRoutes,
    shell,
    stateKey
  });
}

