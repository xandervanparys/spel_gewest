# Gewest Foefel — Scoreboard

Live klassement voor de gewestelijke uitdaging tussen de chiros van **Gewest
Foefel**. De publieke pagina toont het klassement en een feed met recente
prestaties; admins kunnen via een wachtwoord-beveiligd paneel chiros toevoegen
en punten toekennen.

**Stack:** Next.js (App Router) + TypeScript + Tailwind v4 + shadcn/ui +
Supabase (Postgres + Storage), gehost op Vercel.

---

## 1. Supabase opzetten

1. Maak een nieuw project aan op [supabase.com](https://supabase.com).
2. Open **SQL Editor** en plak de inhoud van [`supabase/schema.sql`](supabase/schema.sql).
   Druk op **Run**. Dit maakt de tabellen `chiros` en `awards`, de view
   `chiro_scores`, en de publieke storage bucket `chiros`.
3. Ga naar **Project Settings → API Keys** en noteer:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `Publishable key` (`sb_publishable_...`) → `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `Secret key` (`sb_secret_...`) → `SUPABASE_SECRET_KEY` (server-only, NIET delen)

## 2. Lokaal draaien

```bash
cp .env.local.example .env.local
# Vul de Supabase keys, kies een ADMIN_PASSWORD,
# en genereer een SESSION_SECRET:
openssl rand -hex 32

npm install
npm run dev
```

Open <http://localhost:3000>. Het admin-paneel zit op
<http://localhost:3000/admin> (eerste keer wordt naar `/admin/login` geredirect).

## 3. Hoe het werkt

- **Publiek (`/`)** — Klassement + recente prestaties. Geen login.
- **Admin (`/admin`)** — Beveiligd via wachtwoord:
  - **Chiro toevoegen** — naam + (optionele) foto. Foto wordt naar Supabase
    Storage geupload.
  - **Punten toekennen** — kies een chiro, geef de taak een naam (autocomplete
    op basis van eerdere taken), vul punten in (mag negatief zijn) en optioneel
    een notitie.
  - **Recente prestaties / Chiros** — overzicht met verwijderknop voor het
    geval er een fout is gemaakt.

Auth gebruikt geen database: `ADMIN_PASSWORD` wordt vergeleken met een
constant-time check, en bij succes wordt een httpOnly cookie gezet met een
HMAC (`SESSION_SECRET`). De cookie blijft 30 dagen geldig.

## 4. Deploy naar Vercel

1. Push deze repo naar GitHub.
2. Importeer in Vercel (framework wordt automatisch gedetecteerd).
3. Voeg de environment variables uit `.env.local.example` toe in
   **Settings → Environment Variables** (Production + Preview).
4. Deploy. Klaar.

> Vercel hoeft `next/image` niet anders te configureren — chiro-foto's worden
> via `unoptimized` rechtstreeks van Supabase Storage geladen, dus er zijn
> geen extra `images.remotePatterns` nodig.

## 5. Project structuur

```
src/
  app/
    page.tsx                  # publieke leaderboard
    layout.tsx
    actions/                  # server actions
      auth.ts
      chiros.ts
      awards.ts
    admin/
      page.tsx                # dashboard (beveiligd)
      add-award-form.tsx
      add-chiro-form.tsx
      chiros-list.tsx
      recent-awards-admin.tsx
      login/
        page.tsx
        login-form.tsx
  components/
    leaderboard.tsx
    recent-awards.tsx
    chiro-avatar.tsx
    ui/                       # shadcn components
  lib/
    auth.ts                   # Node-side auth (cookies, password)
    auth-edge.ts              # Edge-safe auth (HMAC, used in proxy)
    data.ts                   # leesqueries
    format.ts                 # Nederlandse date/points helpers
    types.ts
    supabase/
      public.ts               # publishable-key client
      admin.ts                # secret-key client (server-only)
  proxy.ts                    # Next 16 proxy: beschermt /admin/*
supabase/
  schema.sql
```

## 6. Tips

- Wachtwoord vergeten? Pas `ADMIN_PASSWORD` aan in Vercel en redeploy. Oude
  cookies blijven geldig totdat ze verlopen — wijzig óók `SESSION_SECRET` als
  je iedereen wil uitloggen.
- Foto's groter dan 8 MB worden geweigerd. Pas aan in
  `src/app/actions/chiros.ts` (`MAX_IMAGE_BYTES`).
- Als je de competitie wil resetten: `delete from awards;` (en eventueel
  `delete from chiros;`) in de Supabase SQL editor.
