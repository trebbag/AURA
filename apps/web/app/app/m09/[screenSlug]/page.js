import React from 'react';
import { notFound } from 'next/navigation';

import { M09ShellView } from '../../../m09-shell-view.js';
import {
  getRecordsRouteShellBySlug,
  recordsRuntimeRoutes
} from '../../../../src/records-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return recordsRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getRecordsRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M09 Records Shell'
  };
}

export default async function M09RecordsShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getRecordsRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M09ShellView, { shell });
}

