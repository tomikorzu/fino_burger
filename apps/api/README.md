# Fino Burger — API

> Backend service for the Fino Burger restaurant platform. Handles authentication, menu management, orders, reservations, reviews, and more.

**Status:** Under development — skeleton structure created.

## Stack

| Technology | Version | Role |
|------------|---------|------|
| NestJS | 11 | Application framework |
| Prisma | 7 | ORM / database toolkit |
| PostgreSQL | 16 | Primary database |
| Redis | 7 | Caching and session store |
| JWT | — | Authentication (access + refresh tokens) |
| Swagger | — | API documentation |

## Target Architecture

```
src/
├── main.ts              → Bootstrap (Helmet, CORS, versioning, Swagger, pipes)
├── app.module.ts        → Root module
├── common/              → Decorators, filters, guards, interceptors, pipes
├── config/              → ConfigModule with Joi validation
├── prisma/              → Global PrismaModule
├── modules/
│   ├── auth/            → Login, register, refresh, logout (JWT)
│   ├── users/           → User CRUD
│   ├── menu/            → Menu items CRUD
│   ├── categories/      → Menu categories
│   ├── reservations/    → Table reservations
│   ├── orders/          → Order management
│   ├── contact/         → Contact form submissions
│   ├── reviews/         → Customer reviews
│   ├── upload/          → S3 file upload (presigned URLs)
│   └── health/          → Health check endpoint
└── mail/                → Email templates (Handlebars)
```

## API Design

- All endpoints are served under `/api/v1/`.
- Versioning is URI-based (e.g., `/api/v1/menu`).
- Interactive documentation is available at `/api/docs` (Swagger UI).
- Every response follows a standard envelope via `TransformInterceptor`.
- Paginated endpoints accept `?page=1&limit=20` query parameters.

## Authentication Flow

| Step | Endpoint | Behavior |
|------|----------|----------|
| 1 | `POST /api/v1/auth/login` | Returns an access token in the body and a refresh token as an httpOnly cookie. |
| 2 | `POST /api/v1/auth/refresh` | Rotates the refresh token (old token is invalidated). |
| 3 | `POST /api/v1/auth/logout` | Invalidates the refresh token stored in the database. |

- Access tokens expire after **15 minutes**.
- Refresh tokens expire after **7 days**, are stored as httpOnly cookies, and are hashed in the database.
- Public endpoints are marked with the `@Public()` decorator to bypass the JWT guard.

## Roles and Permissions

| Role | Permissions |
|------|-------------|
| `SUPER_ADMIN` | Full access to every resource. Can create and manage admin accounts. |
| `ADMIN` | Can manage menu items, reservations, orders, reviews, and regular users. |
| `STAFF` | Can view and update reservations and orders. Read-only access to other resources. |

## Security

| Measure | Detail |
|---------|--------|
| Helmet | Sets standard security headers on every response. |
| CORS | Restricted to the `FRONTEND_URL` origin only. |
| Rate limiting | 10 requests/min on auth routes, 60 requests/min globally. |
| Password hashing | bcrypt with a cost factor of 12. |
| Validation | Global `ValidationPipe` with `whitelist: true` and `forbidNonWhitelisted: true`. |
| Error handling | Prisma exception filter prevents database error details from leaking to clients. |
| Input sanitization | User-generated content (reviews, contact messages) is sanitized with `sanitize-html`. |
| File uploads | S3 bucket is private; files are served exclusively via presigned URLs. |
| Environment | All variables are validated at startup using Joi. |

## Database (Prisma)

- Schema location: `prisma/schema.prisma`
- **Field naming:** camelCase in TypeScript, snake_case in the database (mapped via `@map`).
- **Primary keys:** `cuid()` — URL-safe, sortable, shorter than UUID.
- **Money fields:** `Decimal(10, 2)` — never use floating-point types for currency.

### Common Commands

```bash
# Run pending migrations (development)
pnpm --filter api prisma migrate dev

# Regenerate the Prisma client after schema changes
pnpm --filter api prisma generate
```

## Environment Variables

Copy the `.env.example` file at the monorepo root and fill in the required values. Key variables for the API:

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://finoburger:finoburger_dev@localhost:5432/finoburger` |
| `REDIS_URL` | Redis connection string | `redis://localhost:6379` |
| `JWT_ACCESS_SECRET` | Secret for signing access tokens | *(random string)* |
| `JWT_REFRESH_SECRET` | Secret for signing refresh tokens | *(random string)* |
| `FRONTEND_URL` | Allowed CORS origin | `http://localhost:3000` |
| `AWS_S3_BUCKET` | S3 bucket name for uploads | `fino-burger-uploads` |
| `AWS_REGION` | AWS region | `eu-central-1` |
| `MAIL_HOST` | SMTP host for outbound email | `smtp.example.com` |

> **Never commit `.env` files.** Environment variables are validated at startup — the app will refuse to start if required values are missing.

## Scripts

Run from the monorepo root:

```bash
pnpm dev:api                   # Start in development mode (watch)
pnpm --filter api build        # Compile to dist/
pnpm --filter api start:prod   # Run compiled build
pnpm --filter api lint         # Lint with ESLint
pnpm --filter api test         # Run unit tests
```

## Local Infrastructure

```bash
docker-compose up -d   # Start PostgreSQL + Redis + Adminer
```

| Service | URL / Port |
|---------|------------|
| PostgreSQL | `localhost:5432` |
| Redis | `localhost:6379` |
| Adminer (DB GUI) | `http://localhost:8080` |

## Deployment

The API is deployed as a Docker container on **AWS EC2 t2.micro** (free tier, 12 months). The production database runs on **AWS RDS db.t3.micro** (PostgreSQL, free tier).
