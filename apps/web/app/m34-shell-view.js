import React from 'react';

import { M34DeveloperPlatformProductClient } from './m34-developer-platform-product-client.js';
import { developerPlatformRuntimeRoutes } from '../src/developer-platform-shells.mjs';

export function M34ShellView({ shell }) {
  return React.createElement(M34DeveloperPlatformProductClient, {
    runtimeRoutes: developerPlatformRuntimeRoutes,
    shell
  });
}
