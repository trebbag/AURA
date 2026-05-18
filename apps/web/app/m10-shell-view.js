import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { medicationSentinelRuntimeRoutes } from '../src/medication-sentinel-shells.mjs';

export function M10ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Medication Sentinel',
    runtimeRoutes: medicationSentinelRuntimeRoutes,
    shell,
    stateKey
  });
}

