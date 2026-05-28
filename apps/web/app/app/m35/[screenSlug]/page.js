import React from 'react';
import { notFound } from 'next/navigation';

import { M35ShellView } from '../../../m35-shell-view.js';
import {
  getSecurityOpsRouteShellBySlug,
  securityOpsRuntimeRoutes
} from '../../../../src/security-ops-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return securityOpsRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getSecurityOpsRouteShellBySlug(screenSlug);

  return {
    title: shell ? [shell.screenId, shell.screenName].join(' ') : 'M35 Security Operations Shell'
  };
}

export default async function M35SecurityOpsShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getSecurityOpsRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M35ShellView, { shell });
}
