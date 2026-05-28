import React from 'react';
import { notFound } from 'next/navigation';

import { M28ShellView } from '../../../m28-shell-view.js';
import {
  getRulesStudioRouteShellBySlug,
  rulesStudioRuntimeRoutes
} from '../../../../src/rules-studio-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return rulesStudioRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getRulesStudioRouteShellBySlug(screenSlug);

  return {
    title: shell ? [shell.screenId, shell.screenName].join(' ') : 'M28 Rules Studio Shell'
  };
}

export default async function M28RulesStudioShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getRulesStudioRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M28ShellView, { shell });
}
