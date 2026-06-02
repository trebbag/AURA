import React from 'react';

import { ReadinessBadge } from './readiness-badge.js';
import { StatusChip } from './status-chip.js';

export function PatientVisitCard({ visit, score, selected, onSelect }) {
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${score.color}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      'aria-label': `Select ${visit.patientDisplayName} ${visit.visitType} visit at ${visit.timeLabel}. Readiness ${score.label}.`,
      'data-design-component': 'PatientVisitCard',
      'data-selected': selected ? 'true' : 'false',
      onClick: () => onSelect(visit.visitKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, visit.timeLabel),
      React.createElement(ReadinessBadge, { color: score.color, label: score.label })
    ),
    React.createElement('h2', null, visit.patientDisplayName),
    React.createElement('p', null, `${visit.visitType} / ${visit.durationLabel}`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, visit.npLabel),
      React.createElement(StatusChip, null, visit.maLabel),
      React.createElement(StatusChip, null, visit.payerFocus),
      React.createElement(StatusChip, null, visit.supervisionLabel)
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Payer/auth'), React.createElement('dd', null, visit.payerAuthStatus)),
      React.createElement('div', null, React.createElement('dt', null, 'Records'), React.createElement('dd', null, visit.recordsStatus)),
      React.createElement('div', null, React.createElement('dt', null, 'Quality'), React.createElement('dd', null, visit.qualityStatus)),
      React.createElement('div', null, React.createElement('dt', null, 'Care mgmt'), React.createElement('dd', null, visit.careManagementStatus))
    ),
    React.createElement('footer', null, `${score.score} readiness / ${visit.openTaskCount} open tasks`)
  );
}
