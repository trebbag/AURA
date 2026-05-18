import React from 'react';
import { notFound } from 'next/navigation';

import { M18ShellView } from '../../../m18-shell-view.js';
import {
  getPatientConciergeRouteShellBySlug,
  patientConciergeRuntimeRoutes
} from '../../../../src/patient-concierge-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return patientConciergeRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getPatientConciergeRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M18 Patient Concierge Shell'
  };
}

export default async function M18PatientConciergeShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getPatientConciergeRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M18ShellView, { shell });
}

