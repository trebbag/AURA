import React from 'react';
import { notFound } from 'next/navigation';

import { M12ShellView } from '../../../m12-shell-view.js';
import {
  authRuntimeRoutes,
  getAuthRouteShellBySlug
} from '../../../../src/auth-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return authRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getAuthRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M12 Auth Shell'
  };
}

export default async function M12AuthShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getAuthRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M12ShellView, { shell });
}

