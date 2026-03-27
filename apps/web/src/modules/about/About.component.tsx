'use client';

import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import { AnimatedReveal } from '@/modules/shared/components/AnimatedReveal/AnimatedReveal.component';

/* ─────────────────────────── DATA ─────────────────────────── */

const PHILOSOPHY_PILLARS = [
  {
    number: '01',
    title: 'Ingredientes Premium',
    description:
      'Seleccionamos cada ingrediente a mano. Carne de pasturas argentinas, vegetales de huerta organica, panes de masa madre horneados el mismo dia. Sin atajos, sin conservantes, sin excusas.',
  },
  {
    number: '02',
    title: 'Tecnica Artesanal',
    description:
      'Cada hamburguesa se smashea a mano sobre plancha de hierro fundido y se termina al fuego vivo. Es un ritual: el sizzle, la costra, el jugo que se sella adentro. Eso no se improvisa.',
  },
  {
    number: '03',
    title: 'Experiencia Unica',
    description:
      'No es solo comer, es vivirla. La musica, la luz, el aroma cuando entras, la atencion de nuestro equipo. Cada visita a Fino es un momento que se queda con vos.',
  },
];

const TIMELINE_EVENTS = [
  {
    year: '2020',
    text: 'Nace Fino Burger en una cocina de Palermo. Dos amigos, una plancha y una obsesion por la hamburguesa perfecta.',
  },
  {
    year: '2021',
    text: 'Abrimos nuestro primer local en Palermo Hollywood. La fila daba vuelta la esquina desde el primer dia.',
  },
  {
    year: '2022',
    text: 'Reconocidos como mejor hamburguesa artesanal de CABA por la critica gastronomica y el voto popular.',
  },
  {
    year: '2023',
    text: 'Expansion a 3 locales: Palermo, Belgrano y Recoleta. Mismo ADN, misma obsesion por la calidad.',
  },
];

const TEAM_MEMBERS = [
  {
    role: 'El Chef',
    name: 'Juan Martinez',
    title: 'Fundador & Chef',
    bio: 'Dejo la alta cocina para perseguir una idea simple: hacer la mejor hamburguesa que alguien pueda probar. Quince anos de experiencia destilados en cada smash.',
  },
  {
    role: 'La Cocina',
    name: 'Maria Lopez',
    title: 'Jefa de Cocina',
    bio: 'Formada en el Instituto Gato Dumas, Maria aporta precision y creatividad. Cada salsa, cada encurtido y cada combo especial lleva su firma.',
  },
  {
    role: 'El Sabor',
    name: 'Carlos Ruiz',
    title: 'Maestro Parrillero',
    bio: 'Carlos entiende el fuego como nadie. Criado entre asados patagonicos, encontro en la hamburguesa su lienzo perfecto.',
  },
];

/* ──────────────────── HELPER COMPONENTS ───────────────────── */

function Overline({ children }: { children: React.ReactNode }) {
  return (
    <Typography
      variant="overline"
      sx={{
        color: 'brand.primary.enabled',
        fontWeight: 700,
        letterSpacing: '0.2em',
        fontSize: '0.75rem',
      }}
    >
      {children}
    </Typography>
  );
}

function SectionDivider() {
  return (
    <Divider
      sx={{
        borderColor: 'border.default',
        opacity: 0.4,
        my: { xs: 8, md: 12 },
      }}
    />
  );
}

/* ═══════════════════════ MAIN COMPONENT ═══════════════════════ */

export function About() {
  return (
    <Stack component="article" sx={{ overflow: 'hidden' }}>
      {/* ─── 1. PAGE HERO ─── */}
      <Stack
        alignItems="center"
        justifyContent="center"
        sx={{
          minHeight: '50vh',
          position: 'relative',
          backgroundColor: 'surface.container.enabled',
          py: { xs: 10, md: 16 },
        }}
      >
        {/* Decorative background text */}
        <Typography
          aria-hidden
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(6rem, 18vw, 16rem)',
            fontWeight: 400,
            color: 'border.light',
            opacity: 0.15,
            pointerEvents: 'none',
            userSelect: 'none',
            lineHeight: 1,
            letterSpacing: '0.08em',
            whiteSpace: 'nowrap',
          }}
        >
          EST. 2020
        </Typography>

        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
          <AnimatedReveal direction="fade" duration={1.2}>
            <Stack alignItems="center" spacing={2} sx={{ textAlign: 'center' }}>
              <Overline>Nuestra Historia</Overline>

              <Typography
                variant="h1"
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(3.5rem, 10vw, 8rem)',
                  fontWeight: 400,
                  lineHeight: 0.9,
                  letterSpacing: '-0.03em',
                  color: 'text.primary',
                  textTransform: 'uppercase',
                }}
              >
                Nosotros
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  color: 'text.secondary',
                  maxWidth: 520,
                  fontWeight: 400,
                  lineHeight: 1.7,
                  mt: 2,
                }}
              >
                Detras de cada hamburguesa hay una historia de amistad, fuego y
                la obsesion por hacer las cosas bien. Esta es la nuestra.
              </Typography>
            </Stack>
          </AnimatedReveal>
        </Container>
      </Stack>

      {/* ─── 2. STORY ─── */}
      <Stack sx={{ backgroundColor: 'surface.neutral.primary', py: { xs: 8, md: 14 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
            {/* Left: story text */}
            <Grid size={{ xs: 12, md: 7 }}>
              <AnimatedReveal direction="left" distance={60} duration={1}>
                <Stack spacing={3}>
                  <Overline>La Historia</Overline>

                  <Typography
                    variant="h3"
                    sx={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 400,
                      lineHeight: 1.1,
                      letterSpacing: '-0.02em',
                      color: 'text.primary',
                    }}
                  >
                    Como Empezo Todo
                  </Typography>

                  <Typography
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.9,
                      fontSize: '1rem',
                    }}
                  >
                    Todo arranco en 2020, en medio del caos. Dos amigos con una
                    plancha de hierro, una bolsa de carbon y la conviccion de que
                    Buenos Aires merecia una hamburguesa distinta. No mejor por
                    mas grande, ni por mas cara. Mejor por honesta: carne de
                    verdad, fuego de verdad, sabor que no necesita esconderse
                    detras de nada.
                  </Typography>

                  <Typography
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.9,
                      fontSize: '1rem',
                    }}
                  >
                    Las primeras semanas cocinabamos para amigos. Despues para
                    los amigos de los amigos. Cuando la fila empezo a dar vuelta
                    la manzana, supimos que no era solo una hamburguesa: era una
                    forma de entender la cocina. Sin pretensiones, sin humo. Bueno,
                    con mucho humo, pero del bueno.
                  </Typography>
                </Stack>
              </AnimatedReveal>
            </Grid>

            {/* Right: pull quote */}
            <Grid size={{ xs: 12, md: 5 }}>
              <AnimatedReveal direction="right" distance={60} duration={1} delay={0.2}>
                <Stack
                  alignItems="center"
                  sx={{
                    pl: { md: 4 },
                    borderLeft: { md: '2px solid' },
                    borderColor: { md: 'border.default' },
                  }}
                >
                  <Typography
                    aria-hidden
                    sx={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '6rem',
                      lineHeight: 0.6,
                      color: 'brand.primary.enabled',
                      opacity: 0.4,
                      userSelect: 'none',
                    }}
                  >
                    &laquo;
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: 'var(--font-display)',
                      fontStyle: 'italic',
                      fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)',
                      lineHeight: 1.4,
                      color: 'text.primary',
                      textAlign: 'center',
                      px: 2,
                    }}
                  >
                    No queríamos reinventar la hamburguesa. Queríamos hacerle
                    justicia.
                  </Typography>

                  <Typography
                    aria-hidden
                    sx={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '6rem',
                      lineHeight: 0.6,
                      color: 'brand.primary.enabled',
                      opacity: 0.4,
                      userSelect: 'none',
                      mt: 1,
                    }}
                  >
                    &raquo;
                  </Typography>

                  <Typography
                    variant="caption"
                    sx={{
                      color: 'text.secondary',
                      mt: 2,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      fontWeight: 600,
                    }}
                  >
                    Juan Martinez, Fundador
                  </Typography>
                </Stack>
              </AnimatedReveal>
            </Grid>
          </Grid>
        </Container>
      </Stack>

      {/* ─── 3. PHILOSOPHY ─── */}
      <Stack sx={{ backgroundColor: 'surface.container.enabled', py: { xs: 8, md: 14 } }}>
        <Container maxWidth="lg">
          <AnimatedReveal direction="up" duration={0.8}>
            <Stack spacing={1} sx={{ mb: { xs: 6, md: 8 } }}>
              <Overline>Nuestra Filosofia</Overline>

              <Typography
                variant="h3"
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  color: 'text.primary',
                  maxWidth: 480,
                }}
              >
                Tres pilares. Sin negociacion.
              </Typography>
            </Stack>
          </AnimatedReveal>

          <AnimatedReveal direction="up" stagger={0.15} duration={0.9}>
            <Grid container spacing={{ xs: 4, md: 6 }}>
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <Grid key={pillar.number} size={{ xs: 12, md: 4 }}>
                  <Stack spacing={2}>
                    <Typography
                      sx={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(3rem, 5vw, 4.5rem)',
                        fontWeight: 400,
                        lineHeight: 1,
                        color: 'brand.primary.enabled',
                        opacity: 0.7,
                      }}
                    >
                      {pillar.number}
                    </Typography>

                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        color: 'text.primary',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {pillar.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: 'text.secondary',
                        lineHeight: 1.8,
                        fontSize: '0.95rem',
                      }}
                    >
                      {pillar.description}
                    </Typography>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </AnimatedReveal>
        </Container>
      </Stack>

      <SectionDivider />

      {/* ─── 4. TIMELINE ─── */}
      <Stack sx={{ backgroundColor: 'surface.container.enabled', py: { xs: 4, md: 8 } }}>
        <Container maxWidth="md">
          <AnimatedReveal direction="up" duration={0.8}>
            <Stack alignItems="center" spacing={1} sx={{ mb: { xs: 6, md: 10 }, textAlign: 'center' }}>
              <Overline>El Camino</Overline>

              <Typography
                variant="h3"
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  color: 'text.primary',
                }}
              >
                Nuestros Hitos
              </Typography>
            </Stack>
          </AnimatedReveal>

          <Stack spacing={0} sx={{ position: 'relative' }}>
            {/* Vertical connecting line */}
            <Stack
              aria-hidden
              sx={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: { xs: 28, md: '50%' },
                width: '1px',
                backgroundColor: 'border.default',
                opacity: 0.5,
                transform: { md: 'translateX(-50%)' },
              }}
            />

            {TIMELINE_EVENTS.map((event, index) => {
              const isEven = index % 2 === 0;

              return (
                <AnimatedReveal
                  key={event.year}
                  direction={isEven ? 'left' : 'right'}
                  distance={40}
                  duration={0.8}
                  delay={index * 0.1}
                >
                  <Stack
                    direction={{ xs: 'row', md: isEven ? 'row' : 'row-reverse' }}
                    alignItems="flex-start"
                    sx={{
                      py: { xs: 3, md: 4 },
                      position: 'relative',
                    }}
                  >
                    {/* Year badge */}
                    <Stack
                      alignItems="center"
                      justifyContent="center"
                      sx={{
                        minWidth: { xs: 56, md: 80 },
                        flexShrink: 0,
                        position: { md: 'absolute' },
                        left: { md: '50%' },
                        transform: { md: 'translateX(-50%)' },
                        zIndex: 2,
                      }}
                    >
                      <Chip
                        label={event.year}
                        sx={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1rem',
                          fontWeight: 700,
                          color: 'brand.primary.enabled',
                          backgroundColor: 'surface.container.light',
                          borderColor: 'border.default',
                          borderWidth: 1,
                          borderStyle: 'solid',
                          height: 40,
                        }}
                      />
                    </Stack>

                    {/* Text */}
                    <Stack
                      sx={{
                        flex: 1,
                        ...(isEven
                          ? { pr: { md: 'calc(50% + 60px)' }, pl: { xs: 3, md: 0 }, textAlign: { md: 'right' } }
                          : { pl: { xs: 3, md: 'calc(50% + 60px)' }, textAlign: { md: 'left' } }),
                      }}
                    >
                      <Typography
                        sx={{
                          color: 'text.secondary',
                          lineHeight: 1.8,
                          fontSize: '0.95rem',
                        }}
                      >
                        {event.text}
                      </Typography>
                    </Stack>
                  </Stack>
                </AnimatedReveal>
              );
            })}
          </Stack>
        </Container>
      </Stack>

      <SectionDivider />

      {/* ─── 5. TEAM ─── */}
      <Stack sx={{ backgroundColor: 'surface.neutral.primary', py: { xs: 8, md: 14 } }}>
        <Container maxWidth="lg">
          <AnimatedReveal direction="up" duration={0.8}>
            <Stack alignItems="center" spacing={1} sx={{ mb: { xs: 6, md: 8 }, textAlign: 'center' }}>
              <Overline>El Equipo</Overline>

              <Typography
                variant="h3"
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  color: 'text.primary',
                }}
              >
                Las Manos Detras del Fuego
              </Typography>
            </Stack>
          </AnimatedReveal>

          <AnimatedReveal direction="up" stagger={0.15} duration={0.9}>
            <Grid container spacing={{ xs: 3, md: 4 }}>
              {TEAM_MEMBERS.map((member) => (
                <Grid key={member.name} size={{ xs: 12, md: 4 }}>
                  <Stack
                    spacing={2.5}
                    sx={{
                      p: { xs: 3, md: 4 },
                      backgroundColor: 'surface.container.light',
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: 'border.light',
                      height: '100%',
                      transition: 'border-color 0.3s ease',
                      '&:hover': {
                        borderColor: 'brand.primary.enabled',
                      },
                    }}
                  >
                    <Stack spacing={0.5}>
                      <Typography
                        variant="overline"
                        sx={{
                          color: 'brand.primary.enabled',
                          fontWeight: 700,
                          letterSpacing: '0.15em',
                          fontSize: '0.7rem',
                        }}
                      >
                        {member.role}
                      </Typography>

                      <Typography
                        variant="h5"
                        sx={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 400,
                          color: 'text.primary',
                        }}
                      >
                        {member.name}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{
                          color: 'text.secondary',
                          fontWeight: 600,
                          fontSize: '0.8125rem',
                        }}
                      >
                        {member.title}
                      </Typography>
                    </Stack>

                    <Divider sx={{ borderColor: 'border.light', opacity: 0.5 }} />

                    <Typography
                      sx={{
                        color: 'text.secondary',
                        lineHeight: 1.8,
                        fontSize: '0.9rem',
                      }}
                    >
                      {member.bio}
                    </Typography>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </AnimatedReveal>
        </Container>
      </Stack>

      {/* ─── 6. VALUES CTA ─── */}
      <Stack
        alignItems="center"
        justifyContent="center"
        sx={{
          backgroundColor: 'surface.container.enabled',
          py: { xs: 10, md: 16 },
          position: 'relative',
        }}
      >
        <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
          <AnimatedReveal direction="scale" duration={1}>
            <Stack alignItems="center" spacing={3} sx={{ textAlign: 'center' }}>
              <Typography
                variant="h2"
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                  fontWeight: 400,
                  lineHeight: 1,
                  letterSpacing: '-0.03em',
                  color: 'text.primary',
                }}
              >
                Veni a conocernos
              </Typography>

              <Divider
                sx={{
                  width: 60,
                  borderColor: 'brand.primary.enabled',
                  borderWidth: 1.5,
                }}
              />

              <Typography
                sx={{
                  color: 'text.secondary',
                  lineHeight: 1.8,
                  fontSize: '1.05rem',
                  maxWidth: 420,
                }}
              >
                La mejor forma de entender Fino es probarlo. Te esperamos con
                el fuego prendido y la plancha caliente.
              </Typography>

              <Typography
                variant="caption"
                sx={{
                  color: 'brand.primary.enabled',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  mt: 2,
                }}
              >
                Palermo &middot; Belgrano &middot; Recoleta
              </Typography>
            </Stack>
          </AnimatedReveal>
        </Container>
      </Stack>
    </Stack>
  );
}
