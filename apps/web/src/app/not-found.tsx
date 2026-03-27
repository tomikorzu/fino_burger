'use client';

import NextLink from 'next/link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

export default function NotFound() {
  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      gap={3}
      sx={{ minHeight: '80vh', textAlign: 'center', px: 3 }}
    >
      <Typography
        sx={{
          fontFamily: 'var(--font-display)',
          fontSize: { xs: '8rem', md: '12rem' },
          fontWeight: 900,
          lineHeight: 1,
          color: 'brand.primary.enabled',
          userSelect: 'none',
          animation: 'notFound-wobble 3s ease-in-out infinite',
          '@keyframes notFound-wobble': {
            '0%, 100%': { transform: 'rotate(-2deg)' },
            '50%': { transform: 'rotate(2deg)' },
          },
        }}
      >
        4
        <Typography
          component="span"
          sx={{
            fontFamily: 'inherit',
            fontSize: 'inherit',
            fontWeight: 'inherit',
            lineHeight: 'inherit',
            display: 'inline-block',
            borderRadius: '50%',
            background: (t) =>
              `radial-gradient(circle, ${t.palette.brand.primary.enabled} 60%, ${t.palette.brand.primary.hovered} 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            animation: 'notFound-spin 6s linear infinite',
            '@keyframes notFound-spin': {
              '0%': { transform: 'rotate(0deg) scale(1)' },
              '25%': { transform: 'rotate(90deg) scale(1.05)' },
              '50%': { transform: 'rotate(180deg) scale(1)' },
              '75%': { transform: 'rotate(270deg) scale(1.05)' },
              '100%': { transform: 'rotate(360deg) scale(1)' },
            },
          }}
        >
          0
        </Typography>
        4
      </Typography>

      <Typography
        variant="h4"
        sx={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          color: 'text.primary',
        }}
      >
        Ups! Esta pagina no existe
      </Typography>

      <Typography
        variant="body1"
        sx={{ color: 'text.secondary', maxWidth: 420 }}
      >
        Parece que esta hamburguesa se nos escapo del plato
      </Typography>

      <Button
        component={NextLink}
        href="/"
        variant="contained"
        size="large"
        sx={{ mt: 2, px: 4, fontWeight: 700 }}
      >
        Volver al inicio
      </Button>
    </Stack>
  );
}
