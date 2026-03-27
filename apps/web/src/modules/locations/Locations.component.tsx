'use client';

import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import PlaceIcon from '@mui/icons-material/Place';
import PhoneIcon from '@mui/icons-material/Phone';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import Link from 'next/link';
import { AnimatedReveal } from '@/modules/shared/components/AnimatedReveal/AnimatedReveal.component';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const LOCATIONS = [
  {
    number: '01',
    name: 'Fino Burger Palermo',
    address: 'Av. Honduras 5200, Palermo Soho',
    hours: 'Lun — Jue 12:00 — 23:00 | Vie — Dom 12:00 — 01:00',
    phone: '+54 11 4832-1234',
    tag: 'Flagship',
  },
  {
    number: '02',
    name: 'Fino Burger Belgrano',
    address: 'Av. Cabildo 2100, Belgrano',
    hours: 'Lun — Jue 12:00 — 22:30 | Vie — Dom 12:00 — 00:00',
    phone: '+54 11 4788-5678',
    tag: 'Nuevo',
  },
  {
    number: '03',
    name: 'Fino Burger Recoleta',
    address: 'Av. Callao 1500, Recoleta',
    hours: 'Lun — Jue 12:00 — 23:00 | Vie — Dom 12:00 — 01:00',
    phone: '+54 11 4811-9012',
    tag: null,
  },
] as const;

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function Locations() {
  return (
    <Stack
      component="main"
      sx={{
        backgroundColor: 'surface.container.enabled',
        minHeight: '100vh',
        overflow: 'hidden',
      }}
    >
      {/* ========== HERO ========== */}
      <Stack
        alignItems="center"
        justifyContent="center"
        sx={{ pt: { xs: 14, md: 20 }, pb: { xs: 8, md: 12 }, position: 'relative' }}
      >
        <Typography
          aria-hidden
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(6rem, 16vw, 14rem)',
            fontWeight: 400,
            textTransform: 'uppercase',
            color: 'border.light',
            opacity: 0.18,
            pointerEvents: 'none',
            userSelect: 'none',
            lineHeight: 1,
            letterSpacing: '0.05em',
            whiteSpace: 'nowrap',
          }}
        >
          LOCALES
        </Typography>

        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
          <Stack alignItems="center" spacing={2}>
            <AnimatedReveal direction="down" distance={20} duration={0.6}>
              <Typography
                variant="overline"
                sx={{
                  color: 'brand.primary.enabled',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  fontSize: '0.8rem',
                  textAlign: 'center',
                }}
              >
                Visitanos
              </Typography>
            </AnimatedReveal>

            <AnimatedReveal direction="up" distance={40} duration={0.8} delay={0.1}>
              <Typography
                variant="h1"
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.5rem, 9vw, 6rem)',
                  fontWeight: 400,
                  textTransform: 'uppercase',
                  color: 'text.primary',
                  textAlign: 'center',
                  lineHeight: 0.9,
                  letterSpacing: '-0.02em',
                }}
              >
                Nuestros Locales
              </Typography>
            </AnimatedReveal>

            <AnimatedReveal direction="up" distance={20} duration={0.7} delay={0.25}>
              <Typography
                variant="body1"
                sx={{
                  color: 'text.secondary',
                  textAlign: 'center',
                  maxWidth: 480,
                  lineHeight: 1.7,
                  fontSize: '1.05rem',
                }}
              >
                Tres ubicaciones en los mejores barrios de Buenos Aires.
                Misma calidad, mismo sabor, mas cerca tuyo.
              </Typography>
            </AnimatedReveal>
          </Stack>
        </Container>
      </Stack>

      {/* ========== LOCATIONS GRID ========== */}
      <Container maxWidth="lg" sx={{ pb: { xs: 10, md: 14 } }}>
        <Grid container spacing={{ xs: 3, md: 4 }}>
          {LOCATIONS.map((location, index) => (
            <Grid key={location.number} size={{ xs: 12, md: 4 }}>
              <AnimatedReveal direction="up" distance={40} duration={0.8} delay={index * 0.15}>
                <Card
                  elevation={0}
                  sx={{
                    backgroundColor: 'surface.container.light',
                    border: '1px solid',
                    borderColor: 'border.default',
                    borderRadius: 3,
                    height: '100%',
                    position: 'relative',
                    overflow: 'visible',
                    transition:
                      'border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': {
                      borderColor: 'brand.primary.enabled',
                      transform: 'translateY(-6px)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.06)',
                    },
                  }}
                >
                  <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                    <Stack spacing={3}>
                      {/* Header: number + tag */}
                      <Stack
                        direction="row"
                        alignItems="flex-start"
                        justifyContent="space-between"
                      >
                        <Typography
                          sx={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(4rem, 8vw, 5.5rem)',
                            fontWeight: 400,
                            lineHeight: 0.85,
                            color: 'border.light',
                            letterSpacing: '-0.03em',
                          }}
                        >
                          {location.number}
                        </Typography>
                        {location.tag && (
                          <Chip
                            label={location.tag}
                            size="small"
                            sx={{
                              mt: 0.5,
                              fontWeight: 700,
                              fontSize: '0.65rem',
                              letterSpacing: '0.1em',
                              textTransform: 'uppercase',
                              backgroundColor: 'brand.primary.enabled',
                              color: 'text.primaryNegative',
                            }}
                          />
                        )}
                      </Stack>

                      {/* Name */}
                      <Stack spacing={1}>
                        <Typography
                          variant="h5"
                          sx={{
                            fontFamily: 'var(--font-display)',
                            fontWeight: 400,
                            color: 'text.primary',
                            textTransform: 'uppercase',
                            letterSpacing: '0.03em',
                            fontSize: '1.25rem',
                          }}
                        >
                          {location.name}
                        </Typography>
                        <Divider
                          sx={{ borderColor: 'brand.primary.enabled', width: 36, borderWidth: 1.5 }}
                        />
                      </Stack>

                      {/* Details */}
                      <Stack spacing={2}>
                        <Stack direction="row" alignItems="flex-start" spacing={1.5}>
                          <PlaceIcon
                            sx={{
                              color: 'brand.primary.enabled',
                              fontSize: '1.1rem',
                              mt: 0.3,
                              flexShrink: 0,
                            }}
                          />
                          <Typography
                            variant="body2"
                            sx={{ color: 'text.secondary', lineHeight: 1.6 }}
                          >
                            {location.address}
                          </Typography>
                        </Stack>

                        <Stack direction="row" alignItems="flex-start" spacing={1.5}>
                          <AccessTimeIcon
                            sx={{
                              color: 'brand.primary.enabled',
                              fontSize: '1.1rem',
                              mt: 0.3,
                              flexShrink: 0,
                            }}
                          />
                          <Typography
                            variant="body2"
                            sx={{ color: 'text.secondary', lineHeight: 1.6 }}
                          >
                            {location.hours}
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
                          <Typography
                            variant="body2"
                            sx={{ color: 'text.secondary', lineHeight: 1.6 }}
                          >
                            {location.phone}
                          </Typography>
                        </Stack>
                      </Stack>

                      {/* Action */}
                      <Button
                        variant="outlined"
                        size="small"
                        href={`https://maps.google.com/?q=${encodeURIComponent(location.address + ', Buenos Aires, Argentina')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          mt: 1,
                          py: 1,
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          borderColor: 'border.default',
                          color: 'text.primary',
                          '&:hover': {
                            borderColor: 'brand.primary.enabled',
                            color: 'brand.primary.enabled',
                            backgroundColor: 'transparent',
                          },
                        }}
                      >
                        Como llegar
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              </AnimatedReveal>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ========== MAP SECTION ========== */}
      <Stack sx={{ backgroundColor: 'surface.neutral.primary', py: { xs: 10, md: 14 } }}>
        <Container maxWidth="lg">
          <AnimatedReveal direction="up" distance={20} duration={0.6}>
            <Typography
              variant="overline"
              sx={{
                color: 'brand.primary.enabled',
                fontWeight: 700,
                letterSpacing: '0.2em',
                fontSize: '0.75rem',
                textAlign: 'center',
                display: 'block',
                mb: 1,
              }}
            >
              Mapa
            </Typography>
          </AnimatedReveal>

          <AnimatedReveal direction="up" distance={30} duration={0.7} delay={0.1}>
            <Typography
              variant="h3"
              sx={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                textTransform: 'uppercase',
                color: 'text.primary',
                textAlign: 'center',
                fontSize: 'clamp(1.6rem, 4vw, 2.8rem)',
                mb: { xs: 5, md: 7 },
                letterSpacing: '0.02em',
              }}
            >
              Encontranos en el mapa
            </Typography>
          </AnimatedReveal>

          <AnimatedReveal direction="up" distance={30} duration={0.8} delay={0.2}>
            <Card
              elevation={0}
              sx={{
                backgroundColor: 'surface.container.light',
                border: '1px solid',
                borderColor: 'border.default',
                borderRadius: 3,
                minHeight: 400,
              }}
            >
              <CardContent
                sx={{
                  display: 'flex',
                  height: '100%',
                  minHeight: 400,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Stack alignItems="center" spacing={2}>
                  <PlaceIcon sx={{ fontSize: '3.5rem', color: 'border.default' }} />
                  <Typography
                    variant="h6"
                    sx={{
                      color: 'text.secondary',
                      fontFamily: 'var(--font-display)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      fontWeight: 400,
                    }}
                  >
                    Mapa interactivo proximamente
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary', opacity: 0.6 }}
                  >
                    Palermo &middot; Belgrano &middot; Recoleta
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </AnimatedReveal>
        </Container>
      </Stack>

      {/* ========== CTA ========== */}
      <Container maxWidth="md" sx={{ py: { xs: 10, md: 14 } }}>
        <AnimatedReveal direction="up" distance={30} duration={0.8}>
          <Stack
            alignItems="center"
            spacing={3}
            sx={{
              textAlign: 'center',
              p: { xs: 4, md: 6 },
              border: '1px solid',
              borderColor: 'border.default',
              borderRadius: 3,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Stack
              sx={{
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 60,
                height: 3,
                backgroundColor: 'brand.primary.enabled',
                borderRadius: 2,
              }}
            />

            <Typography
              variant="h4"
              sx={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                textTransform: 'uppercase',
                color: 'text.primary',
                fontSize: 'clamp(1.3rem, 3vw, 2rem)',
                letterSpacing: '0.03em',
              }}
            >
              {'\u00bfCual te queda mas cerca?'}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                maxWidth: 420,
                lineHeight: 1.7,
              }}
            >
              Encontra el local mas cercano y veni a probar las mejores hamburguesas
              artesanales de Buenos Aires.
            </Typography>

            <Button
              variant="contained"
              size="large"
              component={Link}
              href="https://maps.google.com/?q=Fino+Burger+Buenos+Aires"
              target="_blank"
              sx={{
                py: 1.5,
                px: 4,
                fontWeight: 700,
                fontSize: '0.9rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              Ver en Google Maps
            </Button>
          </Stack>
        </AnimatedReveal>
      </Container>
    </Stack>
  );
}
