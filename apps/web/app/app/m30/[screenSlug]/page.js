import React from 'react';
import { notFound } from 'next/navigation';

import { M30ShellView } from '../../../m30-shell-view.js';
import {
  getPlaybookRouteShellBySlug,
  playbookRuntimeRoutes
} from '../../../../src/playbook-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return playbookRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getPlaybookRouteShellBySlug(screenSlug);

  return {
    title: shell ? [shell.screenId, shell.screenName].join(' ') : 'M30 Primary Care Service Playbook Shell'
  };
}

export default async function M30PlaybookShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getPlaybookRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M30ShellView, { shell });
}
