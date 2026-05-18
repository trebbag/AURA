import React from 'react';
import { notFound } from 'next/navigation';

import { M17ShellView } from '../../../m17-shell-view.js';
import {
  getNpCockpitRouteShellBySlug,
  npCockpitRuntimeRoutes
} from '../../../../src/np-cockpit-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return npCockpitRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getNpCockpitRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M17 NP Cockpit Shell'
  };
}

export default async function M17NpCockpitShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getNpCockpitRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M17ShellView, { shell });
}

