import React from 'react';

import { M30PlaybookProductClient } from './m30-playbook-product-client.js';
import { playbookRuntimeRoutes } from '../src/playbook-shells.mjs';

export function M30ShellView({ shell }) {
  return React.createElement(M30PlaybookProductClient, {
    runtimeRoutes: playbookRuntimeRoutes,
    shell
  });
}
