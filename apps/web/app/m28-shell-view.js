import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { rulesStudioRuntimeRoutes } from '../src/rules-studio-shells.mjs';

export function M28ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Rules Studio',
    runtimeRoutes: rulesStudioRuntimeRoutes,
    shell,
    stateKey
  });
}
