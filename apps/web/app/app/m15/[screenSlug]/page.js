import React from 'react';
import { notFound } from 'next/navigation';

import { M15ShellView } from '../../../m15-shell-view.js';
import {
  getCareOpsRouteShellBySlug,
  careOpsRuntimeRoutes
} from '../../../../src/careops-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return careOpsRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getCareOpsRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M15 CareOps Shell'
  };
}

export default async function M15CareOpsShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getCareOpsRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M15ShellView, { shell });
}
