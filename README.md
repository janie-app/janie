# Janie

Art collector app built with **Expo (React Native)**, **Expo Router**, and **Supabase**.

## Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project
- [Expo Go](https://expo.dev/go) on your phone (for device testing)
- [Supabase CLI](https://supabase.com/docs/guides/cli) (for migrations)

## Quick start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env` and add your Supabase credentials:

```bash
cp .env.example .env
```

```
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Run database migrations

```bash
supabase login
supabase link --project-ref your-project-ref
supabase db push
supabase gen types typescript --linked > types/supabase.ts
```

### 4. Create storage buckets

```bash
supabase storage buckets create artwork-images --public
supabase storage buckets create artwork-documents --public=false
```

### 5. Start the app

```bash
npx expo start
```

Scan the QR code with Expo Go to test on your device.

## Project structure

```
app/                  # Expo Router screens
  (auth)/             # Login & signup
  (tabs)/             # Main app tabs
  onboarding.tsx      # Post-signup profile setup
components/           # Shared UI components
lib/                  # Supabase client & auth context
supabase/migrations/  # Database schema & RLS
types/supabase.ts     # Generated DB types
```

## Build phases

| Phase | Status |
|-------|--------|
| 1 — Auth + Onboarding | Done |
| 2 — Profile + Collection CRUD | Next |
| 3 — Discovery + Public Profiles | Pending |
| 4 — Follow System | Pending |
| 5 — Feed | Pending |
| 6 — Messaging | Pending |
| 7 — Suggested Collectors | Pending |
| 8 — Organizations & Events | Pending |

## Auth flow

1. **Sign up** → email/password via Supabase Auth
2. **Onboarding** → username, collector type, interests → creates `profiles` + `profile_interests` rows
3. **Home** → main tab (placeholder until Phase 2)

## Notes

- RLS is enabled on all sensitive tables — never use the service role key on the client.
- Regenerate `types/supabase.ts` after schema changes.
- Add placeholder assets under `assets/images/` (icon, splash, adaptive-icon, favicon) before a production build.
