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

The build writes the static site to `out/`. Connect the repository to Cloudflare Pages and use these build settings:

- Build command: `npm run build`
- Build output directory: `out`
- Node.js version: `22`

Cloudflare Pages publishes the generated static files after each successful build. Do not configure a custom deploy command or Cloudflare API token for this project.
