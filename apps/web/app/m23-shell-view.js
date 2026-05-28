import React from 'react';

import { M23CopilotProductClient } from './m23-copilot-product-client.js';
import { copilotRuntimeRoutes } from '../src/copilot-shells.mjs';

export function M23ShellView({ shell }) {
  return React.createElement(M23CopilotProductClient, {
    runtimeRoutes: copilotRuntimeRoutes,
    shell
  });
}
