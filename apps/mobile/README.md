# Fino Burger — Mobile App

Mobile application for the Fino Burger restaurant, providing menu browsing, ordering, reservations, and push notifications.

> **Status:** Under development — template structure, features to be implemented.

## Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Expo | 55 | Managed workflow & build tooling |
| React Native | 0.83 | Cross-platform UI |
| Expo Router | 4 | File-based navigation |
| NativeWind | 4 | Tailwind CSS for React Native |
| Zustand | — | Client state management |
| React Query | — | Server state (fetching, caching, mutations) |
| React Hook Form + Zod | — | Form handling & validation |

## Target Architecture

```
app/                      → Expo Router file-based routing
├── _layout.tsx           → Root layout
├── (auth)/               → Auth stack
│   ├── login.tsx
│   └── register.tsx
└── (tabs)/               → Bottom tabs
    ├── _layout.tsx
    ├── index.tsx          → Home
    ├── menu.tsx           → Menu
    ├── orders.tsx         → Orders
    └── profile.tsx        → Profile
src/
├── api/                  → Axios client + endpoint functions
├── stores/               → Zustand stores
├── hooks/                → Custom hooks
├── components/           → UI components (NativeWind styled)
├── lib/                  → Storage, notifications, constants
└── theme/                → Re-exports from @fino-burger/design-tokens
```

## Navigation

4 bottom tabs: **Home**, **Menu**, **Orders**, **Profile**.

The auth flow (login/register) is shown when the user is unauthenticated.

## Styling

- **NativeWind** — Tailwind CSS utility classes for React Native components.
- Shared `tailwind.config` base imported from `packages/design-tokens`.
- **Animations** — React Native Reanimated + Moti.

## State Management

| Layer | Tool | Details |
|-------|------|---------|
| Client state | Zustand | Auth, cart, UI stores |
| Server state | React Query | Data fetching, caching, mutations |
| Persisted cart | Zustand `persist` | AsyncStorage adapter |
| JWT tokens | `expo-secure-store` | Keychain (iOS) / EncryptedSharedPreferences (Android) |

## Push Notifications

- `expo-notifications` for FCM (Android) and APNs (iOS).
- NestJS backend sends pushes via the Expo Push Service.
- Deep links:
  - `finoburger://order/:id`
  - `finoburger://reservation/:id`

## Getting Started

1. Install dependencies from the monorepo root:

   ```bash
   pnpm install
   ```

2. Start the development server:

   ```bash
   pnpm dev:mobile
   ```

3. Scan the QR code with Expo Go or run on a simulator.

## Scripts

| Script | Description |
|--------|-------------|
| `start` | Start the Expo development server |
| `android` | Run on Android emulator or device |
| `ios` | Run on iOS simulator or device |
| `web` | Run in the browser via Expo Web |

## Environment

Use **EAS Secrets** for mobile environment variables. Never commit `.env` files.

## Deploy

**EAS Build + Submit** — builds are submitted to the App Store (iOS) and Google Play (Android).
