import React from 'react';

import { M34DeveloperPlatformDepthClient } from './remaining-module-m07-depth-client.js';
import { developerPlatformRuntimeRoutes } from '../src/developer-platform-shells.mjs';

export function M34ShellView({ shell }) {
  return React.createElement(M34DeveloperPlatformDepthClient, {
    runtimeRoutes: developerPlatformRuntimeRoutes,
    shell
  });
}
