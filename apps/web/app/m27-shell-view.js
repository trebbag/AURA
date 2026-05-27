import React from 'react';

import { M27VirtualCareDepthClient } from './remaining-module-m07-depth-client.js';
import { virtualCareRuntimeRoutes } from '../src/virtualcare-shells.mjs';

export function M27ShellView({ shell }) {
  return React.createElement(M27VirtualCareDepthClient, {
    runtimeRoutes: virtualCareRuntimeRoutes,
    shell
  });
}
