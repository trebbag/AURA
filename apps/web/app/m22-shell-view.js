import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { intelligenceRuntimeRoutes } from '../src/intelligence-shells.mjs';

export function M22ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Intelligence',
    runtimeRoutes: intelligenceRuntimeRoutes,
    shell,
    stateKey
  });
}
