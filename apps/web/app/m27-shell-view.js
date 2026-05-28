import React from 'react';

import { M27VirtualCareProductClient } from './m27-virtual-care-product-client.js';
import { virtualCareRuntimeRoutes } from '../src/virtualcare-shells.mjs';

export function M27ShellView({ shell }) {
  return React.createElement(M27VirtualCareProductClient, {
    runtimeRoutes: virtualCareRuntimeRoutes,
    shell
  });
}
