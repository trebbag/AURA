import React from 'react';
import { notFound } from 'next/navigation';

import { M16ShellView } from '../../../m16-shell-view.js';
import {
  getRoomingRouteShellBySlug,
  roomingRuntimeRoutes
} from '../../../../src/rooming-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return roomingRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getRoomingRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M16 Rooming Shell'
  };
}

export default async function M16RoomingShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getRoomingRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M16ShellView, { shell });
}
