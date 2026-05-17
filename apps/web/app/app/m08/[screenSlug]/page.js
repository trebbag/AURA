import React from 'react';
import { notFound } from 'next/navigation';

import { M08ShellView } from '../../../m08-shell-view.js';
import {
  frontDeskRuntimeRoutes,
  getFrontDeskRouteShellBySlug
} from '../../../../src/frontdesk-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return frontDeskRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getFrontDeskRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M08 FrontDesk Shell'
  };
}

export default async function M08FrontDeskShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getFrontDeskRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M08ShellView, { shell });
}
