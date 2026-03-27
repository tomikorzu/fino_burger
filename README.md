# Fino Burger

**Restaurant website, mobile app, API & CMS**

A full-stack monorepo for the Fino Burger hamburger restaurant, covering the customer-facing website, native mobile app, REST API, and content management system.

---

## Tech Stack

| App | Stack | Port |
|-----|-------|------|
| **Web** | Next.js 16, MUI 7, GSAP, Zustand | `3000` |
| **API** | NestJS 11, Prisma 7, PostgreSQL 16 | `3001` |
| **CMS** | Strapi 5 | `1337` |
| **Mobile** | Expo 55, NativeWind 4, Expo Router | `8081` |

## Monorepo Structure

```
fino-burger/
├── apps/
│   ├── web/            → Next.js frontend
│   ├── api/            → NestJS backend
│   ├── cms/            → Strapi CMS
│   └── mobile/         → Expo mobile app
├── packages/
│   ├── shared/         → DTOs, Zod schemas, enums, utils
│   ├── design-tokens/  → Colors, spacing, typography
│   ├── tsconfig/       → Shared TypeScript configs
│   └── eslint-config/  → Shared ESLint config
├── docker-compose.yml
└── turbo.json
```

## Prerequisites

- **Node.js** >= 20
- **pnpm** 10+
- **Docker** (for PostgreSQL & Redis)

## Getting Started

```bash
# 1. Clone the repository
git clone <repo-url> && cd fino-burger

# 2. Install dependencies
pnpm install

# 3. Set up environment variables
cp .env.example .env
# Fill in the required values

# 4. Start local infrastructure (PostgreSQL + Redis + Adminer)
docker-compose up -d

# 5. Run database migrations (API)
pnpm --filter api prisma migrate dev

# 6. Start all apps in development
pnpm dev
```

## Available Scripts

All commands are run from the monorepo root:

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start all apps in development mode |
| `pnpm dev:web` | Start only the web app |
| `pnpm dev:api` | Start only the API |
| `pnpm dev:cms` | Start only the CMS |
| `pnpm dev:mobile` | Start only the mobile app |
| `pnpm build` | Build all apps |
| `pnpm lint` | Lint all apps |
| `pnpm test` | Run tests across all apps |
| `pnpm typecheck` | Type-check all apps |

## Docker Services

Started via `docker-compose up -d`:

| Service | Port | Credentials |
|---------|------|-------------|
| PostgreSQL 16 | `5432` | `finoburger` / `finoburger_dev` |
| Redis 7 | `6379` | — |
| Adminer (DB GUI) | `8080` | — |

## Packages

| Package | Path | Purpose |
|---------|------|---------|
| `@fino-burger/shared` | `packages/shared` | DTOs, Zod validation schemas, enums, and utilities shared across all apps. Single source of truth for data contracts. |
| `@fino-burger/design-tokens` | `packages/design-tokens` | Color primitives, spacing scale, typography, and border radius tokens consumed by both web (MUI) and mobile (NativeWind). |
| `@fino-burger/tsconfig` | `packages/tsconfig` | Base TypeScript configurations extended by each app. |
| `@fino-burger/eslint-config` | `packages/eslint-config` | Shared ESLint rules and plugin presets. |

## Architecture Overview

```
┌──────────────┐       build-time (SSG/ISR)       ┌──────────────┐
│              │ ◄──────────────────────────────── │              │
│   Next.js    │                                   │    Strapi    │
│   (web)      │       runtime (REST)              │    (CMS)     │
│              │ ◄──────────────────────┐          └──────────────┘
└──────────────┘                        │
       │                                │
       │ runtime (REST)                 │
       ▼                                │
┌──────────────┐                 ┌──────────────┐
│   NestJS     │ ◄────────────── │    Expo      │
│   (API)      │   runtime       │   (mobile)   │
└──────┬───────┘                 └──────────────┘
       │
       ▼
┌──────────────┐
│  PostgreSQL  │
│  + Redis     │
└──────────────┘
```

- **Next.js** fetches **Strapi** at build-time (SSG/ISR) for editorial content (hero sections, about page, promotions, FAQ, etc.).
- **Next.js** fetches **NestJS** at runtime for transactional data (menu items, reservations, orders, contact submissions, reviews).
- **Mobile** fetches **NestJS** exclusively at runtime.
- Shared **Zod schemas** from `@fino-burger/shared` validate data at both API boundaries and form submissions.

## Content Responsibility Split

| Managed by Strapi (editorial) | Managed by NestJS (transactional) |
|-------------------------------|-----------------------------------|
| Hero sections, About page | Menu items, Categories |
| Promotions, Gallery | Reservations, Orders |
| FAQ, Team members | Contact submissions |
| Location/hours, Site settings | Reviews, Users, Auth |

## Deployment Targets

| Service | Host | Notes |
|---------|------|-------|
| Frontend (web) | Vercel | Edge network, automatic previews |
| API (NestJS) | AWS EC2 | Docker container |
| CMS (Strapi) | AWS EC2 | Docker container |
| Database | AWS RDS | PostgreSQL, automated backups |
| Media storage | AWS S3 | Private bucket, presigned URLs |
| CDN | AWS CloudFront | Serves media via S3 origin |
| Mobile | EAS Build + Submit | App Store + Google Play |

## Environment Variables

Copy `.env.example` to `.env` and fill in the required values. **Never commit `.env` files.**

For mobile builds, use EAS Secrets to manage environment variables.

## License

Private. All rights reserved.
