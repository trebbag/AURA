import React from 'react';
import { notFound } from 'next/navigation';

import { M34ShellView } from '../../../m34-shell-view.js';
import {
  developerPlatformRuntimeRoutes,
  getDeveloperPlatformRouteShellBySlug
} from '../../../../src/developer-platform-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return developerPlatformRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getDeveloperPlatformRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M34 Developer Platform Shell'
  };
}

export default async function M34DeveloperPlatformShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getDeveloperPlatformRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M34ShellView, { shell });
}
