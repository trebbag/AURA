import React from 'react';

import {
  revCycleRuntimeRoutes
} from '../src/revcycle-shells.mjs';
import { M11RevCycleProductClient } from './m11-revcycle-product-client.js';

export function M11ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(M11RevCycleProductClient, {
    runtimeRoutes: revCycleRuntimeRoutes,
    shell,
    stateKey
  });
}
