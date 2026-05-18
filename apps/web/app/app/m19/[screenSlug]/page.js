import React from 'react';
import { notFound } from 'next/navigation';

import { M19ShellView } from '../../../m19-shell-view.js';
import {
  commandCenterRuntimeRoutes,
  getCommandCenterRouteShellBySlug
} from '../../../../src/command-center-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return commandCenterRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getCommandCenterRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M19 Command Center Shell'
  };
}

export default async function M19CommandCenterShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getCommandCenterRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M19ShellView, { shell });
}

