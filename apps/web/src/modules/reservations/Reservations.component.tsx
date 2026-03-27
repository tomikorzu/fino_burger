'use client';

import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { AnimatedReveal } from '@/modules/shared/components/AnimatedReveal/AnimatedReveal.component';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const INFO_CARDS = [
  {
    number: '01',
    title: 'Horarios de Reserva',
    lines: ['Lunes a Jueves: 12:00 — 22:00', 'Viernes a Domingo: 12:00 — 00:00'],
  },
  {
    number: '02',
    title: 'Grupos Grandes',
    lines: [
      'Para grupos de 8 o mas personas,',
      'contactanos directamente por WhatsApp',
      'o telefono para coordinar tu visita.',
    ],
  },
  {
    number: '03',
    title: 'Cancelacion',
    lines: [
      'Podes cancelar sin cargo hasta',
      '1 hora antes de la reserva.',
      'Despues de ese plazo, consultar.',
    ],
  },
] as const;

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function Reservations() {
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
        {/* Decorative watermark */}
        <Typography
          aria-hidden
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(8rem, 20vw, 18rem)',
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
          RESERVAS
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
                Asegura Tu Lugar
              </Typography>
            </AnimatedReveal>

            <AnimatedReveal direction="up" distance={40} duration={0.8} delay={0.1}>
              <Typography
                variant="h1"
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(3rem, 10vw, 7rem)',
                  fontWeight: 400,
                  textTransform: 'uppercase',
                  color: 'text.primary',
                  textAlign: 'center',
                  lineHeight: 0.9,
                  letterSpacing: '-0.02em',
                }}
              >
                RESERVAS
              </Typography>
            </AnimatedReveal>

            <AnimatedReveal direction="up" distance={20} duration={0.7} delay={0.25}>
              <Typography
                variant="body1"
                sx={{
                  color: 'text.secondary',
                  textAlign: 'center',
                  maxWidth: 520,
                  lineHeight: 1.7,
                  fontSize: '1.05rem',
                }}
              >
                Reserva tu mesa online y asegurate la mejor experiencia
                gastronomica de Buenos Aires. Simple, rapido, sin vueltas.
              </Typography>
            </AnimatedReveal>
          </Stack>
        </Container>
      </Stack>

      {/* ========== RESERVATION FORM ========== */}
      <Container maxWidth="sm" sx={{ pb: { xs: 10, md: 14 } }}>
        <AnimatedReveal direction="up" distance={30} duration={0.8} delay={0.1}>
          <Card
            elevation={0}
            sx={{
              backgroundColor: 'surface.container.light',
              border: '1px solid',
              borderColor: 'border.default',
              borderRadius: 3,
              overflow: 'visible',
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 5 } }}>
              <Stack spacing={3.5}>
                {/* Form header */}
                <Stack spacing={1} sx={{ mb: 1 }}>
                  <Typography
                    variant="h5"
                    sx={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 400,
                      color: 'text.primary',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                  >
                    Completa tus datos
                  </Typography>
                  <Divider sx={{ borderColor: 'brand.primary.enabled', width: 48, borderWidth: 1.5 }} />
                </Stack>

                {/* Fields */}
                <TextField label="Nombre completo" fullWidth variant="outlined" />
                <TextField label="Email" type="email" fullWidth variant="outlined" />
                <TextField label="Telefono" type="tel" fullWidth variant="outlined" />

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <TextField
                    label="Fecha"
                    type="date"
                    fullWidth
                    variant="outlined"
                    slotProps={{ inputLabel: { shrink: true } }}
                  />
                  <TextField
                    label="Hora"
                    type="time"
                    fullWidth
                    variant="outlined"
                    slotProps={{ inputLabel: { shrink: true } }}
                  />
                </Stack>

                <TextField
                  label="Cantidad de personas"
                  type="number"
                  fullWidth
                  variant="outlined"
                  slotProps={{ htmlInput: { min: 1, max: 20 } }}
                />

                <TextField
                  label="Comentarios"
                  multiline
                  rows={3}
                  fullWidth
                  variant="outlined"
                  placeholder="Alergias, cumpleanos, pedidos especiales..."
                />

                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  sx={{
                    mt: 1,
                    py: 1.6,
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  Confirmar Reserva
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </AnimatedReveal>
      </Container>

      {/* ========== INFO CARDS ========== */}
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
              Informacion Util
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
              Antes de reservar
            </Typography>
          </AnimatedReveal>

          <Grid container spacing={3}>
            {INFO_CARDS.map((card, index) => (
              <Grid key={card.number} size={{ xs: 12, md: 4 }}>
                <AnimatedReveal direction="up" distance={30} duration={0.7} delay={index * 0.12}>
                  <Card
                    elevation={0}
                    sx={{
                      backgroundColor: 'surface.container.light',
                      border: '1px solid',
                      borderColor: 'border.default',
                      borderRadius: 3,
                      height: '100%',
                      transition: 'border-color 0.3s ease, transform 0.3s ease',
                      '&:hover': {
                        borderColor: 'brand.primary.enabled',
                        transform: 'translateY(-4px)',
                      },
                    }}
                  >
                    <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                      <Stack spacing={2}>
                        <Typography
                          sx={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '3.5rem',
                            fontWeight: 400,
                            lineHeight: 1,
                            color: 'border.light',
                            letterSpacing: '-0.02em',
                          }}
                        >
                          {card.number}
                        </Typography>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 700,
                            color: 'text.primary',
                            fontSize: '1.05rem',
                          }}
                        >
                          {card.title}
                        </Typography>
                        <Stack spacing={0.25}>
                          {card.lines.map((line) => (
                            <Typography
                              key={line}
                              variant="body2"
                              sx={{ color: 'text.secondary', lineHeight: 1.7 }}
                            >
                              {line}
                            </Typography>
                          ))}
                        </Stack>
                      </Stack>
                    </CardContent>
                  </Card>
                </AnimatedReveal>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Stack>

      {/* ========== WHATSAPP CTA ========== */}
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
            {/* Subtle decorative accent */}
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
              Tambien podes reservar por WhatsApp
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                maxWidth: 420,
                lineHeight: 1.7,
              }}
            >
              Si preferis, escribinos directamente y te confirmamos la reserva al instante.
            </Typography>

            <Button
              variant="contained"
              size="large"
              href="https://wa.me/541112345678?text=Hola%21%20Quiero%20reservar%20una%20mesa"
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<WhatsAppIcon />}
              sx={{
                py: 1.5,
                px: 4,
                fontWeight: 700,
                fontSize: '0.9rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                backgroundColor: '#25D366',
                color: '#FFFFFF',
                '&:hover': {
                  backgroundColor: '#1EBE5A',
                  transform: 'translateY(-2px)',
                },
                transition: 'background-color 0.3s ease, transform 0.3s ease',
              }}
            >
              Reservar por WhatsApp
            </Button>
          </Stack>
        </AnimatedReveal>
      </Container>
    </Stack>
  );
}
