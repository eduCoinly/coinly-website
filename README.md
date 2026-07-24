# Coinly Website

Marketing site for **Coinly**, the financial literacy app for teens.
Built with [Astro](https://astro.build) + Tailwind CSS v4. Fully static output:
every page ships as plain HTML, which is the whole point for SEO.

## Stack

- **Astro 5**: static site generator, multi-page, view transitions between pages
- **Tailwind CSS 4**: via `@tailwindcss/vite`; brand tokens live in `src/styles/global.css` under `@theme`
- **Self-hosted fonts**: Playfair Display (display), Inter (body), Bebas Neue (caps labels only) via Fontsource
- **@astrojs/sitemap**: auto-generates `sitemap-index.xml` on build

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the built site locally
```

## Project map

```
src/
  styles/global.css      # brand tokens (@theme), buttons, cards, reveals, ledger motif
  layouts/Base.astro     # <head> SEO, nav/footer, global scripts (reveals, menu, sticky nav)
  components/
    Nav.astro            # sticky nav + full-screen mobile menu
    Footer.astro
    PhoneFrame.astro     # realistic iPhone frame around a real app screenshot
  pages/
    index.astro          # homepage (this increment's main build)
    features.astro       # solid first pass, expand in a later increment
    about.astro          # stub copy, personalize in a later increment
    support.astro        # FAQ + contact, set the real email
    privacy.astro        # full privacy policy (effective July 3, 2026)
    404.astro
```

## Deploy (GitHub → Vercel, free)

1. Push this folder to a new GitHub repo:
   ```bash
   git init && git add -A && git commit -m "increment 1: foundation + homepage"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/coinly-website.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
   Vercel auto-detects Astro. Hit Deploy. Every future `git push` redeploys.
3. Buy a domain and add it in Vercel → Project → Settings → Domains.

## SEO checklist (do these or Google won't find you)

- [ ] **Buy a domain** and connect it in Vercel. You will not outrank the other
      "Coinly" apps from a `.vercel.app` subdomain.
- [ ] Update `site` in `astro.config.mjs` **and** the Sitemap line in
      `public/robots.txt` to the real domain, then redeploy.
- [ ] Add the site to [Google Search Console](https://search.google.com/search-console),
      verify, and submit `https://yourdomain.com/sitemap-index.xml`.
- [ ] Put the domain in your App Store listing (marketing URL) so the listing
      and site link to each other.
- [ ] Add a real OG image later (`public/og.png`, 1200×630) and reference it in
      `src/layouts/Base.astro`.

## TODOs before deploy (search the code for `TODO(anu)`)

- [ ] Real App Store URL (Nav, homepage, features, footer)
- [x] Real support email (`educoinly@gmail.com`)
- [x] Privacy policy pasted (`src/pages/privacy.astro`)
- [ ] Verify the stats band numbers on the homepage against the shipped app

## Increment roadmap

1. ✅ Foundation + homepage (this)
2. ✅ Real app screenshots in `PhoneFrame` (home/learn/game/budget/explore in `public/`)
3. Features page: per-feature deep dives with visuals
4. About page: real story, team, photos
5. Privacy (paste policy) + support email wired up
6. OG image, analytics (Vercel Analytics or Plausible), performance pass
7. Optional: blog/changelog for long-tail SEO ("financial literacy for teens" queries)
