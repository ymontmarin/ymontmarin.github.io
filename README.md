# ymontmarin.github.io

Personal research website of Yann de Mont-Marin, built with [Astro](https://astro.build) (no theme).
Single column, light by default with a dark-mode toggle.

```sh
npm install
npm run dev      # http://localhost:4321 (drafts visible)
npm run build    # static site in dist/
```

## Add things

Papers and software with `selected: true` appear on the home page; /papers/ and /software/ list everything.

- **Paper**: add an entry at the right place in `src/data/papers.yaml` (newest first) and an illustration in `public/teasers/`.
  Topic (`geometry`, `contact`, `motion`, `learning`) sets the colour; palette in `src/data/topics.ts`.
- **Co-author**: add them to `src/data/people.yaml`. With a `url`, their name is linked on every paper and on /people.
- **People photos**: drop a square `public/people/<id>.jpg` (160×160) and it replaces the initials.
- **Preview image** (`public/og.png`, shown when the site is shared): source in `scripts/og.html`; open it in a browser at 1200×630 and screenshot.
- **Blog**: currently switched off. Set `BLOG_ENABLED = true` in `src/data/site.ts` to publish /blog, /rss.xml and the menu link.
- **Blog post**: new `.md` or `.mdx` file in `src/content/blog/`. Math with `$...$` / `$$...$$`.
  `draft: true` keeps it out of the live site. Delete `example-post.mdx` once you have a real post.

Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.
