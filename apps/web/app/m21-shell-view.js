import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { chargeIntegrityRuntimeRoutes } from '../src/charge-integrity-shells.mjs';

export function M21ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Charge Integrity',
    runtimeRoutes: chargeIntegrityRuntimeRoutes,
    shell,
    stateKey
  });
}

