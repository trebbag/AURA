import React from 'react';
import { notFound } from 'next/navigation';

import { M27ShellView } from '../../../m27-shell-view.js';
import {
  getVirtualCareRouteShellBySlug,
  virtualCareRuntimeRoutes
} from '../../../../src/virtualcare-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return virtualCareRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getVirtualCareRouteShellBySlug(screenSlug);

  return {
    title: shell ? [shell.screenId, shell.screenName].join(' ') : 'M27 VirtualCare Shell'
  };
}

export default async function M27VirtualCareShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getVirtualCareRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M27ShellView, { shell });
}
