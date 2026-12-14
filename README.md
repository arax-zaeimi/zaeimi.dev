# zaeimi.dev

Source of [arax.zaeimi.dev](https://arax.zaeimi.dev), the portfolio of Arax Zaeimi, Backend & AI Engineer.

A static [Astro](https://astro.build) site: plain HTML and CSS with a few lines of JavaScript, built for speed and search engines (structured data, sitemap, link-preview cards).

## Updating the site

Almost everything is in **[src/data/profile.ts](src/data/profile.ts)**: the hero, highlights, selected work, live projects, experience, skills and education. Only the projects listed there appear on the site. Edit it and push to `main`; GitHub Actions builds and publishes in about a minute.

- **New job or role:** add it at the top of `experience`.
- **New live project:** add it to `sideProjects` (give it a subdomain such as `name.zaeimi.dev`).
- **Screenshots:** put PNGs in `src/assets/shots/<project>/`, import them at the top of `profile.ts` and list them under the project's `shots` (with alt text for screen readers and search). The build turns them into small WebP files; clicking one opens it full size.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # output in dist/
```

## Link-preview image

`public/og.png` (shown when the link is shared on LinkedIn, Slack, X) is rendered from [scripts/og.html](scripts/og.html). After changing the template:

```bash
BROWSER="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" node scripts/make-images.mjs
```

## Hosting

GitHub Pages with the custom domain in `public/CNAME` (`arax.zaeimi.dev`). DNS is at Cloudflare: a `CNAME` record `arax` → `arax-zaeimi.github.io`, set to DNS only (not proxied) so GitHub can issue the HTTPS certificate.
