import React from 'react';

import { M24GovernDepthClient } from './remaining-module-m07-depth-client.js';
import { governRuntimeRoutes } from '../src/govern-shells.mjs';

export function M24ShellView({ shell }) {
  return React.createElement(M24GovernDepthClient, {
    runtimeRoutes: governRuntimeRoutes,
    shell
  });
}
