import React from 'react';
import { notFound } from 'next/navigation';

import { M02ShellView } from '../../../m02-shell-view.js';
import {
  getFlowRtlsRouteShellBySlug,
  flowRtlsRuntimeRoutes
} from '../../../../src/flow-rtls-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return flowRtlsRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getFlowRtlsRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M02 Flow RTLS Shell'
  };
}

export default async function M02FlowRtlsShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getFlowRtlsRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M02ShellView, { shell });
}
