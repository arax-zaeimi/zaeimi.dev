# zaeimi.dev

Source of [zaeimi.dev](https://zaeimi.dev), the portfolio of Arax Zaeimi, Backend & AI Engineer.

A static [Astro](https://astro.build) site: plain HTML and CSS with a few lines of JavaScript, built for speed and search engines (structured data, sitemap, link-preview cards).

## Updating the site

Almost everything is in **[src/data/profile.ts](src/data/profile.ts)**: the hero, highlights, selected work, live projects, experience, skills and education. Edit it and push to `main`; GitHub Actions builds and publishes in about a minute.

- **New job or role:** add it at the top of `experience`.
- **New live project:** add it to `sideProjects` (give it a subdomain such as `name.zaeimi.dev`).
- **New public repo:** either add it to `openSource`, or just add the GitHub topic `portfolio` to the repo. Tagged repos appear on the next build.
- Stars, languages and last-update dates come from GitHub on every build, and the site rebuilds daily on its own.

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

GitHub Pages with the custom domain in `public/CNAME`. DNS is at Cloudflare (DNS only, not proxied): `A` records for `zaeimi.dev` to GitHub Pages, and `www` as a `CNAME` to `arax-zaeimi.github.io`.
