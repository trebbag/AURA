import React from 'react';

import { M29ExcellenceDepthClient } from './remaining-module-m07-depth-client.js';
import { excellenceRuntimeRoutes } from '../src/excellence-shells.mjs';

export function M29ShellView({ shell }) {
  return React.createElement(M29ExcellenceDepthClient, {
    runtimeRoutes: excellenceRuntimeRoutes,
    shell
  });
}
