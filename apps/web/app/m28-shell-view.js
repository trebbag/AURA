import React from 'react';

import { M28RulesStudioProductClient } from './m28-rules-studio-product-client.js';
import { rulesStudioRuntimeRoutes } from '../src/rules-studio-shells.mjs';

export function M28ShellView({ shell }) {
  return React.createElement(M28RulesStudioProductClient, {
    runtimeRoutes: rulesStudioRuntimeRoutes,
    shell
  });
}
