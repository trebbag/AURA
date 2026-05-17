import React from 'react';
import { notFound } from 'next/navigation';

import { M13ShellView } from '../../../m13-shell-view.js';
import {
  getQualityGuardRouteShellBySlug,
  qualityGuardRuntimeRoutes
} from '../../../../src/qualityguard-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return qualityGuardRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getQualityGuardRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M13 QualityGuard Shell'
  };
}

export default async function M13QualityGuardShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getQualityGuardRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M13ShellView, { shell });
}
