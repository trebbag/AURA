import React from 'react';

import {
  readinessGraphRuntimeRoutes,
  readinessGraphStateKeys
} from '../src/readiness-graph-shells.mjs';
import { M03ReadinessGraphVerticalSliceClient } from './m03-readiness-graph-vertical-slice-client.js';

function listItems(values, keyPrefix) {
  return values.map((value) => React.createElement('li', { key: `${keyPrefix}-${value}` }, value));
}

function shellChips(values, keyPrefix) {
  return values.map((value) => React.createElement('span', { className: 'shell-chip', key: `${keyPrefix}-${value}` }, value));
}

function sectionList(title, values, keyPrefix) {
  return React.createElement(
    'article',
    { className: 'shell-grid-panel' },
    React.createElement('h2', null, title),
    React.createElement('ul', { className: 'shell-list' }, listItems(values, keyPrefix))
  );
}

export function M03ShellView({ shell, stateKey = 'ready' }) {
  if (!readinessGraphStateKeys.includes(stateKey)) return React.createElement(M03ReadinessGraphVerticalSliceClient, { runtimeRoutes: readinessGraphRuntimeRoutes, shell });
  return React.createElement(M03ReadinessGraphVerticalSliceClient, { runtimeRoutes: readinessGraphRuntimeRoutes, shell });
}
