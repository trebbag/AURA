import React from 'react';
import { notFound } from 'next/navigation';

import { M14ShellView } from '../../../m14-shell-view.js';
import {
  getInfectionShieldRouteShellBySlug,
  infectionShieldRuntimeRoutes
} from '../../../../src/infectionshield-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return infectionShieldRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getInfectionShieldRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M14 InfectionShield Shell'
  };
}

export default async function M14InfectionShieldShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getInfectionShieldRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M14ShellView, { shell });
}
