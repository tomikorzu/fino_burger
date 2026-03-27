# Fino Burger — Web

Next.js frontend for the Fino Burger restaurant website.

## Stack

- **Next.js 16** (App Router, Server Components by default)
- **React 19**
- **MUI 7** (CSS Variables mode for flicker-free dark/light switching)
- **GSAP 3.14** + ScrollTrigger (scroll-driven animations)
- **Zustand 5** (client state management)
- **React Hook Form + Zod** (form handling and validation)

## Project Structure

```
src/
├── app/                        → App Router pages
│   ├── layout.tsx
│   ├── page.tsx                → Home
│   ├── not-found.tsx           → 404
│   ├── about/page.tsx
│   ├── menu/page.tsx
│   ├── contact/page.tsx
│   ├── reservations/page.tsx
│   └── locations/page.tsx
├── modules/
│   ├── home/
│   │   ├── Home.component.tsx
│   │   ├── Home.constants.ts
│   │   ├── components/
│   │   ├── hooks/
│   │   └── utils/
│   ├── about/                  → Same pattern as home
│   ├── menu/
│   ├── contact/
│   ├── reservations/
│   ├── locations/
│   └── shared/
│       ├── components/
│       │   ├── Header/
│       │   ├── Footer/
│       │   ├── TopBar/
│       │   ├── Logo/
│       │   ├── AnimatedReveal/
│       │   ├── InitialLoader/
│       │   ├── MobileDrawer/
│       │   ├── ThemeToggle/
│       │   └── feedback/
│       ├── hooks/
│       │   ├── useGsapReveal.hook.ts
│       │   ├── useGsapTimeline.hook.ts
│       │   └── useScrollDirection.hook.ts
│       ├── stores/
│       │   ├── useThemeStore.store.ts
│       │   └── useUIStore.store.ts
│       ├── providers/
│       │   ├── AppProviders.provider.tsx
│       │   ├── GsapProvider.provider.tsx
│       │   └── ThemeProvider.provider.tsx
│       └── constants/
│           └── navigation.constants.ts
└── theme/
    ├── primitives.ts           → Re-exports from @fino-burger/design-tokens
    ├── tokens/
    │   ├── tokens.light.ts     → Light mode semantic tokens
    │   └── tokens.dark.ts      → Dark mode semantic tokens
    ├── palette.ts              → Tokens → MUI palette factory
    ├── mui-augmentation.d.ts   → MUI module augmentation
    ├── typography.ts
    ├── theme.ts                → Final createTheme call
    ├── colorSchemes/
    │   ├── light.ts
    │   └── dark.ts
    ├── components/             → MUI component overrides
    │   ├── MuiButton/
    │   ├── MuiCard.ts
    │   ├── MuiChip.ts
    │   ├── MuiAlert.ts
    │   ├── MuiAppBar.ts
    │   ├── MuiDialog.ts
    │   ├── MuiDivider.ts
    │   ├── MuiIconButton.ts
    │   ├── MuiTextField.ts
    │   ├── MuiTooltip.ts
    │   └── MuiTypography.ts
    └── fonts/                  → next/font/google setup
```

## File Naming Convention

| Type | Pattern | Example |
|------|---------|---------|
| Component | `Name.component.tsx` | `Header.component.tsx` |
| Hook | `useName.hook.ts` | `useGsapReveal.hook.ts` |
| Store | `useName.store.ts` | `useThemeStore.store.ts` |
| Constants | `name.constants.ts` | `navigation.constants.ts` |
| Provider | `Name.provider.tsx` | `AppProviders.provider.tsx` |
| Utility | `name.util.ts` | `format.util.ts` |

## Module Pattern

Each feature module (home, about, menu, etc.) follows the same structure:

1. A **root component** (`Home.component.tsx`) that composes the page.
2. A **constants file** (`Home.constants.ts`) for static data.
3. Subfolders for **components/**, **hooks/**, and **utils/** as needed.

App Router pages (`src/app/**/page.tsx`) only import and render the module's root component. All logic and UI lives inside the module.

The **shared** module contains cross-cutting concerns: layout components (Header, Footer, TopBar), animation hooks, state stores, providers, and navigation constants.

## Theme System

The theme follows a strict layered architecture:

```
Primitives (raw colors)
    ↓
Semantic Tokens (brand, surface, text, border, states)
    ↓
MUI Palette (factory function converts tokens to MUI format)
    ↓
Theme (createTheme with CSS Variables + color schemes)
    ↓
Component Overrides (MUI components styled via theme tokens)
```

**Key details:**

- Uses MUI v7 **CSS Variables mode** for flicker-free dark/light switching (`data-color-scheme` attribute).
- Custom palette keys are typed via **MUI module augmentation** in `mui-augmentation.d.ts` — supports `brand`, `surface`, `border`, `states`, `buttons`, `navigation`, `icons`, `textFields`, `chips`, `toasts`, and more.
- All component styling is done through **theme overrides** in `theme/components/`. No inline hex colors anywhere.
- Fonts: **Bebas Neue** (display/headings), **Inter** (body text).
- Design tokens in `@fino-burger/design-tokens` are the single source of truth shared with mobile.

## GSAP Animations

All animations are Client Components (`'use client'`).

| API | Purpose |
|-----|---------|
| `useGsapReveal(ref, options)` | ScrollTrigger reveal that reverses on scroll-up by default |
| `useGsapTimeline(scope, builder)` | Orchestrated multi-step animation sequences |
| `AnimatedReveal` | Declarative wrapper component for simple reveals |

- GSAP plugins are registered once in `GsapProvider`.
- All animations **respect `prefers-reduced-motion`** and are disabled when the user prefers reduced motion.

## State Management

Zustand stores are imported directly (no Provider wrapper needed):

| Store | Purpose |
|-------|---------|
| `useThemeStore` | Theme mode preference (light / dark / system) with `persist` middleware |
| `useUIStore` | UI state such as mobile drawer open/closed |

## Key Conventions

- **Server Components by default.** Only add `'use client'` when the component needs interactivity, hooks, or GSAP.
- **Stack over Box** for layouts. Use `direction`, `alignItems`, `spacing`/`gap` props.
- **Direct MUI imports** for tree-shaking: `import Button from '@mui/material/Button'`.
- **React Hook Form + Zod** for all forms. Schemas come from `@fino-burger/shared`.
- **NextLink** for all internal navigation.
- **No inline hex colors.** Always use `theme.palette.*` or `sx` with theme references.

## Scripts

```bash
# Development
pnpm dev:web

# Build
pnpm --filter web build

# Lint
pnpm --filter web lint

# Type-check
pnpm --filter web typecheck
```
