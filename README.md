# AiTion Labs — website

Marketing site for **AiTion Labs (AI Innovation Labs)**. Next.js 16 (App Router) · TypeScript · Tailwind CSS v4, exported as a fully static site.

## Develop

```sh
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build      # static export → out/
```

## Editing content

- **All copy** (services, tranZ AI product, use cases, founder, contact email, socials): `src/content/site.ts`
- **Images**: put files in `public/` and reference them by path (e.g. `/team/founder-ceo.webp`). There is no image-optimisation server, so compress images before adding them (WebP, ~800px for portraits).
- **Logo**: `src/components/brand/LogoMark.tsx` (React) and `public/brand/*.svg` (files for other uses).
- **Share image**: `src/app/opengraph-image.png` (1200×630). **Favicon**: `src/app/icon.svg`.

## Deploy to Cloudflare Pages

The site is a static export (`output: "export"` in `next.config.ts`), so no server or adapter is needed.

**Git integration (recommended):** Cloudflare dashboard → Workers & Pages → Create → Pages → connect this repo.

| Setting | Value |
|---|---|
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `out` |
| Environment variable | `NODE_VERSION` = `22` |

**Direct upload:** `npm run build` then `npx wrangler pages deploy out --project-name aitionlabs`.

`public/_headers` sets long-lived caching for hashed build assets and basic security headers. Before launch, set `site.url` in `src/content/site.ts` to the production domain so share links resolve correctly.

## Contact form

UI-only: it validates input and opens the visitor's email app with the message pre-filled (`src/components/contact/ContactForm.tsx`). To receive submissions directly, add a form service or a Cloudflare Pages Function later.
