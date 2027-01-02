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

- Build command: `npm run build`
- Deploy command: `npm run deploy`
- Node.js version: `22`

The build creates the Next.js static export in `out/`; the deploy script publishes that directory to the Cloudflare Pages project `xenon-company-site` using Wrangler. Ensure that project exists in the Cloudflare account connected to the build environment and that Wrangler has deployment credentials. Do not use `wrangler deploy` or the Next.js OpenNext/Workers adapter; this project uses Pages static export and does not need a server runtime.
