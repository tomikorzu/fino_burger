# Fino Burger — CMS

> Content management system for the Fino Burger restaurant website. Manages editorial content that is fetched at build time by the Next.js frontend.

**Status:** Under development — Strapi installed, content types to be defined.

## Stack

| Technology | Version | Role |
|------------|---------|------|
| Strapi | 5.40 | Headless CMS |
| React | 18 | Admin panel UI |
| Node.js | >= 20 | Runtime |
| PostgreSQL | 16 | Database (separate from the API database) |

## Content Responsibility

The platform splits content ownership between Strapi and NestJS. Strapi is responsible for **editorial content only** — anything that a marketing or content team would manage.

| Strapi (editorial) | NestJS API (transactional) |
|---------------------|---------------------------|
| Hero sections and banners | Menu items and prices |
| About page content | User accounts |
| Promotions and offers | Orders |
| Gallery images | Reservations |
| FAQ entries | Contact form submissions |
| Team members | Customer reviews |
| Location info and hours | |
| Site-wide settings | |

## Connection Pattern

Understanding how data flows between services is critical for working on this project:

```
Next.js (web)
  ├── Build time (SSG / ISR) ──→ Strapi     (editorial content)
  └── Runtime (client-side)  ──→ NestJS API (transactional data)

Mobile app (Expo)
  └── Runtime ──→ NestJS API only
```

- **Next.js** fetches Strapi content at **build time** using Static Site Generation (SSG) or Incremental Static Regeneration (ISR). Editorial content changes require a rebuild or revalidation to appear on the website.
- **Next.js** fetches the NestJS API at **runtime** for dynamic, transactional data (menu, orders, reservations, etc.).
- The **mobile app** communicates exclusively with the NestJS API. It never calls Strapi directly.

## Getting Started

### Prerequisites

- Node.js >= 20
- pnpm (installed at the monorepo root)
- Docker and Docker Compose (for PostgreSQL)

### Setup

1. Start the local database infrastructure:

   ```bash
   docker-compose up -d
   ```

   This creates two PostgreSQL databases: `finoburger` (for the API) and `finoburger_strapi` (for the CMS). The Strapi database is initialized by `docker/init-strapi-db.sql`.

2. Start the CMS in development mode:

   ```bash
   pnpm dev:cms
   ```

3. Open the admin panel at [http://localhost:1337/admin](http://localhost:1337/admin).

4. On the first run, Strapi will prompt you to create a Super Admin account. Fill in the form and save the credentials securely.

## Environment Variables

Strapi uses its own environment configuration. Key variables:

| Variable | Description | Example |
|----------|-------------|---------|
| `HOST` | Strapi host | `0.0.0.0` |
| `PORT` | Strapi port | `1337` |
| `DATABASE_CLIENT` | Database driver | `postgres` |
| `DATABASE_HOST` | Database host | `localhost` |
| `DATABASE_PORT` | Database port | `5432` |
| `DATABASE_NAME` | Database name | `finoburger_strapi` |
| `DATABASE_USERNAME` | Database user | `finoburger` |
| `DATABASE_PASSWORD` | Database password | `finoburger_dev` |
| `APP_KEYS` | Comma-separated app keys (security) | *(random strings)* |
| `API_TOKEN_SALT` | Salt for API token hashing | *(random string)* |
| `ADMIN_JWT_SECRET` | JWT secret for admin panel | *(random string)* |
| `JWT_SECRET` | JWT secret for Content API | *(random string)* |

> **Never commit `.env` files.** Copy `.env.example` and fill in the values for your local environment.

## Scripts

Run from the monorepo root:

```bash
pnpm dev:cms                    # Start in development mode (with auto-reload)
pnpm --filter cms build         # Build the admin panel and server
pnpm --filter cms start         # Start in production mode
pnpm --filter cms strapi        # Access the Strapi CLI directly
```

## Local Infrastructure

| Service | URL / Port | Notes |
|---------|------------|-------|
| Strapi Admin Panel | `http://localhost:1337/admin` | Content management UI |
| Strapi Content API | `http://localhost:1337/api` | REST endpoints for content |
| PostgreSQL | `localhost:5432` | Database: `finoburger_strapi` |

## Deployment

The CMS is deployed as a Docker container on **AWS EC2 t2.micro** (free tier, 12 months). Media uploads are stored in **AWS S3** and served through **AWS CloudFront**.

### Production Considerations

- Generate strong, unique values for `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, and `JWT_SECRET`.
- Configure S3 as the upload provider in `config/plugins.ts` for production.
- Enable transfer tokens or API tokens for the Next.js build process to fetch content.
- Set up a webhook in Strapi to trigger a Vercel rebuild when content is published.
