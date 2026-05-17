import React from 'react';
import { notFound } from 'next/navigation';

import { M11ShellView } from '../../../m11-shell-view.js';
import {
  getRevCycleRouteShellBySlug,
  revCycleRuntimeRoutes
} from '../../../../src/revcycle-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return revCycleRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getRevCycleRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M11 RevCycle Shell'
  };
}

export default async function M11RevCycleShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getRevCycleRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M11ShellView, { shell });
}
