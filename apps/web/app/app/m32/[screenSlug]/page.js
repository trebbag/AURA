import React from 'react';
import { notFound } from 'next/navigation';

import { M32ShellView } from '../../../m32-shell-view.js';
import {
  getSupervisionRouteShellBySlug,
  supervisionRuntimeRoutes
} from '../../../../src/supervision-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return supervisionRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getSupervisionRouteShellBySlug(screenSlug);

  return {
    title: shell ? [shell.screenId, shell.screenName].join(' ') : 'M32 Supervision Shell'
  };
}

export default async function M32SupervisionShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getSupervisionRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M32ShellView, { shell });
}
