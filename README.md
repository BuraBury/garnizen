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
| Terms of service          | `src/data/terms.json`       |
| Page sections             | `src/sections`              |
| Colours, spacing and type | `src/index.css`             |
| Background colours        | `src/data/glows.ts`         |
| Background movement       | `src/lib/gradientShader.ts` |
| Routes                    | `src/routes`                |

A new page is a new file in `src/routes` with an English name, plus a line in `src/routes.ts` that gives it its Polish address: `contact.tsx` serves `/kontakt`. `src/routeTree.gen.ts` is generated, so don't edit it.

## Contact form

The form on `/kontakt` emails the studio through [Cloudflare Email Service](https://developers.cloudflare.com/email-service/). It needs `garnizen.com` set up for Email Sending, and the recipient confirmed as a destination address. The recipient is set in both `src/data/texts.json` and `wrangler.jsonc`.

`npm run dev` doesn't send anything: it prints the email in the terminal.

One visitor can send about five messages a minute; the limit is in `wrangler.jsonc`. A message that fills in the hidden field meant for bots still arrives, with `[Spam?]` in the subject. When an email can't be sent, the Worker's logs show the error code.

## Work-in-progress page

Until launch, [garnizen.com](https://garnizen.com) shows the page in `wip-page`, served by its own Worker, `garnizen-wip`. The real site goes public when both domains are moved from `garnizen-wip` to `garnizen` in Cloudflare.

The text is in `wip-page/build.ts`; the background, tagline and sign-off come from `src/data`. After a change, rebuild the page and deploy it:

```sh
node wip-page/build.ts
npx wrangler deploy --config wip-page/wrangler.jsonc
```

## Releasing

Work lands on `dev`, and `main` only changes with a release. Every push to `main` goes live on [garnizen.com](https://garnizen.com): Cloudflare builds it and runs `npx wrangler deploy`, which uploads the Worker together with the prerendered pages.

1. On a branch from `dev`, run `npm version <number> --no-git-tag-version` and merge it back.
2. Open a pull request from `dev` into `main` and merge it once its check has passed.
3. Publish a GitHub release from `main`, tagged `vX.Y.Z`.
