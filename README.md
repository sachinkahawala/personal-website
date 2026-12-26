# coldforge.me

Personal site of Sachin Kahawala - Senior Data Scientist & AI Architect.

## Working on the site

```sh
npm install
npm run dev      # local preview
npm run build    # what Vercel runs; also builds the blog search index
```

Work on a branch to get a preview, then merge to `main` to update the live site.

## Inside the models

The interactive book at `/inside-the-models` has its own design and scripts, separate from the rest of the site.

| Part | Where |
| --- | --- |
| Page head, share details and footer | `src/pages/inside-the-models.astro` |
| Text of every chapter | `src/book/body.html` |
| Styles, scripts and data | `public/inside-the-models/` |
| Pictures for the opening scenes | `public/inside-the-models/art/` |
| Card on the home page | `src/components/BookCard.astro` |

Links to the book use `data-astro-reload`, because its scripts need a full page load.
