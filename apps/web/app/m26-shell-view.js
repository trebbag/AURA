import React from 'react';

import { M26DataProductClient } from './m26-data-product-client.js';
import { dataRuntimeRoutes } from '../src/data-shells.mjs';

export function M26ShellView({ shell }) {
  return React.createElement(M26DataProductClient, {
    runtimeRoutes: dataRuntimeRoutes,
    shell
  });
}
