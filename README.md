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

The build writes the static site to `out/`. Deploy that directory to any static host. For the configured Cloudflare Pages project, run:

```sh
npm run deploy
```
