import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { specialtyPackRuntimeRoutes } from '../src/specialty-pack-shells.mjs';

export function M31ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Specialty Pack',
    runtimeRoutes: specialtyPackRuntimeRoutes,
    shell,
    stateKey
  });
}
