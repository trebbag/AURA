import React from 'react';

export default function NotFound() {
  return React.createElement(
    'main',
    { className: 'shell-main', 'aria-label': 'AURA route not found' },
    React.createElement(
      'section',
      { className: 'shell-header' },
      React.createElement('p', { className: 'shell-trace' }, 'AURA ClinicOS / Route not found'),
      React.createElement('h1', null, 'No Source-Traceable Shell'),
      React.createElement('p', null, 'This runtime scaffold only renders M07 PreVisit routes present in the source catalog.'),
      React.createElement('p', null, React.createElement('a', { href: '/' }, 'Return to scaffold home'))
    )
  );
}
