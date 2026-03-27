'use client';

import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Container from '@mui/material/Container';
import PhoneIcon from '@mui/icons-material/Phone';
import PlaceIcon from '@mui/icons-material/Place';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import FacebookIcon from '@mui/icons-material/Facebook';

const SOCIAL_LINKS = [
  { icon: <InstagramIcon fontSize="inherit" />, href: '#', label: 'Instagram' },
  { icon: <YouTubeIcon fontSize="inherit" />, href: '#', label: 'YouTube' },
  { icon: <FacebookIcon fontSize="inherit" />, href: '#', label: 'Facebook' },
] as const;

export function TopBar() {
  return (
    <Stack
      component="div"
      direction="row"
      alignItems="center"
      justifyContent="center"
      sx={{
        height: 36,
        background: (theme) =>
          theme.palette.mode === 'dark'
            ? `linear-gradient(90deg, ${theme.palette.surface.container.enabled} 0%, rgba(30,30,30,1) 50%, ${theme.palette.surface.container.enabled} 100%)`
            : `linear-gradient(90deg, ${theme.palette.surface.container.enabled} 0%, rgba(245,245,245,1) 50%, ${theme.palette.surface.container.enabled} 100%)`,
        borderBottom: '1px solid',
        borderColor: 'border.light',
      }}
    >
      <Container maxWidth="lg">
        <Stack direction="row" alignItems="center" justifyContent="space-between">

          {/* Left: Social icons */}
          <Stack direction="row" alignItems="center" spacing={0}>
            {SOCIAL_LINKS.map((social) => (
              <IconButton
                key={social.label}
                component="a"
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                size="small"
                sx={{
                  color: 'text.secondary',
                  fontSize: 16,
                  p: 0.5,
                  '&:hover': {
                    color: 'brand.primary.enabled',
                  },
                }}
              >
                {social.icon}
              </IconButton>
            ))}
          </Stack>

          {/* Right: Contact info */}
          <Stack direction="row" alignItems="center" spacing={2}>
            <Stack direction="row" alignItems="center" spacing={0.5}>
              <PhoneIcon
                sx={{ fontSize: 14, color: 'brand.primary.enabled' }}
              />
              <Typography
                variant="caption"
                sx={{ color: 'text.secondary', fontSize: '0.75rem', lineHeight: 1 }}
              >
                +54 11 1234-5678
              </Typography>
            </Stack>

            <Stack direction="row" alignItems="center" spacing={0.5}>
              <PlaceIcon
                sx={{ fontSize: 14, color: 'brand.primary.enabled' }}
              />
              <Typography
                variant="caption"
                sx={{ color: 'text.secondary', fontSize: '0.75rem', lineHeight: 1 }}
              >
                Palermo, CABA
              </Typography>
            </Stack>
          </Stack>
        </Stack>
      </Container>
    </Stack>
  );
}
