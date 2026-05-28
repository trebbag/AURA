import React from 'react';

import { M22IntelligenceProductClient } from './m22-intelligence-product-client.js';
import { intelligenceRuntimeRoutes } from '../src/intelligence-shells.mjs';

export function M22ShellView({ shell }) {
  return React.createElement(M22IntelligenceProductClient, {
    runtimeRoutes: intelligenceRuntimeRoutes,
    shell
  });
}
