import React from 'react';

import { M33ValueStudioProductClient } from './m33-value-studio-product-client.js';
import { valueBasedRuntimeRoutes } from '../src/value-based-shells.mjs';

export function M33ShellView({ shell }) {
  return React.createElement(M33ValueStudioProductClient, {
    runtimeRoutes: valueBasedRuntimeRoutes,
    shell
  });
}
