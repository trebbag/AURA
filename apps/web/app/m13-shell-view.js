import React from 'react';

import {
  qualityGuardRuntimeRoutes
} from '../src/qualityguard-shells.mjs';
import { M13QualityGuardProductClient } from './m13-qualityguard-product-client.js';

export function M13ShellView({ shell, stateKey = 'ready' }) {
  void stateKey;
  return React.createElement(M13QualityGuardProductClient, {
    runtimeRoutes: qualityGuardRuntimeRoutes,
    shell
  });
}
