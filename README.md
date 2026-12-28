# ACME Company Website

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

The build writes the static site to `out/`. This repository is configured for a Cloudflare Pages project named `xenon`. In the Cloudflare build settings, use:

- Build command: `npm run build`
- Deploy command: `npm run deploy`
- Node.js version: `22`

The deploy command uploads `out/` to Cloudflare Pages with Wrangler. Configure `CLOUDFLARE_API_TOKEN` as a secret in the Cloudflare build environment with Cloudflare Pages edit permission for the account containing the `xenon` project. Never commit the token to this repository.
