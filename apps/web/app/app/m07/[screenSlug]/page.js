import React from 'react';
import { notFound } from 'next/navigation';

import { M07ShellView } from '../../../m07-shell-view.js';
import {
  getPreVisitRouteShellBySlug,
  preVisitRuntimeRoutes
} from '../../../../src/previsit-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return preVisitRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getPreVisitRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M07 PreVisit Shell'
  };
}

export default async function M07PreVisitShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getPreVisitRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M07ShellView, { shell });
}
