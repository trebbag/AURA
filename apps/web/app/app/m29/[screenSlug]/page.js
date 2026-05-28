import React from 'react';
import { notFound } from 'next/navigation';

import { M29ShellView } from '../../../m29-shell-view.js';
import {
  getExcellenceRouteShellBySlug,
  excellenceRuntimeRoutes
} from '../../../../src/excellence-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return excellenceRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getExcellenceRouteShellBySlug(screenSlug);

  return {
    title: shell ? [shell.screenId, shell.screenName].join(' ') : 'M29 Excellence Shell'
  };
}

export default async function M29ExcellenceShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getExcellenceRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M29ShellView, { shell });
}
