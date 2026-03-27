'use client';

import Link from 'next/link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import { AnimatedReveal } from '@/modules/shared/components/AnimatedReveal/AnimatedReveal.component';

/* ──────────────────────────────────────────────
   Data
   ────────────────────────────────────────────── */

const featuredItems = [
  {
    name: 'La Clasica Fino',
    description:
      'Blend de cortes premium 200g, cheddar ahumado, cebolla caramelizada en bourbon y nuestra salsa signature.',
    price: '$6.900',
    badge: 'Bestseller',
  },
  {
    name: 'Truffle Smash',
    description:
      'Doble smash patty, crema de trufa negra, gruyere fundido, rucula silvestre y reduccion de aceto.',
    price: '$8.500',
    badge: 'Nueva',
  },
  {
    name: 'La del Chef',
    description:
      'Wagyu 220g, foie gras torchon, brioche dorado, pickles de pepino y mostaza de Dijon ahumada.',
    price: '$12.400',
    badge: "Chef's Pick",
  },
] as const;

const stats = [
  { value: '+50.000', label: 'Hamburguesas Servidas' },
  { value: '4.8', label: 'Rating Promedio' },
  { value: '3', label: 'Locales en CABA' },
  { value: '100%', label: 'Ingredientes Frescos' },
] as const;

const marqueeText = 'HAMBURGUESAS ARTESANALES';

/* ──────────────────────────────────────────────
   Component
   ────────────────────────────────────────────── */

export function HomeComponent() {
  return (
    <Stack component="main">
      {/* ═══════════════════════════════════════
          1 ─ HERO
          ═══════════════════════════════════════ */}
      <Stack
        alignItems="center"
        justifyContent="center"
        sx={{
          position: 'relative',
          minHeight: '100vh',
          bgcolor: 'surface.container.enabled',
          overflow: 'hidden',
          px: 2,
        }}
      >
        {/* Decorative diagonal slash */}
        <Stack
          sx={{
            position: 'absolute',
            top: '-20%',
            right: '10%',
            width: 2,
            height: '140%',
            bgcolor: 'brand.primary.enabled',
            transform: 'rotate(15deg)',
            opacity: 0.12,
            pointerEvents: 'none',
          }}
        />
        <Stack
          sx={{
            position: 'absolute',
            top: '-20%',
            right: '12%',
            width: 6,
            height: '140%',
            bgcolor: 'brand.primary.enabled',
            transform: 'rotate(15deg)',
            opacity: 0.06,
            pointerEvents: 'none',
          }}
        />

        <Container maxWidth="lg">
          <Stack alignItems="flex-start" gap={3}>
            <AnimatedReveal direction="up" duration={1.2} delay={0.1}>
              <Typography
                variant="overline"
                sx={{
                  color: 'brand.primary.enabled',
                  letterSpacing: 6,
                  fontSize: '0.85rem',
                }}
              >
                Buenos Aires
              </Typography>
            </AnimatedReveal>

            <AnimatedReveal direction="up" duration={1} delay={0.25}>
              <Typography
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontSize: { xs: '5rem', sm: '8rem', md: '11rem', lg: '14rem' },
                  fontWeight: 900,
                  lineHeight: 0.85,
                  letterSpacing: '-0.04em',
                  color: 'text.primary',
                }}
              >
                FINO
              </Typography>
            </AnimatedReveal>

            <AnimatedReveal direction="up" duration={1} delay={0.45}>
              <Typography
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontSize: { xs: '2.2rem', sm: '3.5rem', md: '4.8rem', lg: '6rem' },
                  fontWeight: 300,
                  lineHeight: 1,
                  letterSpacing: '0.15em',
                  color: 'text.secondary',
                  mt: -1,
                }}
              >
                BURGER
              </Typography>
            </AnimatedReveal>

            <AnimatedReveal direction="up" duration={0.8} delay={0.65}>
              <Typography
                variant="h6"
                sx={{
                  color: 'text.secondary',
                  fontWeight: 400,
                  maxWidth: 520,
                  lineHeight: 1.6,
                  mt: 1,
                }}
              >
                Hamburguesas de autor con ingredientes seleccionados. Cada bocado,
                una experiencia que eleva lo simple a lo extraordinario.
              </Typography>
            </AnimatedReveal>

            <AnimatedReveal direction="up" duration={0.8} delay={0.85}>
              <Stack direction="row" gap={2} sx={{ mt: 2, flexWrap: 'wrap' }}>
                <Button
                  component={Link}
                  href="/menu"
                  variant="contained"
                  size="large"
                  sx={{ px: 5, py: 1.8, fontSize: '1rem', fontWeight: 600 }}
                >
                  Ver Menu
                </Button>
                <Button
                  component={Link}
                  href="/reservations"
                  variant="outlined"
                  size="large"
                  sx={{ px: 5, py: 1.8, fontSize: '1rem', fontWeight: 600 }}
                >
                  Reservar Mesa
                </Button>
              </Stack>
            </AnimatedReveal>
          </Stack>
        </Container>

        {/* Scroll indicator */}
        <Stack
          alignItems="center"
          sx={{
            position: 'absolute',
            bottom: 40,
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <AnimatedReveal direction="fade" delay={1.4} duration={1}>
            <Stack
              sx={{
                width: 1.5,
                height: 48,
                bgcolor: 'border.default',
                borderRadius: 1,
                '@keyframes scrollPulse': {
                  '0%, 100%': { opacity: 0.3, transform: 'scaleY(0.6)' },
                  '50%': { opacity: 1, transform: 'scaleY(1)' },
                },
                animation: 'scrollPulse 2s ease-in-out infinite',
                transformOrigin: 'top',
              }}
            />
          </AnimatedReveal>
        </Stack>
      </Stack>

      {/* ═══════════════════════════════════════
          2 ─ FEATURED ITEMS
          ═══════════════════════════════════════ */}
      <Stack
        sx={{
          py: { xs: 10, md: 14 },
          bgcolor: 'surface.neutral.primary',
        }}
      >
        <Container maxWidth="lg">
          <AnimatedReveal direction="up" duration={0.9}>
            <Stack gap={1} sx={{ mb: { xs: 6, md: 8 } }}>
              <Typography
                variant="overline"
                sx={{
                  color: 'brand.primary.enabled',
                  letterSpacing: 4,
                  fontSize: '0.8rem',
                }}
              >
                Lo Mejor de la Casa
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                }}
              >
                Seleccion Premium
              </Typography>
            </Stack>
          </AnimatedReveal>

          <AnimatedReveal direction="up" stagger={0.18} delay={0.2}>
            <Grid container spacing={4}>
              {featuredItems.map((item) => (
                <Grid key={item.name} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card
                    elevation={0}
                    sx={{
                      height: '100%',
                      bgcolor: 'surface.container.light',
                      border: 1,
                      borderColor: 'border.light',
                      borderRadius: 3,
                      transition: 'transform 0.35s cubic-bezier(.22,1,.36,1), box-shadow 0.35s cubic-bezier(.22,1,.36,1)',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.08)',
                        borderColor: 'brand.primary.enabled',
                      },
                    }}
                  >
                    <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                      <Stack gap={2}>
                        <Stack
                          direction="row"
                          alignItems="center"
                          justifyContent="space-between"
                        >
                          <Typography
                            variant="h5"
                            sx={{
                              fontFamily: 'var(--font-display)',
                              fontWeight: 700,
                            }}
                          >
                            {item.name}
                          </Typography>
                          <Chip
                            label={item.badge}
                            size="small"
                            sx={{
                              bgcolor: 'brand.primary.enabled',
                              color: 'text.primaryNegative',
                              fontWeight: 700,
                              fontSize: '0.7rem',
                              letterSpacing: 0.5,
                              height: 24,
                            }}
                          />
                        </Stack>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'text.secondary',
                            lineHeight: 1.7,
                            minHeight: 60,
                          }}
                        >
                          {item.description}
                        </Typography>
                        <Divider sx={{ borderColor: 'border.light' }} />
                        <Typography
                          variant="h5"
                          sx={{
                            fontFamily: 'var(--font-display)',
                            fontWeight: 800,
                            color: 'brand.primary.enabled',
                          }}
                        >
                          {item.price}
                        </Typography>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </AnimatedReveal>
        </Container>
      </Stack>

      {/* ═══════════════════════════════════════
          3 ─ EXPERIENCE STRIP (marquee)
          ═══════════════════════════════════════ */}
      <Stack
        sx={{
          bgcolor: 'brand.primary.enabled',
          py: { xs: 3, md: 4 },
          overflow: 'hidden',
          transform: 'rotate(-1.5deg) scale(1.04)',
          my: -1,
          '@keyframes marquee': {
            '0%': { transform: 'translateX(0%)' },
            '100%': { transform: 'translateX(-50%)' },
          },
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          sx={{
            animation: 'marquee 20s linear infinite',
            whiteSpace: 'nowrap',
            width: 'max-content',
          }}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <Stack key={i} direction="row" alignItems="center" gap={3} sx={{ mx: 3 }}>
              <Typography
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontSize: { xs: '1.8rem', sm: '2.5rem', md: '3.2rem' },
                  fontWeight: 900,
                  color: 'text.primaryNegative',
                  letterSpacing: '0.05em',
                  userSelect: 'none',
                }}
              >
                {marqueeText}
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: '1.8rem', md: '3.2rem' },
                  color: 'text.primaryNegative',
                  opacity: 0.5,
                  userSelect: 'none',
                }}
              >
                &#x2022;
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Stack>

      {/* ═══════════════════════════════════════
          4 ─ ABOUT PREVIEW
          ═══════════════════════════════════════ */}
      <Stack sx={{ py: { xs: 10, md: 16 }, bgcolor: 'surface.container.enabled' }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }}>
              <AnimatedReveal direction="left" duration={0.9}>
                <Stack gap={3}>
                  <Typography
                    variant="overline"
                    sx={{
                      color: 'brand.primary.enabled',
                      letterSpacing: 4,
                      fontSize: '0.8rem',
                    }}
                  >
                    Nuestra Historia
                  </Typography>
                  <Typography
                    variant="h2"
                    sx={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800,
                      lineHeight: 1.1,
                    }}
                  >
                    Mas que una
                    <br />
                    hamburguesa
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'text.secondary',
                      maxWidth: 480,
                      lineHeight: 1.8,
                      fontSize: '1.05rem',
                    }}
                  >
                    Nacimos en 2020 con una idea simple: que una hamburguesa puede
                    ser algo extraordinario. Seleccionamos cada ingrediente con
                    obsesion, desde la carne de pasturas argentinas hasta el pan
                    brioche que horneamos cada manana. No seguimos tendencias,
                    creamos las nuestras.
                  </Typography>
                  <Stack direction="row" sx={{ mt: 1 }}>
                    <Button
                      component={Link}
                      href="/about"
                      variant="outlined"
                      size="large"
                      sx={{ px: 4, py: 1.5, fontWeight: 600 }}
                    >
                      Conocenos
                    </Button>
                  </Stack>
                </Stack>
              </AnimatedReveal>
            </Grid>

            <Grid size={{ xs: 12, md: 5 }}>
              <AnimatedReveal direction="right" duration={1} delay={0.3}>
                <Stack alignItems={{ xs: 'flex-start', md: 'flex-end' }}>
                  <Typography
                    sx={{
                      fontFamily: 'var(--font-display)',
                      fontSize: { xs: '8rem', sm: '10rem', md: '13rem' },
                      fontWeight: 900,
                      lineHeight: 1,
                      color: 'text.primary',
                      opacity: 0.06,
                      userSelect: 'none',
                      letterSpacing: '-0.04em',
                    }}
                  >
                    2020
                  </Typography>
                  <Typography
                    variant="overline"
                    sx={{
                      color: 'text.secondary',
                      letterSpacing: 3,
                      mt: -3,
                    }}
                  >
                    Ano de fundacion
                  </Typography>
                </Stack>
              </AnimatedReveal>
            </Grid>
          </Grid>
        </Container>
      </Stack>

      {/* ═══════════════════════════════════════
          5 ─ STATS / NUMBERS
          ═══════════════════════════════════════ */}
      <Stack
        sx={{
          py: { xs: 8, md: 12 },
          bgcolor: 'surface.neutral.primary',
          borderTop: 1,
          borderBottom: 1,
          borderColor: 'border.light',
        }}
      >
        <Container maxWidth="lg">
          <AnimatedReveal direction="up" stagger={0.12}>
            <Grid container spacing={4}>
              {stats.map((stat) => (
                <Grid key={stat.label} size={{ xs: 6, md: 3 }}>
                  <Stack alignItems="center" gap={1}>
                    <Typography
                      sx={{
                        fontFamily: 'var(--font-display)',
                        fontSize: { xs: '2.5rem', sm: '3rem', md: '3.8rem' },
                        fontWeight: 900,
                        color: 'brand.primary.enabled',
                        lineHeight: 1,
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        textAlign: 'center',
                        fontWeight: 500,
                        letterSpacing: 0.5,
                        fontSize: { xs: '0.78rem', md: '0.88rem' },
                      }}
                    >
                      {stat.label}
                    </Typography>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </AnimatedReveal>
        </Container>
      </Stack>

      {/* ═══════════════════════════════════════
          6 ─ CTA SECTION
          ═══════════════════════════════════════ */}
      <Stack
        alignItems="center"
        justifyContent="center"
        sx={{
          position: 'relative',
          py: { xs: 12, md: 18 },
          bgcolor: 'text.primary',
          overflow: 'hidden',
        }}
      >
        {/* Decorative corner element */}
        <Stack
          sx={{
            position: 'absolute',
            top: -60,
            right: -60,
            width: 220,
            height: 220,
            border: 2,
            borderColor: 'brand.primary.enabled',
            borderRadius: '50%',
            opacity: 0.15,
            pointerEvents: 'none',
          }}
        />
        <Stack
          sx={{
            position: 'absolute',
            bottom: -40,
            left: -40,
            width: 160,
            height: 160,
            border: 2,
            borderColor: 'brand.primary.enabled',
            borderRadius: '50%',
            opacity: 0.1,
            pointerEvents: 'none',
          }}
        />

        <Container maxWidth="sm">
          <AnimatedReveal direction="scale" duration={0.9}>
            <Stack alignItems="center" gap={3} sx={{ textAlign: 'center' }}>
              <Typography
                variant="overline"
                sx={{
                  color: 'brand.primary.enabled',
                  letterSpacing: 5,
                  fontSize: '0.8rem',
                }}
              >
                No esperes mas
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  color: 'text.primaryNegative',
                  lineHeight: 1.1,
                }}
              >
                Tu Mesa
                <br />
                Te Espera
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: 'text.primaryNegative',
                  opacity: 0.65,
                  maxWidth: 400,
                  lineHeight: 1.7,
                }}
              >
                Reserva ahora y viví la experiencia Fino. Cada detalle pensado
                para que disfrutes al maximo.
              </Typography>
              <Button
                component={Link}
                href="/reservations"
                variant="contained"
                size="large"
                sx={{
                  mt: 2,
                  px: 6,
                  py: 2,
                  fontSize: '1.05rem',
                  fontWeight: 700,
                }}
              >
                Reservar Ahora
              </Button>
            </Stack>
          </AnimatedReveal>
        </Container>
      </Stack>
    </Stack>
  );
}
