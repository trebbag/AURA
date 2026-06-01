import React from 'react';

import { StatusChip } from './status-chip.js';

export function HuddleIssueCard({ item, visit, planLabel, onDiscuss, onPlan, onAddToHandoff }) {
  return React.createElement(
    'article',
    {
      className: item.discussed ? 'aura-huddle-issue-card is-discussed' : 'aura-huddle-issue-card',
      'data-design-component': 'HuddleIssueCard'
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, visit?.timeLabel ?? 'Clinic day'),
      React.createElement(StatusChip, { tone: item.discussed ? 'green' : 'yellow' }, item.discussed ? 'Discussed' : 'Needs huddle')
    ),
    React.createElement('h2', null, item.label),
    React.createElement('p', null, visit ? `${visit.patientDisplayName} / ${visit.visitType}` : 'Synthetic clinic-day issue'),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, item.ownerLabel),
      React.createElement(StatusChip, null, item.impactLabel),
      planLabel ? React.createElement(StatusChip, { tone: 'green' }, planLabel) : null
    ),
    React.createElement(
      'div',
      { className: 'aura-inline-actions' },
      React.createElement('button', { type: 'button', onClick: onDiscuss, disabled: item.discussed }, item.discussed ? 'Discussed locally' : 'Mark discussed'),
      React.createElement('button', { type: 'button', onClick: () => onPlan('MA owner follows before rooming') }, 'Set same-day plan'),
      React.createElement('button', { type: 'button', onClick: onAddToHandoff }, 'Add to NP handoff')
    )
  );
}
