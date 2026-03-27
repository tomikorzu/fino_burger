'use client';

import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Link from 'next/link';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: { fontSize: '1.25rem' },
  md: { fontSize: '1.75rem' },
  lg: { fontSize: '2.5rem' },
};

export function Logo({ size = 'md' }: LogoProps) {
  return (
    <Box
      component={Link}
      href="/"
      sx={{
        textDecoration: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 0.5,
      }}
    >
      <Typography
        sx={{
          fontFamily: 'var(--font-display)',
          fontWeight: 400,
          color: 'brand.primary',
          letterSpacing: '0.04em',
          lineHeight: 1,
          textTransform: 'uppercase',
          ...sizeMap[size],
        }}
      >
        Fino
      </Typography>
      <Typography
        sx={{
          fontFamily: 'var(--font-display)',
          fontWeight: 400,
          color: 'text.primary',
          letterSpacing: '0.04em',
          lineHeight: 1,
          textTransform: 'uppercase',
          ...sizeMap[size],
        }}
      >
        Burger
      </Typography>
    </Box>
  );
}
