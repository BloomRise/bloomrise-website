# BloomRise Website

> **Build. Automate. Grow.** — the official marketing site for BloomRise.

A premium, dark-theme SaaS-style site built with **Next.js (App Router) + TypeScript + Tailwind CSS**, with Framer Motion animations, Lucide icons, a React Hook Form contact form, and email delivery via Resend. Deploys to **Netlify** at **bloomrise.website**.

---

## Tech stack

| Area        | Choice                          |
| ----------- | ------------------------------- |
| Framework   | Next.js 14 (App Router)         |
| Language    | TypeScript                      |
| Styling     | Tailwind CSS (brand tokens)     |
| Icons       | Lucide React                    |
| Forms       | React Hook Form                 |
| Animation   | Framer Motion (subtle)          |
| Email       | Resend                          |
| Hosting     | Netlify (`@netlify/plugin-nextjs`) |

---

## Getting started (local)

```bash
# 1. Install dependencies
npm install

# 2. Create your env file
cp .env.example .env.local
#    then fill in RESEND_API_KEY (see "Contact form email" below)

# 3. Run the dev server
npm run dev
#    open http://localhost:3000

# 4. Production build (run this before deploying to catch any errors)
npm run build
```

> Note: dependencies could not be installed in the build environment this project
> was generated in (npm registry was blocked). Run `npm install` once on your
> machine — everything is pinned in `package.json`.

---

## Project structure

```
src/
  app/
    layout.tsx          # Root layout: fonts, metadata, navbar + footer
    page.tsx            # Home (Hero, Services, Portfolio, Why, Process, CTA)
    services/page.tsx   # Growth + Engineering services, consulting
    portfolio/page.tsx  # The 3 live projects, detailed
    about/page.tsx      # Technology / Innovation / Growth
    contact/page.tsx    # Contact details + form
    api/contact/route.ts# Sends the form as an email via Resend
    sitemap.ts robots.ts# SEO
    icon.svg            # Favicon (brand mark)
    globals.css         # Tailwind + brand component classes
  components/           # Navbar, Footer, cards, Button, Reveal, Logo, etc.
  lib/
    site.ts             # Name, tagline, email, socials, nav links
    data.ts             # Services, projects, process, budgets — edit content here
```

**To change site content** (services, pricing, projects, process steps), edit
`src/lib/data.ts` and `src/lib/site.ts`. No component changes needed.

---

## Contact form email (Resend)

The contact form posts to `/api/contact`, which emails submissions to your
business inbox.

1. Create a free account at <https://resend.com>.
2. **Add & verify your domain** `bloomrise.website` under Resend → Domains
   (add the DNS records they give you). Until then you can test with the
   built-in `onboarding@resend.dev` sender.
3. Create an API key under Resend → API Keys.
4. Set these environment variables (locally in `.env.local`, and in Netlify →
   Site settings → Environment variables):

   ```
   RESEND_API_KEY=re_xxxxxxxxxxxxxxxx
   CONTACT_TO_EMAIL=go.bloomrise@gmail.com
   CONTACT_FROM_EMAIL=BloomRise Website <hello@bloomrise.website>
   ```

   - `CONTACT_TO_EMAIL` — where you receive enquiries (defaults to go.bloomrise@gmail.com).
   - `CONTACT_FROM_EMAIL` — must be on a Resend-verified domain (use `onboarding@resend.dev` before verification).

Replies go straight to the visitor (their email is set as `reply-to`).

---

## Deploy to Netlify

```
GitHub  →  Netlify  →  bloomrise.website
```

1. Push this folder to a GitHub repository.
2. In Netlify → **Add new site → Import from GitHub**, pick the repo.
3. Build settings are auto-detected from `netlify.toml`
   (build: `npm run build`, plugin: `@netlify/plugin-nextjs`).
4. Add the three environment variables above under **Site settings → Environment variables**.
5. Deploy.
6. Under **Domain management**, add `bloomrise.website` and point your DNS to
   Netlify (or use Netlify DNS).

---

## Brand

- **Colors:** Blue `#2563EB`, Purple `#7C3AED`, Cyan `#06B6D4`, on a dark base `#0B0F19`.
- **Fonts:** Sora (display) with Inter fallback.
- **Logo:** The official assets live in `public/` — `logo.svg` (full lockup) and
  `logo-icon.png` (icon only, used in the navbar/footer beside the wordmark). An
  inline SVG mark in `src/components/Logo.tsx` is kept only as an automatic
  fallback if the image fails to load.
- **Favicons:** The generated set lives in `public/favicon_io/` and is wired up
  via `metadata.icons` + `manifest` in `src/app/layout.tsx`, plus
  `src/app/favicon.ico`. To regenerate, replace the files in `public/favicon_io/`
  (e.g. from realfavicongenerator.net) — no code changes needed.

---

© BloomRise. Build. Automate. Grow.
