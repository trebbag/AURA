import React from 'react';

export function DevTraceDrawer({ moduleId, screenId, route, sourceArtifacts = [], testRefs = [], disabledRuntimeFlags = [], buildPhase = 'Phase 1 Product UI Recovery' }) {
  return React.createElement(
    'details',
    {
      className: 'aura-dev-trace-drawer',
      'data-design-component': 'DevTraceDrawer',
      'data-dev-trace-drawer': 'true',
      'data-source-trace-primary': 'false'
    },
    React.createElement('summary', null, 'Source trace and implementation controls / Developer traceability'),
    React.createElement(
      'div',
      { className: 'aura-dev-trace-grid' },
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Route'),
        React.createElement('p', null, `${moduleId} / ${screenId}`),
        React.createElement('p', null, route)
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Source artifacts'),
        React.createElement(
          'ul',
          null,
          sourceArtifacts.map((artifact) => React.createElement('li', { key: artifact }, artifact))
        )
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Tests'),
        React.createElement(
          'ul',
          null,
          testRefs.map((testRef) => React.createElement('li', { key: testRef }, testRef))
        )
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Disabled-runtime flags'),
        React.createElement('p', null, buildPhase),
        React.createElement(
          'ul',
          null,
          disabledRuntimeFlags.map((flag) => React.createElement('li', { key: flag }, flag))
        )
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Synthetic mode'),
        React.createElement('p', null, 'Local in-memory demo state only. No live PHI, APIs, events, persistence, writeback, patient messaging, payer calls, RTLS ingestion, or AI execution.')
      )
    )
  );
}
