import React from 'react';
import { notFound } from 'next/navigation';

import { M23ShellView } from '../../../m23-shell-view.js';
import {
  getCopilotRouteShellBySlug,
  copilotRuntimeRoutes
} from '../../../../src/copilot-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return copilotRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getCopilotRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M23 Copilot Shell'
  };
}

export default async function M23CopilotShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getCopilotRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M23ShellView, { shell });
}
