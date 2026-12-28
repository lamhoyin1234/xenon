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

The build writes the static site to `out/`. This repository is configured for a Cloudflare Pages project named `xenon`. Connect the repository to Cloudflare Pages and use these build settings:

- Build command: `npm run build`
- Build output directory: `out`
- Node.js version: `22`

Cloudflare Pages builds and publishes the output when changes are pushed. Do not configure a custom deploy command; deployment is handled by Pages. If Cloudflare still runs `npm run deploy`, remove that command from the Cloudflare dashboard. No Cloudflare API token is needed in this repository.
