import React from 'react';
import { notFound } from 'next/navigation';

import { M03ShellView } from '../../../m03-shell-view.js';
import {
  getReadinessGraphRouteShellBySlug,
  readinessGraphRuntimeRoutes
} from '../../../../src/readiness-graph-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return readinessGraphRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getReadinessGraphRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M03 Readiness Graph Shell'
  };
}

export default async function M03ReadinessGraphShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getReadinessGraphRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M03ShellView, { shell });
}
