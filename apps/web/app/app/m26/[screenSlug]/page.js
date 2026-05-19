import React from 'react';
import { notFound } from 'next/navigation';

import { M26ShellView } from '../../../m26-shell-view.js';
import {
  getDataRouteShellBySlug,
  dataRuntimeRoutes
} from '../../../../src/data-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return dataRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getDataRouteShellBySlug(screenSlug);

  return {
    title: shell ? [shell.screenId, shell.screenName].join(' ') : 'M26 Data Shell'
  };
}

export default async function M26DataShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getDataRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M26ShellView, { shell });
}
