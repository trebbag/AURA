import React from 'react';

import { M33ValueBasedDepthClient } from './remaining-module-m07-depth-client.js';
import { valueBasedRuntimeRoutes } from '../src/value-based-shells.mjs';

export function M33ShellView({ shell }) {
  return React.createElement(M33ValueBasedDepthClient, {
    runtimeRoutes: valueBasedRuntimeRoutes,
    shell
  });
}
