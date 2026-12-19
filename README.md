# Garnizen

The website of Garnizen, Justyna Połoczańska's private beauty and body-therapy studio in Gdańsk. In Polish.

Built with React, TypeScript, [TanStack Start](https://tanstack.com/start) and Tailwind CSS. Runs on Cloudflare Workers.

## Getting started

Run `nvm install` first: npm refuses to run on any Node version other than the one in `.nvmrc`.

```sh
npm install
npm run dev
```

Run `npm run check` before you push: it checks the formatting, lint and types, runs the tests and builds.

## Where to change things

| What                      | Where                                                        |
| ------------------------- | ------------------------------------------------------------ |
| Texts and page titles     | `src/i18n/locales/pl.json`                                   |
| Colours, spacing and type | `src/index.css`                                              |
| Background colours        | `src/data/glows.ts`                                          |
| Background movement       | `src/lib/gradientShader.ts`                                  |
| Routes                    | `src/routes`, matched to their addresses in `vite.config.ts` |

A new page needs its address in both `routes` and `prerenderedPaths` in `vite.config.ts`. `src/routeTree.gen.ts` is generated, so don't edit it.
