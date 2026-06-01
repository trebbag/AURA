import React from 'react';

import { DesignUiKitClient } from '../../../design-ui-kit-client.js';

export const dynamic = 'force-static';

export const metadata = {
  title: 'AURA ClinicOS UI Kit'
};

export default function DesignUiKitPage() {
  return React.createElement(DesignUiKitClient);
}
