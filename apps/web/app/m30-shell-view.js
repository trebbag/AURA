import React from 'react';

import { M30PlaybookDepthClient } from './remaining-module-m07-depth-client.js';
import { playbookRuntimeRoutes } from '../src/playbook-shells.mjs';

export function M30ShellView({ shell }) {
  return React.createElement(M30PlaybookDepthClient, {
    runtimeRoutes: playbookRuntimeRoutes,
    shell
  });
}
