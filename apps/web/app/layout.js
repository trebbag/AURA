import './globals.css';

import React from 'react';

export const metadata = {
  title: 'AURA ClinicOS',
  description: 'Controlled AURA ClinicOS scaffold'
};

export default function RootLayout({ children }) {
  return React.createElement(
    'html',
    { lang: 'en' },
    React.createElement('body', null, children)
  );
}
