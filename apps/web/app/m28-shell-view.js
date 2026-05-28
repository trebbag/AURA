import React from 'react';

import { M28RulesStudioDepthClient } from './remaining-module-m07-depth-client.js';
import { rulesStudioRuntimeRoutes } from '../src/rules-studio-shells.mjs';

export function M28ShellView({ shell }) {
  return React.createElement(M28RulesStudioDepthClient, {
    runtimeRoutes: rulesStudioRuntimeRoutes,
    shell
  });
}
