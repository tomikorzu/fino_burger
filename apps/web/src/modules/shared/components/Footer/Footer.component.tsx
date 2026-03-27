'use client';

import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MuiLink from '@mui/material/Link';
import Link from 'next/link';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import PlaceIcon from '@mui/icons-material/Place';
import { NAV_ITEMS } from '../../constants/navigation.constants';
import { Logo } from '../Logo/Logo.component';

const SOCIAL_LINKS = [
  { icon: InstagramIcon, href: 'https://instagram.com/finoburger', label: 'Instagram' },
  { icon: YouTubeIcon, href: 'https://youtube.com/@finoburger', label: 'YouTube' },
  { icon: FacebookIcon, href: 'https://facebook.com/finoburger', label: 'Facebook' },
  { icon: XIcon, href: 'https://x.com/finoburger', label: 'X' },
];

const HORARIOS = [
  { days: 'Lunes - Jueves', hours: '12:00 - 23:00' },
  { days: 'Viernes - Sabado', hours: '12:00 - 01:00' },
  { days: 'Domingo', hours: '12:00 - 22:00' },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <Typography
      variant="overline"
      sx={{
        color: 'brand.primary.enabled',
        fontWeight: 700,
        letterSpacing: '0.15em',
        fontSize: '0.75rem',
        mb: 2.5,
      }}
    >
      {children}
    </Typography>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <Stack
      component="footer"
      sx={{
        backgroundColor: 'surface.container.enabled',
        position: 'relative',
        overflow: 'hidden',
        mt: 'auto',
      }}
    >
      {/* Decorative watermark */}
      <Typography
        aria-hidden
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%) rotate(-12deg)',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(12rem, 25vw, 22rem)',
          fontWeight: 400,
          textTransform: 'uppercase',
          color: 'border.light',
          opacity: 0.25,
          pointerEvents: 'none',
          userSelect: 'none',
          lineHeight: 1,
          letterSpacing: '0.05em',
          whiteSpace: 'nowrap',
        }}
      >
        FINO
      </Typography>

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Top logo area */}
        <Stack alignItems="center" sx={{ pt: 8, pb: 6 }}>
          <Logo size="lg" />
        </Stack>

        {/* Main grid */}
        <Grid container spacing={4}>
          {/* Brand column */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Stack spacing={2.5}>
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  lineHeight: 1.8,
                  maxWidth: 260,
                }}
              >
                Las mejores hamburguesas artesanales de Buenos Aires.
                Ingredientes frescos, recetas de autor, sabores que no olvidás.
              </Typography>
              <Stack direction="row" spacing={0.5}>
                {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                  <IconButton
                    key={label}
                    component="a"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    size="small"
                    sx={{
                      color: 'icons.secondary',
                      transition: 'color 0.3s ease, transform 0.3s ease',
                      '&:hover': {
                        color: 'brand.primary.enabled',
                        backgroundColor: 'transparent',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    <Icon fontSize="small" />
                  </IconButton>
                ))}
              </Stack>
            </Stack>
          </Grid>

          {/* Navigation column */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Stack spacing={0}>
              <SectionTitle>Navegacion</SectionTitle>
              <Stack spacing={1}>
                {NAV_ITEMS.map((item) => (
                  <MuiLink
                    key={item.href}
                    component={Link}
                    href={item.href}
                    underline="none"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.875rem',
                      transition: 'color 0.3s ease, transform 0.3s ease',
                      display: 'inline-block',
                      '&:hover': {
                        color: 'brand.primary.enabled',
                        transform: 'translateX(4px)',
                      },
                    }}
                  >
                    {item.label}
                  </MuiLink>
                ))}
              </Stack>
            </Stack>
          </Grid>

          {/* Horarios column */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Stack spacing={0}>
              <SectionTitle>Horarios</SectionTitle>
              <Stack spacing={1.5}>
                {HORARIOS.map(({ days, hours }) => (
                  <Stack key={days} spacing={0.25}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.primary',
                        fontWeight: 600,
                        fontSize: '0.8125rem',
                      }}
                    >
                      {days}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        fontSize: '0.8125rem',
                      }}
                    >
                      {hours}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Stack>
          </Grid>

          {/* Contacto column */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Stack spacing={0}>
              <SectionTitle>Contacto</SectionTitle>
              <Stack spacing={1.5}>
                <Stack direction="row" alignItems="flex-start" spacing={1.5}>
                  <PlaceIcon
                    sx={{
                      color: 'brand.primary.enabled',
                      fontSize: '1.1rem',
                      mt: 0.25,
                      flexShrink: 0,
                    }}
                  />
                  <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary', fontSize: '0.8125rem' }}
                  >
                    Av. Corrientes 1234, CABA
                    <br />
                    Buenos Aires, Argentina
                  </Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <PhoneIcon
                    sx={{
                      color: 'brand.primary.enabled',
                      fontSize: '1.1rem',
                      flexShrink: 0,
                    }}
                  />
                  <MuiLink
                    href="tel:+541112345678"
                    underline="none"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.8125rem',
                      transition: 'color 0.3s ease',
                      '&:hover': { color: 'brand.primary.enabled' },
                    }}
                  >
                    +54 11 1234-5678
                  </MuiLink>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <EmailIcon
                    sx={{
                      color: 'brand.primary.enabled',
                      fontSize: '1.1rem',
                      flexShrink: 0,
                    }}
                  />
                  <MuiLink
                    href="mailto:info@finoburger.com"
                    underline="none"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.8125rem',
                      transition: 'color 0.3s ease',
                      '&:hover': { color: 'brand.primary.enabled' },
                    }}
                  >
                    info@finoburger.com
                  </MuiLink>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <WhatsAppIcon
                    sx={{
                      color: 'brand.primary.enabled',
                      fontSize: '1.1rem',
                      flexShrink: 0,
                    }}
                  />
                  <MuiLink
                    href="https://wa.me/541112345678"
                    target="_blank"
                    rel="noopener noreferrer"
                    underline="none"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.8125rem',
                      transition: 'color 0.3s ease',
                      '&:hover': { color: 'brand.primary.enabled' },
                    }}
                  >
                    WhatsApp
                  </MuiLink>
                </Stack>
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        {/* Bottom bar */}
        <Divider
          sx={{
            mt: 6,
            borderColor: 'border.default',
            opacity: 0.5,
          }}
        />
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems="center"
          justifyContent="space-between"
          spacing={1}
          sx={{ py: 3 }}
        >
          <Typography
            variant="caption"
            sx={{ color: 'text.secondary', fontSize: '0.75rem' }}
          >
            &copy; {year} Fino Burger. Todos los derechos reservados.
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: 'text.secondary',
              fontSize: '0.75rem',
              fontStyle: 'italic',
            }}
          >
            Hecho con amor en Buenos Aires
          </Typography>
        </Stack>
      </Container>
    </Stack>
  );
}
