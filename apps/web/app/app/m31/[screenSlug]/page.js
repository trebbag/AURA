import React from 'react';
import { notFound } from 'next/navigation';

import { M31ShellView } from '../../../m31-shell-view.js';
import {
  getSpecialtyPackRouteShellBySlug,
  specialtyPackRuntimeRoutes
} from '../../../../src/specialty-pack-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return specialtyPackRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getSpecialtyPackRouteShellBySlug(screenSlug);

  return {
    title: shell ? [shell.screenId, shell.screenName].join(' ') : 'M31 Specialty Pack Shell'
  };
}

export default async function M31SpecialtyPackShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getSpecialtyPackRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M31ShellView, { shell });
}
