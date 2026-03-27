'use client';

import { ThemeProvider } from './ThemeProvider.provider';
import { GsapProvider } from './GsapProvider.provider';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <GsapProvider>{children}</GsapProvider>
    </ThemeProvider>
  );
}
