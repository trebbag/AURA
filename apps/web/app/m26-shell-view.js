import React from 'react';

import { M26DataDepthClient } from './remaining-module-m07-depth-client.js';
import { dataRuntimeRoutes } from '../src/data-shells.mjs';

export function M26ShellView({ shell }) {
  return React.createElement(M26DataDepthClient, {
    runtimeRoutes: dataRuntimeRoutes,
    shell
  });
}
