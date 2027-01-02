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

Connect the repository to Cloudflare and use these build settings:

- Build command: none
- Deploy command: `npm run deploy`
- Node.js version: `22`

The deploy script builds the Next.js static export and publishes `out/` to the Cloudflare Pages project `xenon-company-site` using Wrangler. Ensure that project exists in the Cloudflare account connected to the build environment and that Wrangler has deployment credentials. Do not use the Next.js OpenNext/Workers adapter or point deployment at `.open-next/`; this project does not need a server runtime.
