import React from 'react';
import { notFound } from 'next/navigation';

import { M00ShellView } from '../../../m00-shell-view.js';
import {
  adminStudioRuntimeRoutes,
  getAdminStudioRouteShellBySlug
} from '../../../../src/admin-studio-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return adminStudioRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getAdminStudioRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M00 Admin Studio Shell'
  };
}

export default async function M00AdminStudioShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getAdminStudioRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M00ShellView, { shell });
}
