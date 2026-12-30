# Xenon Company Website

A static company introduction site built with Next.js. The production build exports the site as HTML, CSS, and JavaScript into `out/` and does not require a runtime service or environment variables.

## Requirements

- Node.js 22
- npm

## Development

```sh
npm install
npm run dev
```

## Static build

```sh
npm run build
```

The build writes the static site to `out/`. `wrangler.toml` declares `out/` as the Cloudflare Pages output directory so Cloudflare deploys the same static export produced locally.

Connect the repository to Cloudflare Pages and use these build settings:

- Build command: `npm run build`
- Build output directory: `out`
- Node.js version: `22`

Use the **Next.js static export** / **Static HTML Export** deployment mode. Do not use the Next.js OpenNext/Workers adapter or point the deployment at `.open-next/`; this project does not need a server runtime. Cloudflare Pages publishes the generated static files after each successful build. Do not configure a custom deploy command or Cloudflare API token.
