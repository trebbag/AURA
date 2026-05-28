import React from 'react';

export function AuraProductShell({ title, subtitle, eyebrow = 'M07 AURA PreVisit', contextItems = [], children, trace }) {
  return React.createElement(
    'div',
    { className: 'aura-product-shell', 'data-product-surface': 'aura-clinicos' },
    React.createElement(
      'header',
      { className: 'aura-product-topbar' },
      React.createElement(
        'div',
        { className: 'aura-product-brand' },
        React.createElement('strong', null, 'AURA ClinicOS'),
        React.createElement('span', null, 'Clinic-day operating system')
      ),
      React.createElement(
        'nav',
        { className: 'aura-product-context', 'aria-label': 'Clinic context' },
        contextItems.map((item) => React.createElement('span', { key: item }, item))
      )
    ),
    React.createElement(
      'main',
      { className: 'aura-product-main', 'aria-labelledby': 'aura-product-page-title' },
      React.createElement(
        'section',
        { className: 'aura-product-hero' },
        React.createElement('p', { className: 'aura-product-eyebrow' }, eyebrow),
        React.createElement('h1', { id: 'aura-product-page-title' }, title),
        React.createElement('p', null, subtitle)
      ),
      children,
      trace
    )
  );
}
