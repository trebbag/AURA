import React from 'react';
import { notFound } from 'next/navigation';

import { M25ShellView } from '../../../m25-shell-view.js';
import {
  getIntegrateRouteShellBySlug,
  integrateRuntimeRoutes
} from '../../../../src/integrate-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return integrateRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getIntegrateRouteShellBySlug(screenSlug);

  return {
    title: shell ? [shell.screenId, shell.screenName].join(' ') : 'M25 Integrate Shell'
  };
}

export default async function M25IntegrateShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getIntegrateRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M25ShellView, { shell });
}
