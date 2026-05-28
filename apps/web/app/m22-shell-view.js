import React from 'react';

import { M22IntelligenceDepthClient } from './remaining-module-m07-depth-client.js';
import { intelligenceRuntimeRoutes } from '../src/intelligence-shells.mjs';

export function M22ShellView({ shell }) {
  return React.createElement(M22IntelligenceDepthClient, {
    runtimeRoutes: intelligenceRuntimeRoutes,
    shell
  });
}
