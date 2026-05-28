'use client';

import { useMemo, useReducer } from 'react';

import { m08SyntheticFrontDeskScenario } from '../m08-synthetic-frontdesk-slice.mjs';

export const syntheticFrontDeskRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  persistsAuditRecords: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  sendsPatientMessages: false,
  callsPayerSystems: false,
  callsIdentitySystems: false,
  collectsPayment: false,
  verifiesIdentity: false,
  capturesConsent: false,
  completesCheckIn: false,
  performsAiExecution: false,
  productBehaviorImplemented: false
});

const readinessItems = Object.freeze([
  Object.freeze({ itemKey: 'identity', label: 'Identity readiness', ownerLabel: 'Registration Lead', dueLabel: 'At arrival', domainLabel: 'Identity' }),
  Object.freeze({ itemKey: 'consent', label: 'Consent and ROI source status', ownerLabel: 'Front Desk Lead', dueLabel: 'Before rooming', domainLabel: 'Consent' }),
  Object.freeze({ itemKey: 'eligibility', label: 'Eligibility exception label', ownerLabel: 'Financial Counselor', dueLabel: 'Before first clinical touch', domainLabel: 'Eligibility' }),
  Object.freeze({ itemKey: 'estimate', label: 'Estimate and assistance routing label', ownerLabel: 'Financial Counselor', dueLabel: 'Before checkout expectation', domainLabel: 'Revenue' }),
  Object.freeze({ itemKey: 'forms', label: 'Forms and HRA readiness', ownerLabel: 'Front Desk 2', dueLabel: 'Before rooming', domainLabel: 'Forms' }),
  Object.freeze({ itemKey: 'infection', label: 'Infection screen and rooming caveat', ownerLabel: 'Flow Captain', dueLabel: 'Before waiting-room hold', domainLabel: 'Safety' })
]);

export function buildSyntheticFrontDeskInitialState() {
  return {
    selectedVisitKey: m08SyntheticFrontDeskScenario.visitRows[0].visitKey,
    readinessFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'arrival',
    drawerOpen: true,
    arrivalLaneOverrides: {},
    reviewedItems: [],
    verifiedSections: [],
    exceptions: m08SyntheticFrontDeskScenario.visitRows
      .filter((visit) => visit.exceptionLabel !== 'no_exception_label')
      .map((visit, index) => ({
        exceptionKey: `frontdesk-exception-${index + 1}`,
        visitKey: visit.visitKey,
        label: visit.exceptionLabel,
        ownerLabel: visit.ownerLabel,
        discussed: false,
        planLabel: 'human review before action'
      })),
    scriptNotes: [],
    actionLog: ['Synthetic FrontDesk module opened']
  };
}

function visitReadinessColor(visit, overrides = {}) {
  const override = overrides[visit.visitKey];
  if (override) return override;
  if (visit.readinessLabel.includes('green')) return 'green';
  if (visit.readinessLabel.includes('yellow')) return 'yellow';
  if (visit.readinessLabel.includes('black')) return 'black';
  return 'red';
}

export function syntheticFrontDeskReducer(state, action) {
  if (action.type === 'select_visit') return { ...state, selectedVisitKey: action.visitKey, drawerOpen: true };
  if (action.type === 'set_readiness_filter') return { ...state, readinessFilter: action.readinessFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_arrival_lane') {
    return {
      ...state,
      arrivalLaneOverrides: { ...state.arrivalLaneOverrides, [action.visitKey]: action.lane },
      actionLog: [`Set synthetic arrival lane ${action.lane}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_item_reviewed') {
    const key = `${action.visitKey}:${action.itemKey}`;
    return {
      ...state,
      reviewedItems: [...new Set([...state.reviewedItems, key])],
      actionLog: [`Marked synthetic ${action.itemKey} reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      exceptions: state.exceptions.map((item) => (item.exceptionKey === action.exceptionKey ? { ...item, ownerLabel: action.ownerLabel } : item)),
      actionLog: [`Assigned synthetic owner ${action.ownerLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_exception') {
    const exception = {
      exceptionKey: `local-frontdesk-exception-${state.exceptions.length + 1}`,
      visitKey: action.visitKey,
      label: 'Local synthetic front-desk exception',
      ownerLabel: 'Front Desk Lead',
      discussed: false,
      planLabel: 'local review only'
    };
    return {
      ...state,
      exceptions: [exception, ...state.exceptions],
      actionLog: ['Added synthetic front-desk exception', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_exception_discussed') {
    return {
      ...state,
      exceptions: state.exceptions.map((item) => (item.exceptionKey === action.exceptionKey ? { ...item, discussed: true } : item)),
      actionLog: ['Marked synthetic exception discussed', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'set_exception_plan') {
    return {
      ...state,
      exceptions: state.exceptions.map((item) => (item.exceptionKey === action.exceptionKey ? { ...item, planLabel: action.planLabel } : item)),
      actionLog: [`Set synthetic exception plan ${action.planLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_script_note') {
    return {
      ...state,
      scriptNotes: [{ noteKey: `script-note-${state.scriptNotes.length + 1}`, visitKey: action.visitKey, label: action.label }, ...state.scriptNotes],
      actionLog: ['Added synthetic script note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_section_verified') {
    const key = `${action.visitKey}:${action.sectionKey}`;
    return {
      ...state,
      verifiedSections: [...new Set([...state.verifiedSections, key])],
      actionLog: [`Marked synthetic ${action.sectionKey} staff-verified`, ...state.actionLog].slice(0, 6)
    };
  }
  return state;
}

function buildReadinessRows(visit, state) {
  return readinessItems.map((item) => ({
    ...item,
    visitKey: visit.visitKey,
    reviewed: state.reviewedItems.includes(`${visit.visitKey}:${item.itemKey}`),
    valueLabel:
      item.itemKey === 'identity'
        ? visit.identityStatusLabel
        : item.itemKey === 'consent'
          ? visit.consentStatusLabel
          : item.itemKey === 'eligibility'
            ? visit.eligibilityStatusLabel
            : item.itemKey === 'estimate'
              ? visit.estimateStatusLabel
              : item.itemKey === 'infection'
                ? visit.infectionScreenLabel
                : visit.formsStatusLabel
  }));
}

export function deriveFrontDeskProductView(state) {
  const ownerOptions = ['all', ...new Set(m08SyntheticFrontDeskScenario.visitRows.map((visit) => visit.ownerLabel))];
  const visits = m08SyntheticFrontDeskScenario.visitRows
    .filter((visit) => {
      const color = visitReadinessColor(visit, state.arrivalLaneOverrides);
      const readinessMatches = state.readinessFilter === 'all' || state.readinessFilter === color;
      const ownerMatches = state.ownerFilter === 'all' || state.ownerFilter === visit.ownerLabel;
      return readinessMatches && ownerMatches;
    })
    .slice()
    .sort((left, right) => {
      if (state.sortMode === 'risk') {
        const order = { black: 0, red: 1, yellow: 2, green: 3 };
        return order[visitReadinessColor(left, state.arrivalLaneOverrides)] - order[visitReadinessColor(right, state.arrivalLaneOverrides)];
      }
      if (state.sortMode === 'exceptions') return Number(right.exceptionLabel !== 'no_exception_label') - Number(left.exceptionLabel !== 'no_exception_label');
      return left.arrivalWindowLabel.localeCompare(right.arrivalWindowLabel);
    });
  const selectedVisit = m08SyntheticFrontDeskScenario.visitRows.find((visit) => visit.visitKey === state.selectedVisitKey) ?? m08SyntheticFrontDeskScenario.visitRows[0];
  const selectedReadinessRows = buildReadinessRows(selectedVisit, state);
  const readinessDistribution = ['green', 'yellow', 'red', 'black'].map((color) => ({
    color,
    count: m08SyntheticFrontDeskScenario.visitRows.filter((visit) => visitReadinessColor(visit, state.arrivalLaneOverrides) === color).length
  }));

  return {
    scenario: m08SyntheticFrontDeskScenario,
    visits,
    allVisits: m08SyntheticFrontDeskScenario.visitRows,
    selectedVisit,
    selectedColor: visitReadinessColor(selectedVisit, state.arrivalLaneOverrides),
    selectedReadinessRows,
    ownerOptions,
    readinessOptions: ['all', 'green', 'yellow', 'red', 'black'],
    sortOptions: ['arrival', 'risk', 'exceptions'],
    readinessDistribution,
    exceptions: state.exceptions,
    selectedExceptions: state.exceptions.filter((item) => item.visitKey === selectedVisit.visitKey),
    scriptNotes: state.scriptNotes.filter((item) => item.visitKey === selectedVisit.visitKey),
    openExceptionCount: state.exceptions.filter((item) => !item.discussed).length,
    reviewedItemCount: state.reviewedItems.length,
    verifiedSectionCount: state.verifiedSections.length,
    actionLog: state.actionLog
  };
}

export function useSyntheticFrontDeskStore() {
  const [state, dispatch] = useReducer(syntheticFrontDeskReducer, undefined, buildSyntheticFrontDeskInitialState);
  const view = useMemo(() => deriveFrontDeskProductView(state), [state]);
  return { state, view, dispatch };
}
