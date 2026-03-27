'use client';

import { useRef } from 'react';
import Stack from '@mui/material/Stack';
import type { SxProps, Theme } from '@mui/material/styles';
import { useGsapReveal, type RevealOptions } from '../../hooks/useGsapReveal.hook';

interface AnimatedRevealProps extends RevealOptions {
  children: React.ReactNode;
  sx?: SxProps<Theme>;
}

export function AnimatedReveal({
  children,
  sx,
  ...revealOptions
}: AnimatedRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  useGsapReveal(ref, revealOptions);

  return (
    <Stack ref={ref} sx={{ opacity: 0, ...sx }}>
      {children}
    </Stack>
  );
}
