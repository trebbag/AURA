import React from 'react';

import { M29ExcellenceProductClient } from './m29-excellence-product-client.js';
import { excellenceRuntimeRoutes } from '../src/excellence-shells.mjs';

export function M29ShellView({ shell }) {
  return React.createElement(M29ExcellenceProductClient, {
    runtimeRoutes: excellenceRuntimeRoutes,
    shell
  });
}
