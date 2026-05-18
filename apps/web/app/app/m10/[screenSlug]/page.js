import React from 'react';
import { notFound } from 'next/navigation';

import { M10ShellView } from '../../../m10-shell-view.js';
import {
  getMedicationSentinelRouteShellBySlug,
  medicationSentinelRuntimeRoutes
} from '../../../../src/medication-sentinel-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return medicationSentinelRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getMedicationSentinelRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M10 Medication Sentinel Shell'
  };
}

export default async function M10MedicationSentinelShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getMedicationSentinelRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M10ShellView, { shell });
}

