# English Idioms 📖

Learn common English idioms with Persian translations, meanings, example sentences and audio pronunciation.

## Stack

React 18 + Vite + Tailwind CSS + React Router.

## Scripts

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
npm run preview
```

## Structure

```
src/
  App.jsx              routes
  main.jsx             entry + Router
  tailwind.css         Tailwind layers + flip-card CSS
  data/idioms.js       all content (categories, items, popular list)
  components/          presentational pieces (Header, Footer, cards, forms)
  pages/               route-level views (Home, About, Contact, Category, NotFound)
```

Category routes (`/daily-life`, `/business`, `/lovely`, `/travel`) are served by the
single `pages/Category.jsx` view, which resolves the slug through `data/idioms.js`
and falls back to the 404 page for unknown slugs.

Search lives at `/search?q=…` (`pages/Search.jsx`). Matching helpers in `utils/search.js`
normalize Persian letters/ZWNJ, search English, Persian, meaning and example text, and
produce the `<mark>` runs shown in results. Category pages reuse the same helpers for
their inline filter.

## Content

`data/idioms.js` holds 4 categories × 27 idioms (108 total, 324 example sentences).
Every item has the shape `{ en, fa, meaning, examples: [3 sentences] }` — keep the
plural `examples` key, since `IdiomCard` renders the whole array on the flipped back face.

