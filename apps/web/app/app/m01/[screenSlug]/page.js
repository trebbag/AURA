import React from 'react';
import { notFound } from 'next/navigation';

import { M01ShellView } from '../../../m01-shell-view.js';
import {
  getTrustRouteShellBySlug,
  trustRuntimeRoutes
} from '../../../../src/trust-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return trustRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getTrustRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M01 Trust Shell'
  };
}

export default async function M01TrustShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getTrustRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M01ShellView, { shell });
}
