# Real Estate Udhampur — Website

A premium real-estate website built around your 3D CGI transformation
video, with a live Google Map, a working admin panel, and a Supabase
backend (so it works whether you host it on Vercel, a VPS, or anywhere
else). Built with Next.js (App Router), TypeScript, Tailwind CSS and
Framer Motion.

## 1. Requirements

- [Node.js](https://nodejs.org) 18.18 or newer (20 LTS recommended)
- npm (comes with Node)
- A free [Supabase](https://supabase.com) project (step 3) — this is what
  stores your projects/plots and uploaded images
- A free Google Maps API key (step 4) — only needed for the map and the
  admin panel's address search

## 2. Install

```bash
npm install
cp .env.example .env.local
```

You'll fill in `.env.local` in the next two steps, then run:

```bash
npm run dev
```

and open **http://localhost:3000**.

## 3. Set up Supabase (the database + image storage)

1. Go to [supabase.com](https://supabase.com), sign up free, and create a
   new project (pick any name/region; takes about 2 minutes to provision).
2. Once it's ready, open **SQL Editor** in the left sidebar → **New
   query**, paste in the entire contents of `supabase/schema.sql` from
   this project, and click **Run**. This creates the two tables
   (`projects`, `properties`) and adds the demo project + demo plots.
3. Create a storage bucket for images: open **Storage** in the sidebar →
   **New bucket** → name it exactly `listings` → toggle it **Public** →
   Create.
4. Get your keys: open **Project Settings → API**. Copy the **Project URL**
   and the **`service_role` secret key** (not the `anon public` one).
5. Paste them into `.env.local`:
   ```
   SUPABASE_URL=https://your-project-ref.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```

The service role key bypasses Supabase's security rules, which is exactly
why the app only ever uses it from the server (API routes), never in the
browser — don't put it behind `NEXT_PUBLIC_` and don't commit it.

## 4. Get a Google Maps API key (free)

1. Go to the [Google Cloud Console](https://console.cloud.google.com/) and
   create a project (or use an existing one).
2. Enable billing on the project — Google requires a card on file even for
   the free tier, but a small site stays comfortably inside the free
   monthly credit ($200/month).
3. Go to **APIs & Services → Library** and enable **Maps JavaScript API**
   and **Places API** (Places powers the address search in the admin
   panel).
4. Go to **APIs & Services → Credentials → Create Credentials → API key**.
5. Restrict the key (click it → **Application restrictions**) to your
   domains, e.g. `localhost:3000/*` for development and your real domain
   for production.
6. Paste it into `.env.local` as `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`.

Without this key, the site still works — the Map section shows a message
explaining the key is missing, and the admin panel's location picker falls
back to plain latitude/longitude number inputs.

## 5. Using the admin panel

Go to **`/admin/login`** (there's no public link to it on purpose —
bookmark it yourself) and sign in with the `ADMIN_PASSWORD` you set in
`.env.local`.

From `/admin` you can:

- **Add a project** — a name, description, and a location set either by
  searching an address (auto-fills the pin) or by dragging the pin on the
  small preview map, with exact latitude/longitude shown and editable.
  Upload a photo or paste an image path/URL.
- **Add a plot** — belongs to one of your projects; set its size category,
  a size label, a status (Available/Reserved/Sold), an optional price, a
  location pin the same way as projects, and a photo. Google Places
  addresses are saved with the plot and shown with a **Get directions**
  link on its public card and map marker.
- **Edit or delete** either, with an inline confirmation before deleting.

Changes appear on the live site immediately — the Properties grid, the
tappable plot grid above it, its filters, and the Map section's pins all
read from the same Supabase data, no rebuild needed.

There is no shared demo password in the app. Set a private, unique
`ADMIN_PASSWORD` in the server's environment variables (and a separate
random `ADMIN_SESSION_SECRET`) before signing in. Never put either value
in a public repository or expose it in client-side code.

If you already created the Supabase tables before adding plot addresses,
re-run the full `supabase/schema.sql` in the Supabase SQL Editor. It safely
adds the new nullable `properties.address` column to an existing table.

## 6. Demo data

`supabase/schema.sql` seeds one demo project and three demo plots so you
can see how everything looks and works the moment setup is done. Every
demo entry is labelled **Demo** on the site and in the admin panel.

**Delete the demo entries from `/admin` once you add your real project and
plots.**

## 7. Project structure

```
app/
  layout.tsx, page.tsx, globals.css   — root layout, home page, design tokens
  admin/
    page.tsx                — /admin dashboard (server-gated, redirects to login)
    login/page.tsx           — /admin/login
  api/
    projects/route.ts, [id]/route.ts     — project CRUD (GET public, writes need login)
    properties/route.ts, [id]/route.ts   — plot CRUD (GET public, writes need login)
    upload/route.ts                      — image upload to Supabase Storage (needs login)
    admin/login/route.ts, logout/route.ts
components/
  Navbar.tsx, Hero.tsx, VisionSection.tsx, PropertiesSection.tsx,
  PlotGrid.tsx, MapSection.tsx, MapCanvas.tsx, LocationSection.tsx,
  ContactSection.tsx, Footer.tsx, ScrollProgress.tsx
  admin/
    AdminDashboard.tsx, ProjectForm.tsx, PropertyForm.tsx,
    LocationPicker.tsx, ImageUploader.tsx
lib/
  db.ts            — all Supabase queries (the only file that talks to the DB)
  supabaseAdmin.ts — the server-only Supabase client
  auth.ts          — admin login/session logic
  googleMaps.ts    — shared Google Maps loader config + dark map style
supabase/
  schema.sql — run this once in Supabase's SQL Editor (see step 3)
public/
  videos/hero-transformation.mp4 — your video
  images/                          — real frames extracted from your video
```

## 8. The Map section

A separate, interactive section (`id="map"`) built on the Google Maps
JavaScript API, styled dark to match the site:

- Every **project** gets a gold pin with a soft highlighted radius around
  it; every **plot** that has a location gets its own smaller pin — both
  pulled live from Supabase
- Two muted reference pins (Jammu, Katra/Vaishno Devi) for a sense of
  distance, matching the facts in the Location section
- Clicking a pin opens a styled info card with "Get directions" (opens
  Google Maps) and, for projects, a "View properties" button
- **"How far am I?"** uses the browser's geolocation, only on click, to
  show the visitor's straight-line distance to the nearest project

### "100% accuracy" — how pin placement actually works

No tool can promise literal 100% accuracy for a plot with no existing
street address, but the admin location picker gets as close as realistically
possible: search an address (Google Places geocodes it), then **drag the
pin** on the small preview map to the exact spot — that human confirmation
step is what actually guarantees accuracy — and the lat/lng are also shown
as plain editable numbers if you already have exact survey coordinates.

## 9. The plot grid (Plotora-style picker)

Above the Properties grid there's a tappable grid of numbered plots,
colour-coded by status (gold = Available, muted = Reserved, dim = Sold —
not clickable). Tapping one scrolls to and highlights its full card below.
It reads from the same live data as everything else, so new plots you add
in `/admin` appear here automatically.

**Not included (yet):** separate Buyer / Seller / Agent account logins,
saved/favourited plots, or an enquiry-tracking CRM per buyer. Those are a
genuinely bigger project (multi-role authentication, per-user data, an
enquiries system) — happy to scope and build that as a next phase if you
want it after showing this to your client.

## 10. ⚠️ Hosting note

Because projects/plots and uploaded images now live in Supabase (not on
local disk), this works the same way everywhere — Vercel, Netlify, a VPS,
Railway, your own machine. There's no serverless caveat anymore; that was
only a limitation of the earlier JSON-file version.

## 11. Design choices, briefly

- **Colors**: deep forest green (`#0D1F17`) and warm white (`#F8F5EC`) as
  the base, with a muted gold (`#B8935A`) as the single accent — see
  `tailwind.config.ts` for the full token list.
- **Type**: Fraunces (serif) for headlines, Inter for everything else.
- **Video**: autoplays muted, loops, uses `playsInline`, `object-fit:
  cover`, and pauses automatically whenever it's off-screen or the tab is
  hidden. Falls back to a real still frame from the video if it can't load.
- **Motion**: respects `prefers-reduced-motion` throughout.

## 12. The Contact form

Still just shows a success message client-side — it isn't wired to send
anywhere yet. Connect it to an email service, form backend (e.g.
Formspree), or your CRM's API in its `handleSubmit` function.

## 13. Additional assets you may want

- A real logo mark / favicon (the nav currently uses a simple drawn
  diamond as a placeholder — swap it into `components/Navbar.tsx` and
  `components/Footer.tsx`)
- Your real project and plot photos — upload them straight through the
  admin panel
