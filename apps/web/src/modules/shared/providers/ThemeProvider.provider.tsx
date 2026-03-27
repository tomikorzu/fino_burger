'use client';

import { useMemo, useEffect, useState } from 'react';
import {
  ThemeProvider as MuiThemeProvider,
  useColorScheme,
} from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from '@/theme';
import { useThemeStore } from '../stores/useThemeStore.store';

function ThemeModeSync() {
  const mode = useThemeStore((s) => s.mode);
  const { setMode } = useColorScheme();

  useEffect(() => {
    setMode(mode);
  }, [mode, setMode]);

  return null;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Prevent SSR mismatch by only rendering after mount
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const themeValue = useMemo(() => theme, []);

  return (
    <MuiThemeProvider theme={themeValue} defaultMode="system">
      <CssBaseline enableColorScheme />
      {mounted && <ThemeModeSync />}
      {children}
    </MuiThemeProvider>
  );
}
