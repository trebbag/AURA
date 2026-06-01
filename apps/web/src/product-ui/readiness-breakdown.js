import React from 'react';

export function ReadinessBreakdown({ score }) {
  return React.createElement(
    'section',
    { className: 'aura-readiness-breakdown', 'aria-labelledby': 'readiness-breakdown-heading', 'data-design-component': 'ReadinessBreakdown' },
    React.createElement('h2', { id: 'readiness-breakdown-heading' }, 'Readiness score breakdown'),
    React.createElement(
      'div',
      { className: 'aura-readiness-domain-list' },
      score.domains.map((domain) =>
        React.createElement(
          'article',
          { className: `aura-readiness-domain aura-readiness-border-${domain.color}`, key: domain.domainKey },
          React.createElement('div', null, React.createElement('strong', null, domain.label), React.createElement('span', null, domain.detail)),
          React.createElement('meter', { min: 0, max: 100, value: domain.score, 'aria-label': `${domain.label} score ${domain.score}` }),
          React.createElement('em', null, `${domain.score}`)
        )
      )
    )
  );
}
