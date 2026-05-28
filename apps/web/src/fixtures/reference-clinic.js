export const referenceClinic = Object.freeze({
  siteLabel: 'Reference Site 01',
  sessionLabel: 'Tomorrow clinic day',
  dateLabel: 'Synthetic clinic day',
  payerEmphasis: 'Medicare Advantage / value-based primary care',
  schedulePattern: 'Mostly 30-minute visits',
  governanceLabel: 'NP-led primary care with medical director governance',
  pods: Object.freeze([
    Object.freeze({ npLabel: 'Owner NP', maLabel: 'MA Pod 1', supervisionLabel: 'autonomous owner NP' }),
    Object.freeze({ npLabel: 'Supervised NP 1', maLabel: 'MA Pod 2', supervisionLabel: 'collaborating physician chart review' }),
    Object.freeze({ npLabel: 'Supervised NP 2', maLabel: 'MA Pod 3', supervisionLabel: 'collaborating physician chart review' }),
    Object.freeze({ npLabel: 'Supervised NP 3', maLabel: 'MA Pod 4', supervisionLabel: 'collaborating physician chart review' })
  ])
});

export const referenceClinicOwnerLabels = Object.freeze(referenceClinic.pods.flatMap((pod) => [pod.maLabel, pod.npLabel]));
