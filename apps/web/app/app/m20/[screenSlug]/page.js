import React from 'react';
import { notFound } from 'next/navigation';

import { M20ShellView } from '../../../m20-shell-view.js';
import {
  assetOpsRuntimeRoutes,
  getAssetOpsRouteShellBySlug
} from '../../../../src/assetops-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return assetOpsRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getAssetOpsRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M20 AssetOps Shell'
  };
}

export default async function M20AssetOpsShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getAssetOpsRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M20ShellView, { shell });
}

