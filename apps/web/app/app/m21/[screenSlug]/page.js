import React from 'react';
import { notFound } from 'next/navigation';

import { M21ShellView } from '../../../m21-shell-view.js';
import {
  chargeIntegrityRuntimeRoutes,
  getChargeIntegrityRouteShellBySlug
} from '../../../../src/charge-integrity-shells.mjs';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return chargeIntegrityRuntimeRoutes.map((runtimeRoute) => ({ screenSlug: runtimeRoute.screenSlug }));
}

export async function generateMetadata({ params }) {
  const { screenSlug } = await params;
  const shell = getChargeIntegrityRouteShellBySlug(screenSlug);

  return {
    title: shell ? `${shell.screenId} ${shell.screenName}` : 'M21 Charge Integrity Shell'
  };
}

export default async function M21ChargeIntegrityShellPage({ params }) {
  const { screenSlug } = await params;
  const shell = getChargeIntegrityRouteShellBySlug(screenSlug);

  if (!shell) notFound();

  return React.createElement(M21ShellView, { shell });
}

