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

The build writes the static site to `out/`. `wrangler.toml` configures `out/` as the Worker's static assets directory.

Connect the repository to Cloudflare and use these build settings:

- Build command: `npm run build`
- Deploy command: `npm run deploy`
- Node.js version: `22`

The build command is `npm run build` and the deploy command is `npx wrangler deploy`. Wrangler publishes the static export from `out/` as a Worker with static assets. The Cloudflare API token must include **Workers Scripts: Edit** for the target account. This project does not use Cloudflare Pages or the Next.js OpenNext adapter.
