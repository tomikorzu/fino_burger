'use client';

import { useState } from 'react';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Collapse from '@mui/material/Collapse';
import MuiLink from '@mui/material/Link';
import IconButton from '@mui/material/IconButton';
import EmailIcon from '@mui/icons-material/Email';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import InstagramIcon from '@mui/icons-material/Instagram';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PlaceIcon from '@mui/icons-material/Place';
import { AnimatedReveal } from '@/modules/shared/components/AnimatedReveal/AnimatedReveal.component';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const CONTACT_CHANNELS = [
  {
    icon: EmailIcon,
    label: 'Email',
    value: 'info@finoburger.com',
    href: 'mailto:info@finoburger.com',
  },
  {
    icon: WhatsAppIcon,
    label: 'WhatsApp',
    value: '+54 11 1234-5678',
    href: 'https://wa.me/541112345678',
    external: true,
  },
  {
    icon: InstagramIcon,
    label: 'Instagram',
    value: '@finoburger',
    href: 'https://instagram.com/finoburger',
    external: true,
  },
  {
    icon: PlaceIcon,
    label: 'Direccion',
    value: 'Av. Corrientes 1234, CABA',
    href: 'https://maps.google.com/?q=Av+Corrientes+1234+Buenos+Aires',
    external: true,
  },
] as const;

const FAQ_ITEMS = [
  {
    question: '\u00bfHacen delivery?',
    answer:
      'Si, hacemos delivery a traves de nuestra app y por las principales plataformas. Tambien podes pedir por WhatsApp y te lo llevamos.',
  },
  {
    question: '\u00bfTienen opciones veganas?',
    answer:
      'Por supuesto. Contamos con hamburguesas de lentejas, garbanzos y Beyond Meat. Todos nuestros panes se hacen artesanalmente y tenemos opciones sin TACC tambien.',
  },
  {
    question: '\u00bfPuedo hacer pedidos para eventos?',
    answer:
      'Si, armamos catering para eventos corporativos, cumpleanos y celebraciones. Contactanos con al menos 48hs de anticipacion para coordinar.',
  },
  {
    question: '\u00bfAceptan reservas online?',
    answer:
      'Si, podes reservar directamente desde nuestra seccion de Reservas en la web o escribiendonos por WhatsApp. Te confirmamos en minutos.',
  },
] as const;

/* ------------------------------------------------------------------ */
/*  FAQ Item                                                           */
/* ------------------------------------------------------------------ */

function FaqItem({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <AnimatedReveal direction="up" distance={20} duration={0.6} delay={index * 0.08}>
      <Stack
        sx={{
          border: '1px solid',
          borderColor: open ? 'brand.primary.enabled' : 'border.default',
          borderRadius: 2.5,
          overflow: 'hidden',
          transition: 'border-color 0.3s ease',
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          onClick={() => setOpen(!open)}
          sx={{
            px: 3,
            py: 2.5,
            cursor: 'pointer',
            '&:hover': { backgroundColor: 'surface.neutral.primary' },
            transition: 'background-color 0.2s ease',
          }}
        >
          <Typography
            variant="body1"
            sx={{ fontWeight: 600, color: 'text.primary', pr: 2 }}
          >
            {question}
          </Typography>
          <IconButton
            size="small"
            sx={{
              color: 'brand.primary.enabled',
              transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease',
              flexShrink: 0,
            }}
          >
            <ExpandMoreIcon />
          </IconButton>
        </Stack>
        <Collapse in={open}>
          <Stack sx={{ px: 3, pb: 3 }}>
            <Typography
              variant="body2"
              sx={{ color: 'text.secondary', lineHeight: 1.8 }}
            >
              {answer}
            </Typography>
          </Stack>
        </Collapse>
      </Stack>
    </AnimatedReveal>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function Contact() {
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
          CONTACTO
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
                Hablemos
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
                CONTACTO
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
                Consultas, sugerencias, catering o lo que necesites.
                Estamos para ayudarte.
              </Typography>
            </AnimatedReveal>
          </Stack>
        </Container>
      </Stack>

      {/* ========== CONTACT FORM + INFO ========== */}
      <Container maxWidth="lg" sx={{ pb: { xs: 10, md: 14 } }}>
        <Grid container spacing={{ xs: 4, md: 6 }}>
          {/* Left: form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <AnimatedReveal direction="left" distance={30} duration={0.8}>
              <Card
                elevation={0}
                sx={{
                  backgroundColor: 'surface.container.light',
                  border: '1px solid',
                  borderColor: 'border.default',
                  borderRadius: 3,
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 5 } }}>
                  <Stack spacing={3.5}>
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
                        Envianos un mensaje
                      </Typography>
                      <Divider
                        sx={{ borderColor: 'brand.primary.enabled', width: 48, borderWidth: 1.5 }}
                      />
                    </Stack>

                    <TextField label="Nombre" fullWidth variant="outlined" />
                    <TextField label="Email" type="email" fullWidth variant="outlined" />
                    <TextField label="Asunto" fullWidth variant="outlined" />
                    <TextField
                      label="Mensaje"
                      multiline
                      rows={5}
                      fullWidth
                      variant="outlined"
                      placeholder="Contanos en que podemos ayudarte..."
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
                      Enviar Mensaje
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </AnimatedReveal>
          </Grid>

          {/* Right: contact info */}
          <Grid size={{ xs: 12, md: 5 }}>
            <AnimatedReveal direction="right" distance={30} duration={0.8} delay={0.15}>
              <Stack spacing={4}>
                <Stack spacing={1}>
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
                    Otras vias
                  </Typography>
                  <Divider
                    sx={{ borderColor: 'brand.primary.enabled', width: 48, borderWidth: 1.5 }}
                  />
                </Stack>

                <Stack spacing={3}>
                  {CONTACT_CHANNELS.map(({ icon: Icon, label, value, href, ...rest }) => (
                    <Stack key={label} direction="row" alignItems="center" spacing={2}>
                      <Stack
                        alignItems="center"
                        justifyContent="center"
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 2,
                          backgroundColor: 'surface.neutral.primary',
                          flexShrink: 0,
                        }}
                      >
                        <Icon sx={{ color: 'brand.primary.enabled', fontSize: '1.3rem' }} />
                      </Stack>
                      <Stack spacing={0.25}>
                        <Typography
                          variant="caption"
                          sx={{
                            color: 'text.secondary',
                            fontWeight: 600,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            fontSize: '0.7rem',
                          }}
                        >
                          {label}
                        </Typography>
                        <MuiLink
                          href={href}
                          {...('external' in rest
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                          underline="none"
                          sx={{
                            color: 'text.primary',
                            fontWeight: 500,
                            fontSize: '0.95rem',
                            transition: 'color 0.3s ease',
                            '&:hover': { color: 'brand.primary.enabled' },
                          }}
                        >
                          {value}
                        </MuiLink>
                      </Stack>
                    </Stack>
                  ))}
                </Stack>

                {/* Hours aside */}
                <Stack
                  spacing={1.5}
                  sx={{
                    p: 3,
                    borderRadius: 2.5,
                    backgroundColor: 'surface.neutral.primary',
                  }}
                >
                  <Typography
                    variant="overline"
                    sx={{
                      color: 'brand.primary.enabled',
                      fontWeight: 700,
                      letterSpacing: '0.15em',
                      fontSize: '0.7rem',
                    }}
                  >
                    Horarios de atencion
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                    Lunes a Jueves: 12:00 — 23:00
                    <br />
                    Viernes y Sabado: 12:00 — 01:00
                    <br />
                    Domingo: 12:00 — 22:00
                  </Typography>
                </Stack>
              </Stack>
            </AnimatedReveal>
          </Grid>
        </Grid>
      </Container>

      {/* ========== FAQ ========== */}
      <Stack sx={{ backgroundColor: 'surface.neutral.primary', py: { xs: 10, md: 14 } }}>
        <Container maxWidth="md">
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
              Preguntas Frecuentes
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
              Dudas comunes
            </Typography>
          </AnimatedReveal>

          <Stack spacing={2}>
            {FAQ_ITEMS.map((item, index) => (
              <FaqItem
                key={item.question}
                question={item.question}
                answer={item.answer}
                index={index}
              />
            ))}
          </Stack>
        </Container>
      </Stack>

      {/* ========== MAP PLACEHOLDER ========== */}
      <Container maxWidth="lg" sx={{ py: { xs: 10, md: 14 } }}>
        <AnimatedReveal direction="up" distance={30} duration={0.8}>
          <Stack spacing={3} alignItems="center">
            <Typography
              variant="overline"
              sx={{
                color: 'brand.primary.enabled',
                fontWeight: 700,
                letterSpacing: '0.2em',
                fontSize: '0.75rem',
              }}
            >
              Encontranos
            </Typography>

            <Card
              elevation={0}
              sx={{
                width: '100%',
                backgroundColor: 'surface.neutral.primary',
                border: '1px solid',
                borderColor: 'border.default',
                borderRadius: 3,
                minHeight: 360,
              }}
            >
              <CardContent
                sx={{
                  display: 'flex',
                  height: '100%',
                  minHeight: 360,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Stack alignItems="center" spacing={2}>
                  <PlaceIcon sx={{ fontSize: '3rem', color: 'border.default' }} />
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
                    sx={{ color: 'text.secondary', opacity: 0.7 }}
                  >
                    Av. Corrientes 1234, CABA, Buenos Aires
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </AnimatedReveal>
      </Container>
    </Stack>
  );
}
