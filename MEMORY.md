- English Idioms site: React + Vite + Tailwind. Content lives in `src/data/idioms.js`; category pages share one `src/pages/Category.jsx` view. Contact form opens the visitor's mail client (no backend).
- Idiom data shape: 5 categories (4 × 27 idioms + "phrasal-verbs" with 20 entries). Each item is `{ en, fa, meaning, examples[3] }` — note the plural `examples` array; `IdiomCard` takes `examples` (not `example`). Cards render the whole list on the flipped back face.
- A category may add a `heading` string to override the default "`emoji Title Idioms`" page title (used by "phrasal-verbs"). The home page category cards use a wrapping flex row so the 5th card stays centred.

