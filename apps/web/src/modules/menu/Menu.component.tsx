'use client';

import { useState } from 'react';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { AnimatedReveal } from '@/modules/shared/components/AnimatedReveal/AnimatedReveal.component';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

type Badge = 'Bestseller' | 'Nueva' | 'Sin TACC' | 'Veggie';

interface MenuItem {
  name: string;
  description: string;
  price: number;
  badges?: Badge[];
  category: string;
}

interface ComboItem {
  name: string;
  description: string;
  includes: string[];
  originalPrice: number;
  comboPrice: number;
}

interface SideDrinkItem {
  name: string;
  description: string;
  price: number;
  type: 'side' | 'drink';
}

const CATEGORIES = [
  'Clasicas',
  'Smash Burgers',
  'Gourmet',
  'Veggie',
  'Acompañamientos',
  'Bebidas',
] as const;

const BURGERS: MenuItem[] = [
  {
    name: 'La Clasica',
    description:
      'Medallón de 180g de carne angus, lechuga crespa, tomate, cebolla morada, pepinillos y nuestra salsa especial de la casa.',
    price: 4900,
    badges: ['Bestseller'],
    category: 'Clasicas',
  },
  {
    name: 'La Doble Smash',
    description:
      'Doble medallón smash de 100g, queso cheddar fundido, cebolla caramelizada, bacon ahumado y salsa smash.',
    price: 6200,
    badges: ['Bestseller'],
    category: 'Smash Burgers',
  },
  {
    name: 'La Trufa',
    description:
      'Medallón de 200g, crema de trufa negra, brie fundido, rúcula fresca, cebolla crispy y reducción de aceto balsámico.',
    price: 8500,
    badges: ['Nueva'],
    category: 'Gourmet',
  },
  {
    name: 'La BBQ Crispy',
    description:
      'Medallón de 200g, bacon crocante, onion rings artesanales, queso provolone y salsa BBQ ahumada.',
    price: 6800,
    category: 'Clasicas',
  },
  {
    name: 'La Veggie Deluxe',
    description:
      'Medallón de porotos negros y quinoa, palta cremosa, brotes de alfalfa, tomate confitado y mayonesa vegana de chipotle.',
    price: 5900,
    badges: ['Veggie', 'Sin TACC'],
    category: 'Veggie',
  },
  {
    name: 'La Blue Cheese',
    description:
      'Medallón de 200g, queso azul Roquefort derretido, nueces caramelizadas, rúcula y miel de abejas orgánica.',
    price: 7500,
    category: 'Gourmet',
  },
  {
    name: 'La Simple Smash',
    description:
      'Medallón smash de 120g, queso cheddar, pickles, cebolla picada y mostaza americana.',
    price: 4500,
    category: 'Smash Burgers',
  },
  {
    name: 'La Criolla',
    description:
      'Medallón de 200g, chimichurri casero, provoleta grillada, tomate asado y cebolla al rescoldo.',
    price: 6500,
    badges: ['Nueva'],
    category: 'Clasicas',
  },
];

const SIDES_AND_DRINKS: SideDrinkItem[] = [
  {
    name: 'Papas Fino',
    description: 'Bastones gruesos con piel, sal marina y romero',
    price: 2800,
    type: 'side',
  },
  {
    name: 'Aros de Cebolla',
    description: 'Rebozados en cerveza artesanal, con dip de barbacoa',
    price: 2500,
    type: 'side',
  },
  {
    name: 'Nuggets Artesanales',
    description: 'Pollo de campo rebozado en panko con salsa honey mustard',
    price: 3200,
    type: 'side',
  },
  {
    name: 'Ensalada Fresca',
    description: 'Mix de hojas verdes, cherry, palta y vinagreta cítrica',
    price: 2200,
    type: 'side',
  },
  {
    name: 'Coca-Cola',
    description: 'Original, Zero o Sprite — 500ml',
    price: 1500,
    type: 'drink',
  },
  {
    name: 'Cerveza Artesanal IPA',
    description: 'Pinta de 500ml — Cervecería local seleccionada',
    price: 2800,
    type: 'drink',
  },
  {
    name: 'Limonada Casera',
    description: 'Exprimida al momento con menta y jengibre',
    price: 1800,
    type: 'drink',
  },
  {
    name: 'Agua Mineral',
    description: 'Con o sin gas — 500ml',
    price: 1200,
    type: 'drink',
  },
];

const COMBOS: ComboItem[] = [
  {
    name: 'Combo Clasico',
    description: 'El favorito de siempre al mejor precio.',
    includes: ['La Clasica', 'Papas Fino', 'Coca-Cola'],
    originalPrice: 9200,
    comboPrice: 7800,
  },
  {
    name: 'Combo Doble',
    description: 'Para los que van con todo.',
    includes: ['La Doble Smash', 'Papas Fino grandes', 'Cerveza Artesanal IPA'],
    originalPrice: 11800,
    comboPrice: 9900,
  },
  {
    name: 'Combo Veggie',
    description: 'Fresco, saludable y contundente.',
    includes: ['La Veggie Deluxe', 'Ensalada Fresca', 'Limonada Casera'],
    originalPrice: 9900,
    comboPrice: 8200,
  },
];

const BADGE_COLORS: Record<Badge, string> = {
  Bestseller: 'brand.primary.enabled',
  Nueva: 'brand.accent.enabled',
  'Sin TACC': 'states.info.primary',
  Veggie: 'states.positive.primary',
};

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function formatPrice(price: number): string {
  return `$${price.toLocaleString('es-AR')}`;
}

/* ------------------------------------------------------------------ */
/*  Sub-components                                                     */
/* ------------------------------------------------------------------ */

function BurgerCard({ item, index }: { item: MenuItem; index: number }) {
  return (
    <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.name}>
      <AnimatedReveal direction="up" distance={30} duration={0.6} delay={index * 0.08} once>
        <Card
          elevation={0}
          sx={{
            height: '100%',
            backgroundColor: 'surface.container.light',
            border: '1px solid',
            borderColor: 'border.light',
            borderRadius: 3,
            transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1), box-shadow 0.35s cubic-bezier(0.4,0,0.2,1)',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: '0 12px 40px rgba(0,0,0,0.08)',
              borderColor: 'border.default',
            },
          }}
        >
          <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
            <Stack spacing={2} sx={{ height: '100%' }}>
              {/* Header: name + badges */}
              <Stack direction="row" alignItems="flex-start" justifyContent="space-between" gap={1}>
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    color: 'text.primary',
                    fontSize: '1.15rem',
                    lineHeight: 1.3,
                  }}
                >
                  {item.name}
                </Typography>
                {item.badges && item.badges.length > 0 && (
                  <Stack direction="row" gap={0.5} sx={{ flexShrink: 0 }}>
                    {item.badges.map((badge) => (
                      <Chip
                        key={badge}
                        label={badge}
                        size="small"
                        sx={{
                          height: 22,
                          fontSize: '0.65rem',
                          fontWeight: 700,
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase',
                          backgroundColor: BADGE_COLORS[badge],
                          color: 'text.primaryNegative',
                        }}
                      />
                    ))}
                  </Stack>
                )}
              </Stack>

              <Divider sx={{ borderColor: 'border.light' }} />

              {/* Description */}
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  lineHeight: 1.7,
                  fontSize: '0.8125rem',
                  flexGrow: 1,
                }}
              >
                {item.description}
              </Typography>

              {/* Price */}
              <Typography
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.5rem',
                  color: 'brand.primary.enabled',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                }}
              >
                {formatPrice(item.price)}
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      </AnimatedReveal>
    </Grid>
  );
}

function SideDrinkCard({ item, index }: { item: SideDrinkItem; index: number }) {
  return (
    <Grid size={{ xs: 12, sm: 6 }} key={item.name}>
      <AnimatedReveal direction="up" distance={20} duration={0.5} delay={index * 0.06} once>
        <Card
          elevation={0}
          sx={{
            backgroundColor: 'surface.container.light',
            border: '1px solid',
            borderColor: 'border.light',
            borderRadius: 2,
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
            },
          }}
        >
          <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" gap={2}>
              <Stack spacing={0.5} sx={{ minWidth: 0 }}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    color: 'text.primary',
                    fontSize: '0.95rem',
                  }}
                >
                  {item.name}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    fontSize: '0.75rem',
                    lineHeight: 1.5,
                  }}
                >
                  {item.description}
                </Typography>
              </Stack>
              <Typography
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.15rem',
                  color: 'brand.primary.enabled',
                  flexShrink: 0,
                  letterSpacing: '-0.02em',
                }}
              >
                {formatPrice(item.price)}
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      </AnimatedReveal>
    </Grid>
  );
}

function ComboCard({ combo, index }: { combo: ComboItem; index: number }) {
  const savings = combo.originalPrice - combo.comboPrice;

  return (
    <Grid size={{ xs: 12, md: 4 }} key={combo.name}>
      <AnimatedReveal direction="scale" duration={0.6} delay={index * 0.12} once>
        <Card
          elevation={0}
          sx={{
            height: '100%',
            backgroundColor: 'surface.container.light',
            border: '2px dashed',
            borderColor: 'brand.primary.enabled',
            borderRadius: 3,
            position: 'relative',
            overflow: 'visible',
            transition: 'transform 0.35s ease, box-shadow 0.35s ease',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: '0 16px 48px rgba(0,0,0,0.1)',
            },
          }}
        >
          {/* Savings badge */}
          <Chip
            label={`Ahorrás ${formatPrice(savings)}`}
            size="small"
            sx={{
              position: 'absolute',
              top: -12,
              right: 16,
              height: 24,
              fontSize: '0.7rem',
              fontWeight: 800,
              letterSpacing: '0.03em',
              textTransform: 'uppercase',
              backgroundColor: 'brand.primary.enabled',
              color: 'text.primaryNegative',
            }}
          />

          <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
            <Stack spacing={2.5}>
              <Stack spacing={0.5}>
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    color: 'text.primary',
                    fontSize: '1.2rem',
                  }}
                >
                  {combo.name}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    fontSize: '0.8125rem',
                    fontStyle: 'italic',
                  }}
                >
                  {combo.description}
                </Typography>
              </Stack>

              <Divider sx={{ borderColor: 'border.light', borderStyle: 'dashed' }} />

              {/* Includes list */}
              <Stack spacing={1}>
                {combo.includes.map((item) => (
                  <Stack direction="row" alignItems="center" gap={1} key={item}>
                    <Stack
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor: 'brand.primary.enabled',
                        flexShrink: 0,
                      }}
                    />
                    <Typography
                      variant="body2"
                      sx={{ color: 'text.primary', fontSize: '0.85rem' }}
                    >
                      {item}
                    </Typography>
                  </Stack>
                ))}
              </Stack>

              {/* Pricing */}
              <Stack direction="row" alignItems="baseline" gap={1.5}>
                <Typography
                  sx={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '1.75rem',
                    color: 'brand.primary.enabled',
                    letterSpacing: '-0.02em',
                    lineHeight: 1,
                  }}
                >
                  {formatPrice(combo.comboPrice)}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.9rem',
                    color: 'text.disabled',
                    textDecoration: 'line-through',
                    fontWeight: 500,
                  }}
                >
                  {formatPrice(combo.originalPrice)}
                </Typography>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </AnimatedReveal>
    </Grid>
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export function Menu() {
  const [activeCategory, setActiveCategory] = useState<string>('Clasicas');

  const filteredBurgers =
    activeCategory === 'Acompañamientos' || activeCategory === 'Bebidas'
      ? []
      : BURGERS.filter((b) => b.category === activeCategory);

  const filteredSides =
    activeCategory === 'Acompañamientos'
      ? SIDES_AND_DRINKS.filter((i) => i.type === 'side')
      : activeCategory === 'Bebidas'
        ? SIDES_AND_DRINKS.filter((i) => i.type === 'drink')
        : [];

  return (
    <Stack
      component="main"
      sx={{
        backgroundColor: 'surface.container.enabled',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ============================================================ */}
      {/*  SECTION 1 — PAGE HERO                                       */}
      {/* ============================================================ */}
      <Stack
        alignItems="center"
        justifyContent="center"
        sx={{
          position: 'relative',
          py: { xs: 10, md: 14 },
          overflow: 'hidden',
        }}
      >
        {/* Decorative watermark */}
        <Typography
          aria-hidden
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%) rotate(-8deg)',
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(10rem, 22vw, 20rem)',
            fontWeight: 400,
            textTransform: 'uppercase',
            color: 'border.light',
            opacity: 0.2,
            pointerEvents: 'none',
            userSelect: 'none',
            lineHeight: 1,
            letterSpacing: '0.05em',
            whiteSpace: 'nowrap',
          }}
        >
          BURGER
        </Typography>

        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <AnimatedReveal direction="down" distance={20} duration={0.6} once>
            <Typography
              variant="overline"
              sx={{
                color: 'brand.primary.enabled',
                fontWeight: 700,
                letterSpacing: '0.2em',
                fontSize: '0.85rem',
                mb: 1.5,
                display: 'block',
              }}
            >
              Descubri
            </Typography>
          </AnimatedReveal>

          <AnimatedReveal direction="up" distance={40} duration={0.7} delay={0.15} once>
            <Typography
              variant="h1"
              sx={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                textTransform: 'uppercase',
                color: 'text.primary',
                lineHeight: 1,
                letterSpacing: '-0.02em',
                mb: 2,
              }}
            >
              Nuestro Menu
            </Typography>
          </AnimatedReveal>

          <AnimatedReveal direction="fade" duration={0.8} delay={0.35} once>
            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                maxWidth: 520,
                mx: 'auto',
                lineHeight: 1.8,
                fontSize: '1.05rem',
              }}
            >
              Cada hamburguesa es una pieza unica, preparada con ingredientes
              seleccionados y la pasion que nos define desde el primer dia.
            </Typography>
          </AnimatedReveal>
        </Container>
      </Stack>

      {/* ============================================================ */}
      {/*  SECTION 2 — CATEGORY TABS                                   */}
      {/* ============================================================ */}
      <Container maxWidth="lg">
        <AnimatedReveal direction="up" distance={20} duration={0.5} once>
          <Stack
            direction="row"
            alignItems="center"
            gap={1}
            sx={{
              overflowX: 'auto',
              py: 2,
              px: { xs: 0.5, sm: 0 },
              justifyContent: { sm: 'center' },
              scrollbarWidth: 'none',
              '&::-webkit-scrollbar': { display: 'none' },
            }}
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <Chip
                  key={cat}
                  label={cat}
                  clickable
                  onClick={() => setActiveCategory(cat)}
                  sx={{
                    px: 1.5,
                    height: 40,
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    borderRadius: '20px',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                    transition: 'all 0.25s ease',
                    backgroundColor: isActive ? 'brand.primary.enabled' : 'surface.neutral.primary',
                    color: isActive ? 'text.primaryNegative' : 'text.secondary',
                    border: '1px solid',
                    borderColor: isActive ? 'brand.primary.enabled' : 'border.default',
                    '&:hover': {
                      backgroundColor: isActive ? 'brand.primary.hovered' : 'surface.container.low',
                    },
                  }}
                />
              );
            })}
          </Stack>
        </AnimatedReveal>
      </Container>

      {/* ============================================================ */}
      {/*  SECTION 3 — BURGER CARDS (or filtered sides/drinks)         */}
      {/* ============================================================ */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        {filteredBurgers.length > 0 && (
          <Grid container spacing={3}>
            {filteredBurgers.map((item, i) => (
              <BurgerCard key={item.name} item={item} index={i} />
            ))}
          </Grid>
        )}

        {filteredSides.length > 0 && (
          <Grid container spacing={2.5}>
            {filteredSides.map((item, i) => (
              <SideDrinkCard key={item.name} item={item} index={i} />
            ))}
          </Grid>
        )}
      </Container>

      {/* ============================================================ */}
      {/*  SECTION 4 — SIDES & DRINKS (always-visible overview)        */}
      {/* ============================================================ */}
      <Stack sx={{ backgroundColor: 'surface.neutral.primary', py: { xs: 8, md: 10 } }}>
        <Container maxWidth="lg">
          <AnimatedReveal direction="up" distance={25} duration={0.6} once>
            <Stack alignItems="center" sx={{ mb: 5 }}>
              <Typography
                variant="overline"
                sx={{
                  color: 'brand.primary.enabled',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  fontSize: '0.75rem',
                  mb: 1,
                }}
              >
                Para acompañar
              </Typography>
              <Typography
                variant="h3"
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                  textTransform: 'uppercase',
                  color: 'text.primary',
                  textAlign: 'center',
                }}
              >
                Acompañamientos y Bebidas
              </Typography>
            </Stack>
          </AnimatedReveal>

          {/* Sides */}
          <Stack spacing={1.5} sx={{ mb: 5 }}>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                color: 'text.primary',
                fontSize: '1.1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Acompañamientos
            </Typography>
            <Grid container spacing={2}>
              {SIDES_AND_DRINKS.filter((i) => i.type === 'side').map((item, idx) => (
                <SideDrinkCard key={item.name} item={item} index={idx} />
              ))}
            </Grid>
          </Stack>

          {/* Drinks */}
          <Stack spacing={1.5}>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                color: 'text.primary',
                fontSize: '1.1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Bebidas
            </Typography>
            <Grid container spacing={2}>
              {SIDES_AND_DRINKS.filter((i) => i.type === 'drink').map((item, idx) => (
                <SideDrinkCard key={item.name} item={item} index={idx} />
              ))}
            </Grid>
          </Stack>
        </Container>
      </Stack>

      {/* ============================================================ */}
      {/*  SECTION 5 — COMBOS                                          */}
      {/* ============================================================ */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 10 } }}>
        <AnimatedReveal direction="up" distance={25} duration={0.6} once>
          <Stack alignItems="center" sx={{ mb: 6 }}>
            <Typography
              variant="overline"
              sx={{
                color: 'brand.primary.enabled',
                fontWeight: 700,
                letterSpacing: '0.15em',
                fontSize: '0.75rem',
                mb: 1,
              }}
            >
              Mejor precio
            </Typography>
            <Typography
              variant="h3"
              sx={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                textTransform: 'uppercase',
                color: 'text.primary',
                textAlign: 'center',
                mb: 1,
              }}
            >
              Nuestros Combos
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                fontSize: '0.95rem',
                textAlign: 'center',
                maxWidth: 420,
              }}
            >
              Armate tu combo favorito y aprovecha los mejores precios.
            </Typography>
          </Stack>
        </AnimatedReveal>

        <Grid container spacing={3}>
          {COMBOS.map((combo, i) => (
            <ComboCard key={combo.name} combo={combo} index={i} />
          ))}
        </Grid>
      </Container>

      {/* ============================================================ */}
      {/*  SECTION 6 — DIETARY INFO                                    */}
      {/* ============================================================ */}
      <Stack sx={{ backgroundColor: 'surface.neutral.primary', py: { xs: 5, md: 6 } }}>
        <Container maxWidth="md">
          <AnimatedReveal direction="fade" duration={0.6} once>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              alignItems="center"
              justifyContent="center"
              gap={2}
              sx={{
                p: 3,
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'border.default',
                backgroundColor: 'surface.container.light',
              }}
            >
              <InfoOutlinedIcon
                sx={{
                  color: 'brand.primary.enabled',
                  fontSize: '1.75rem',
                  flexShrink: 0,
                }}
              />
              <Stack spacing={0.5} alignItems={{ xs: 'center', sm: 'flex-start' }}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    color: 'text.primary',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                  }}
                >
                  Informacion alimentaria
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    fontSize: '0.8125rem',
                    lineHeight: 1.6,
                    textAlign: { xs: 'center', sm: 'left' },
                  }}
                >
                  Consulta por opciones sin TACC, veganas y alergenos.
                  Nuestro equipo esta preparado para asesorarte con cualquier
                  necesidad alimentaria.
                </Typography>
              </Stack>
              <Button
                variant="outlined"
                size="small"
                sx={{
                  flexShrink: 0,
                  borderColor: 'brand.primary.enabled',
                  color: 'brand.primary.enabled',
                  fontWeight: 600,
                  textTransform: 'none',
                  borderRadius: 2,
                  '&:hover': {
                    borderColor: 'brand.primary.hovered',
                    backgroundColor: 'surface.neutral.primary',
                  },
                }}
              >
                Consultanos
              </Button>
            </Stack>
          </AnimatedReveal>
        </Container>
      </Stack>
    </Stack>
  );
}
