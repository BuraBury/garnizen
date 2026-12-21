# Garnizen

The website of Garnizen, private beauty and body-therapy studio in Gdańsk, at [garnizen.com](https://garnizen.com). In Polish.

Built with React, TypeScript, [TanStack Start](https://tanstack.com/start) and Tailwind CSS. Runs on Cloudflare Workers.

## Getting started

Run `nvm install` first: npm refuses to run on any Node version other than the one in `.nvmrc`.

```sh
npm install
npm run dev
```

Run `npm run check` before you push: it checks the formatting, lint and types, runs the tests and builds. The same checks run on every pull request.

`npm install` also switches on a pre-commit hook that stops a commit when the formatting, lint or types fail. Fix the formatting with `npm run format`.

## Where to change things

| What                      | Where                       |
| ------------------------- | --------------------------- |
| Texts and page titles     | `src/data/texts.json`       |
| Page sections             | `src/sections`              |
| Colours, spacing and type | `src/index.css`             |
| Background colours        | `src/data/glows.ts`         |
| Background movement       | `src/lib/gradientShader.ts` |
| Routes                    | `src/routes`                |

A new page is a new file in `src/routes`, named after its address: `src/routes/kontakt.tsx` serves `/kontakt`. `src/routeTree.gen.ts` is generated, so don't edit it.

## Releasing

Work lands on `dev`, and `main` only changes with a release. Every push to `main` goes live on [garnizen.com](https://garnizen.com): Cloudflare builds it and runs `npx wrangler deploy`, which uploads the Worker together with the prerendered pages.

1. On a branch from `dev`, run `npm version <number> --no-git-tag-version` and merge it back.
2. Open a pull request from `dev` into `main` and merge it once its check has passed.
3. Publish a GitHub release from `main`, tagged `vX.Y.Z`.
