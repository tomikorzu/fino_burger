# Fino Burger - Project Documentation

## Overview
Restaurant website, mobile app, API and CMS for "Fino Burger" hamburger restaurant.

## Architecture
Turborepo monorepo with pnpm workspaces.

### Apps
| App | Path | Stack | Port |
|-----|------|-------|------|
| **web** | `apps/web` | Next.js 16, MUI 7, GSAP, Zustand, RHF + Zod | 3000 |
| **api** | `apps/api` | NestJS 11, Prisma 7, PostgreSQL 18, Redis | 3001 |
| **cms** | `apps/cms` | Strapi 5 | 1337 |
| **mobile** | `apps/mobile` | Expo 55, NativeWind 4, Expo Router 4, Zustand, RHF + Zod | 8081 |

### Packages
| Package | Path | Purpose |
|---------|------|---------|
| **@fino-burger/shared** | `packages/shared` | DTOs, Zod schemas, enums, utils shared across all apps |
| **@fino-burger/design-tokens** | `packages/design-tokens` | Color primitives, spacing, typography, border radius |
| **@fino-burger/tsconfig** | `packages/tsconfig` | Shared TypeScript configurations |
| **@fino-burger/eslint-config** | `packages/eslint-config` | Shared ESLint configuration |

## Commands
All commands run from the monorepo root via pnpm:

```bash
pnpm dev              # Run all apps in development
pnpm dev:web          # Run only the web app
pnpm dev:api          # Run only the API
pnpm dev:cms          # Run only the CMS
pnpm dev:mobile       # Run only the mobile app
pnpm build            # Build all apps
pnpm lint             # Lint all apps
pnpm test             # Test all apps
pnpm typecheck        # Type-check all apps
```

### Docker (local infra)
```bash
docker-compose up -d          # Start PostgreSQL + Redis + Adminer
docker-compose down           # Stop all services
```
- PostgreSQL: `localhost:5432` (user: finoburger, pass: finoburger_dev)
- Redis: `localhost:6379`
- Adminer (DB GUI): `http://localhost:8080`

## Frontend (apps/web) Conventions

### File Structure
```
src/
  app/           → Next.js App Router pages (Server Components by default)
  modules/       → Feature modules (home, menu, reservations, contact, about)
    shared/      → Shared components, hooks, stores, providers, utils
  theme/         → MUI theme system
```

### Theme System
The theme follows a strict layered architecture:
1. **`primitives.ts`** → Raw colors: neutral, red, yellow, green, blue (50-1000 scale)
2. **`tokens/tokens.light.ts` & `tokens.dark.ts`** → Semantic tokens: brand, surface, text, border, states, buttons, navigation, icons
3. **`palette.ts`** → Factory converting tokens to MUI palette
4. **`palette.d.ts`** → MUI module augmentation for custom palette keys
5. **`theme.ts`** → `createTheme({ cssVariables: true, colorSchemes: { light, dark } })`
6. **`components/`** → MUI component overrides referencing theme tokens

**Rules:**
- NEVER use inline hex colors in components — always reference theme tokens via `sx` prop or `theme.palette`
- All MUI components must be styled via theme overrides, not inline styles
- Dark/light mode uses MUI v7 CSS Variables mode (`data-color-scheme` attribute)
- Design tokens in `packages/design-tokens` are the single source of truth for both web and mobile

### Animations (GSAP)
- `useGsapReveal(ref, options)` → Primary hook for ScrollTrigger reveals
- `useGsapTimeline(scope, builder)` → Orchestrated multi-step animations
- `AnimatedReveal` → Declarative wrapper component
- All animations MUST respect `prefers-reduced-motion`
- GSAP plugins registered once in `GsapProvider`
- Import GSAP only in Client Components (`'use client'`)

### State Management (Zustand)
- Stores live in `src/modules/shared/stores/`
- Use `persist` middleware for theme preference and cart
- No provider needed — import stores directly
- Keep stores small and focused (one per domain)

### Forms
- Always use React Hook Form + Zod resolver
- Zod schemas live in `packages/shared/src/schemas.ts` (shared with API)
- Use `Controller` for MUI components

### Components
- Server Components by default, `'use client'` only when needed (interactivity, hooks, GSAP)
- Import MUI components directly: `import Button from '@mui/material/Button'` (tree-shaking)
- Reusable components go in `modules/shared/components/`
- Feature-specific components go in their module's `components/` folder

## Backend (apps/api) Conventions

### File Structure
```
src/
  main.ts             → Bootstrap (Helmet, CORS, versioning, Swagger, pipes)
  app.module.ts       → Root module
  common/             → Decorators, filters, guards, interceptors, pipes, middleware
  config/             → ConfigModule with Joi validation
  prisma/             → Global PrismaModule
  modules/            → Feature modules (auth, users, menu, categories, reservations, orders, contact, reviews, upload, health)
  mail/               → Email templates (Handlebars)
```

### API Design
- All endpoints under `/api/v1/`
- URI-based versioning
- Swagger at `/api/docs`
- Standard response shape via `TransformInterceptor`
- Pagination via `?page=1&limit=20`

### Security (CRITICAL)
- Helmet enabled for security headers
- CORS restricted to `FRONTEND_URL` only
- Rate limiting: 10 req/min on auth routes, 60 req/min global
- JWT access tokens: 15min expiry
- JWT refresh tokens: 7d expiry, httpOnly cookie, hashed in DB
- Passwords: bcrypt with cost factor 12
- Global `ValidationPipe` with `whitelist: true` and `forbidNonWhitelisted: true`
- Prisma exception filter to prevent DB error leaks
- User input sanitized with `sanitize-html` (reviews, contact messages)
- S3 bucket: private, presigned URLs only
- Environment variables validated at startup with Joi
- NEVER log passwords, tokens, or PII
- NEVER expose internal errors in production

### Prisma
- Schema at `apps/api/prisma/schema.prisma`
- Field names: camelCase in TS, snake_case in DB via `@map`
- IDs: `cuid()` (shorter, URL-safe, sortable)
- Money: `Decimal(10, 2)` (never floats)
- Run migrations: `pnpm --filter api prisma migrate dev`
- Generate client: `pnpm --filter api prisma generate`

### Auth Flow
1. `POST /auth/login` → Returns access token (body) + refresh token (httpOnly cookie)
2. `POST /auth/refresh` → Rotates refresh token
3. `POST /auth/logout` → Invalidates refresh token
4. Guards: `@Public()` decorator to bypass JWT guard on public endpoints

### Roles
- `SUPER_ADMIN` → Full access, can create admins
- `ADMIN` → Can manage menu, reservations, orders, reviews, users
- `STAFF` → Can view/update reservations and orders

## CMS (apps/cms) Conventions

### Content Responsibility Split
- **Strapi manages**: Hero sections, About page, Promotions, Gallery, FAQ, Team members, Location/hours, Site settings
- **NestJS manages**: Menu items, Reservations, Orders, Contact submissions, Reviews, Users

### Connection Pattern
- Next.js fetches Strapi at **build-time** (SSG/ISR) for editorial content
- Next.js fetches NestJS at **runtime** for transactional data
- Mobile fetches NestJS exclusively at runtime

## Mobile (apps/mobile) Conventions

### File Structure
```
app/                → Expo Router file-based routing
  (auth)/           → Auth stack (login, register)
  (tabs)/           → Bottom tabs (Home, Menu, Orders, Profile)
src/
  api/              → Axios client + endpoint functions
  stores/           → Zustand stores
  hooks/            → Custom hooks
  components/       → UI components (NativeWind styled)
  lib/              → Storage, notifications, constants
  theme/            → Re-exports from @fino-burger/design-tokens
```

### Navigation
4 bottom tabs: Home, Menu, Orders, Profile
Auth flow shown when unauthenticated.

### Styling
- NativeWind (Tailwind CSS for React Native)
- Shares `tailwind.config` base with web via `packages/design-tokens`
- Animations: React Native Reanimated + Moti

### State
- Zustand for client state (auth, cart, UI)
- React Query (@tanstack/react-query) for server state
- Zustand `persist` middleware with AsyncStorage for cart
- `expo-secure-store` for JWT tokens (Keychain / EncryptedSharedPreferences)

### Push Notifications
- `expo-notifications` for FCM (Android) + APNs (iOS)
- NestJS sends pushes via Expo Push Service
- Deep links: `finoburger://order/:id`, `finoburger://reservation/:id`

## Deploy

### Infrastructure
| Service | Host | Notes |
|---------|------|-------|
| Frontend (web) | Vercel | Free tier |
| API (NestJS) | AWS EC2 t2.micro | Docker, free 12 months |
| CMS (Strapi) | AWS EC2 t2.micro | Docker, same or separate instance |
| Database | AWS RDS db.t3.micro | PostgreSQL, free 12 months |
| Media | AWS S3 | Presigned URLs via CloudFront |
| CDN | AWS CloudFront | 1TB/mo free 12 months |
| Mobile | EAS Build + Submit | App Store + Google Play |

### Environment
- Copy `.env.example` to `.env` and fill in values
- NEVER commit `.env` files
- Use EAS Secrets for mobile app environment variables

## Code Quality Rules
1. **Reuse first** — Check `packages/shared` and `modules/shared` before creating new utilities
2. **Type everything** — No `any` unless absolutely necessary
3. **Validate at boundaries** — Zod schemas from `@fino-burger/shared` at API endpoints and form submissions
4. **One source of truth** — Types, schemas, tokens defined once, consumed everywhere
5. **Server Components by default** — `'use client'` only when interactivity is needed
6. **No inline colors** — All colors via theme tokens
7. **Accessible** — GSAP animations respect `prefers-reduced-motion`, MUI components follow WAI-ARIA
