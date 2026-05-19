import React from 'react';
import { notFound } from 'next/navigation';

import { M24ShellView } from '../../../m24-shell-view.js';
import {
  getGovernRouteShellBySlug,
  governRuntimeRoutes
} from '../../../../src/govern-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return governRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getGovernRouteShellBySlug(screenSlug);

  return {
    title: shell ? [shell.screenId, shell.screenName].join(' ') : 'M24 Govern Shell'
  };
}

export default async function M24GovernShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getGovernRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M24ShellView, { shell });
}
