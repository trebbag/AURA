import React from 'react';
import { notFound } from 'next/navigation';

import { M04ShellView } from '../../../m04-shell-view.js';
import {
  getWorkRouteShellBySlug,
  workRuntimeRoutes
} from '../../../../src/work-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return workRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getWorkRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M04 Work Shell'
  };
}

export default async function M04WorkShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getWorkRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M04ShellView, { shell });
}
