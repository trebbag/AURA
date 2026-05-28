import React from 'react';

import { M05PanelProductClient } from './m05-panel-product-client.js';
import { panelRuntimeRoutes } from '../src/panel-shells.mjs';

export function M05ShellView({ shell, stateKey = 'ready' }) {
  void stateKey;
  return React.createElement(M05PanelProductClient, {
    runtimeRoutes: panelRuntimeRoutes,
    shell
  });
}
