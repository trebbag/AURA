import React from 'react';

import { M23CopilotDepthClient } from './remaining-module-m07-depth-client.js';
import { copilotRuntimeRoutes } from '../src/copilot-shells.mjs';

export function M23ShellView({ shell }) {
  return React.createElement(M23CopilotDepthClient, {
    runtimeRoutes: copilotRuntimeRoutes,
    shell
  });
}
