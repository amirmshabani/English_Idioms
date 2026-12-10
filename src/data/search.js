import { categories } from './idioms';
import { tokenize, foldPersian } from '../utils/text';

// Every entry of every category, tagged with where it came from. The home page
// search runs over this flat list, a category page filters it by `categoryId`.
export const searchIndex = categories.flatMap((category) =>
  category.items.map((item) => ({
    ...item,
    categoryId: category.id,
    categoryTitle: category.title,
    categoryPath: category.path,
    categoryEmoji: category.emoji,
    accent: category.accent,
  })),
);

// Scores a match so the closest hit floats to the top: an exact phrase beats
// a phrase inside an example sentence.
function scoreItem(item, tokens, phrase) {
  const en = foldPersian(item.en);
  const fa = foldPersian(item.fa);
  const meaning = foldPersian(item.meaning);
  const examples = item.examples.map((example) => foldPersian(example));

  let score = 0;
  if (en === phrase) score += 120;
  if (en.startsWith(phrase)) score += 60;
  if (en.includes(phrase)) score += 40;
  if (fa.includes(phrase)) score += 30;
  if (meaning.includes(phrase)) score += 20;

  for (const token of tokens) {
    if (en.includes(token)) score += 18;
    if (en.startsWith(token)) score += 8;
    if (fa.includes(token)) score += 14;
    if (meaning.includes(token)) score += 10;
    if (examples.some((example) => example.includes(token))) score += 6;
  }

  return score;
}

/**
 * Searches phrases, Persian translations, meanings and example sentences.
 * Returns the matching entries, best match first, each one carrying the
 * example sentences that matched so the UI can point at them.
 */
export function searchIdioms(query, { categoryId } = {}) {
  const tokens = tokenize(query);
  if (!tokens.length) return [];

  const phrase = foldPersian(String(query).trim());
  const pool = categoryId
    ? searchIndex.filter((item) => item.categoryId === categoryId)
    : searchIndex;

  return pool
    .map((item) => ({
      item,
      score: scoreItem(item, tokens, phrase),
      matchedExamples: item.examples.filter((example) =>
        tokens.some((token) => foldPersian(example).includes(token)),
      ),
    }))
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score || a.item.en.localeCompare(b.item.en))
    .map((hit) => ({ ...hit.item, matchedExamples: hit.matchedExamples }));
}
