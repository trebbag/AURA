import React from 'react';
import { notFound } from 'next/navigation';

import { M33ShellView } from '../../../m33-shell-view.js';
import {
  getValueBasedRouteShellBySlug,
  valueBasedRuntimeRoutes
} from '../../../../src/value-based-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return valueBasedRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getValueBasedRouteShellBySlug(screenSlug);

  return {
    title: shell ? [shell.screenId, shell.screenName].join(' ') : 'M33 Value-Based Contract Shell'
  };
}

export default async function M33ValueBasedShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getValueBasedRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M33ShellView, { shell });
}
