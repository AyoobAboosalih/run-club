# SPRINZ Run Club

Session boards for SPRINZ Run Club training blocks, built with [Next.js](https://nextjs.org) and
published as a static site on GitHub Pages.

- **Landing page** (`/`): one square tile per training block. The current block is highlighted.
- **Block boards** (`/blocks/block-1/`, …): week tabs plus Gym Accessories, with exercise demo videos.

## Editing workouts

All content lives in `data/`. Edit a file, commit to `main`, and the site redeploys automatically.

| File | What it holds |
|---|---|
| `data/blocks/block-1.ts` | Block 1 · 2 min intervals w/ complete rest (Weeks 1–4) |
| `data/blocks/block-2.ts` | Block 2 · 3 min intervals w/ active rest (Weeks 1–4) |
| `data/gym-accessories.ts` | Tendon TLC + Strength, shared by every block |
| `data/index.ts` | Block order on the landing page, and `currentBlock` (the highlighted tile) |
| `data/types.ts` | The shape of the data, with a comment on each field |

An exercise row looks like this. Leave out `dose` or `weight` for a blank cell, and add `video` (a
YouTube video id) to make the exercise play a demo:

```ts
{ name: "Spanish Squat", dose: "30 secs", weight: "—", video: "mik90mAS6fU" }
```

### Adding a new block

1. Copy `data/blocks/block-2.ts` to `data/blocks/block-3.ts`, then change `slug`, `number`, `name`,
   the export name (`block3`) and the weeks.
2. Add it to the `blocks` list in `data/index.ts`.
3. When it starts, set `currentBlock = "block-3"`.

## Running locally

Needs Node.js 20 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000. On the board pages, keys `1`–`9` jump to a tab and `←`/`→` cycle through them.

## Deployment

`main` is for testing, and the live site is served from the **`gh-pages`** branch. Pushing to `main`
never changes the live site.

To publish:

1. Check the change locally (`npm run dev`, or `npm run build` then `npm start`).
2. On GitHub, open **Actions → Deploy to gh-pages → Run workflow**, choose the branch (usually `main`)
   and run it.

The workflow builds the static site and commits it to `gh-pages`, replacing what was there. GitHub
Pages then serves it at `https://<user>.github.io/run-club/`. To roll back, revert the latest commit on
`gh-pages`.
