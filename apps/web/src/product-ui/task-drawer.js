import React from 'react';

import { StatusChip } from './status-chip.js';

export function TaskDrawer({ visit, tasks, owners, onCompleteTask, onAssignOwner, onAddHuddleItem, onAddHandoffItem }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'task-drawer-heading', 'data-design-component': 'TaskDrawer' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected patient detail'),
    React.createElement('h2', { id: 'task-drawer-heading' }, visit.patientDisplayName),
    React.createElement('p', null, `${visit.visitType} starts with staff-prepared context, not NP discovery.`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, visit.timeLabel),
      React.createElement(StatusChip, null, visit.npLabel),
      React.createElement(StatusChip, null, visit.maLabel)
    ),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic pre-visit tasks' },
      tasks.map((task) =>
        React.createElement(
          'article',
          { className: task.completed ? 'aura-task-item is-complete' : 'aura-task-item', key: task.taskKey, role: 'listitem' },
          React.createElement(
            'div',
            null,
            React.createElement('strong', null, task.taskLabel),
            React.createElement('span', null, `${task.domainLabel} / due ${task.dueLabel}`)
          ),
          React.createElement(
            'label',
            null,
            'Owner',
            React.createElement(
              'select',
              {
                value: task.ownerLabel,
                onChange: (event) => onAssignOwner(task.taskKey, event.target.value),
                'aria-label': `Assign owner for ${task.taskLabel}`
              },
              owners.map((owner) => React.createElement('option', { key: owner, value: owner }, owner))
            )
          ),
          React.createElement(
            'button',
            {
              type: 'button',
              onClick: () => onCompleteTask(task.taskKey),
              disabled: task.completed
            },
            task.completed ? 'Synthetic task complete' : 'Complete synthetic task'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-drawer-actions' },
      React.createElement('button', { type: 'button', onClick: () => onAddHuddleItem(visit.visitKey) }, 'Add synthetic huddle item'),
      React.createElement('button', { type: 'button', onClick: () => onAddHandoffItem(visit.visitKey) }, 'Add synthetic handoff item')
    )
  );
}
