import React from 'react';
import { notFound } from 'next/navigation';

import { M22ShellView } from '../../../m22-shell-view.js';
import {
  getIntelligenceRouteShellBySlug,
  intelligenceRuntimeRoutes
} from '../../../../src/intelligence-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return intelligenceRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getIntelligenceRouteShellBySlug(screenSlug);

  return {
    title: shell ? [shell.screenId, shell.screenName].join(' ') : 'M22 Intelligence Shell'
  };
}

export default async function M22IntelligenceShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getIntelligenceRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M22ShellView, { shell });
}
