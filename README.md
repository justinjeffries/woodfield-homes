# Woodfield Homes

Intro lead-generation site for Woodfield Homes, Inc., a builder in Crestwood, Kentucky. Bryant Layman is the owner. Five pages, no CMS: home, home construction, residential concrete, disaster recovery, and contact.

Tagline: Crafted with Integrity. Built for Life.

## Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm start
```

## Environment variables

Copy `.env.example` to `.env.local`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical URL, Open Graph, sitemap, and JSON-LD. Defaults to `https://woodfieldhomes.com`. No trailing slash. |
| `RESEND_API_KEY` | For email | Resend API key. When this and `CONTACT_TO_EMAIL` are both set, `POST /api/contact` sends the lead. |
| `CONTACT_TO_EMAIL` | For email | Inbox that receives quote requests. |
| `CONTACT_FROM_EMAIL` | No | Verified Resend sender, such as `Woodfield Homes <quotes@woodfieldhomes.com>`. If omitted, the route uses `Woodfield Homes <onboarding@resend.dev>`, which Resend only delivers to the address on that Resend account. |

If `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is missing, the route validates the form, writes the lead to the server log, and returns success so the site can be demonstrated without keys.

The form posts to `/api/contact`. It includes a honeypot field named `website`. A filled honeypot is discarded and still returns success.

## Placeholders

Hours, email, license number, plan names and prices, warranty terms, current association membership, concrete scope beyond flatwork, and every operational fact about disaster recovery (certifications, 24/7 coverage, response times, insurance panels, project photos) are marked in the page as `[… TBD]`. They are not invented.

## Photos

Optimized JPEGs live in `public/images/`. Originals were capped at 2,500 pixels wide. The logo is an SVG wordmark because the Facebook profile image is a textured raster. `assets/houzz-photo.jpg` from the source package is stock and is not used.
