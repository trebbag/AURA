import React from 'react';
import { notFound } from 'next/navigation';

import { M05ShellView } from '../../../m05-shell-view.js';
import {
  getPanelRouteShellBySlug,
  panelRuntimeRoutes
} from '../../../../src/panel-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return panelRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getPanelRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M05 Panel Shell'
  };
}

export default async function M05PanelShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getPanelRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M05ShellView, { shell });
}

