import React from 'react';
import { notFound } from 'next/navigation';

import { M06ShellView } from '../../../m06-shell-view.js';
import {
  accessRuntimeRoutes,
  getAccessRouteShellBySlug
} from '../../../../src/access-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return accessRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getAccessRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M06 Access Shell'
  };
}

export default async function M06AccessShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getAccessRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M06ShellView, { shell });
}

