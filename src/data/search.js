// categories = list of idiom groups, each with its own items
import { categories } from "./idioms";
// tokenize = split text into words, foldPersian = normalize Persian letters (e.g. ي → ی)
import { tokenize, foldPersian } from "../utils/text";

// Normalize one item so static and user-submitted idioms share a shape.
function normalize(item) {
  return {
    ...item,
    examples: item.examples?.length ? item.examples : item.example ? [item.example] : [],
  };
}

// STEP 1: Build one big flat list of all idioms from all categories.
// flatMap = loop over categories and merge all items into a single array.
export const searchIndex = categories.flatMap((category) =>
  category.items.map((item) => ({
    ...item, // keep the original idiom data (en, fa, meaning, examples)
    // Add info about the category so the UI knows where each idiom came from
    categoryId: category.id,
    categoryTitle: category.title,
    categoryPath: category.path,
    categoryEmoji: category.emoji,
    accent: category.accent,
  })),
);

// STEP 2: Give each idiom a score. Higher score = better match.
function scoreItem(item, tokens, phrase) {
  // Normalize all text so Persian search works even with different letter forms
  const en = foldPersian(item.en);
  const fa = foldPersian(item.fa);
  const meaning = foldPersian(item.meaning);
  const examples = item.examples.map((example) => foldPersian(example));

  let score = 0;

  // Score based on the WHOLE search phrase (bigger points = better match)
  if (en === phrase) score += 120; // exact match
  if (en.startsWith(phrase)) score += 60; // idiom starts with the phrase
  if (en.includes(phrase)) score += 40; // phrase appears inside the idiom
  if (fa.includes(phrase)) score += 30; // found in the Persian translation
  if (meaning.includes(phrase)) score += 20; // found in the meaning

  // Score based on each single WORD of the search
  for (const token of tokens) {
    if (en.includes(token)) score += 18;
    if (en.startsWith(token)) score += 8;
    if (fa.includes(token)) score += 14;
    if (meaning.includes(token)) score += 10;
    // Words found in example sentences count the least
    if (examples.some((example) => example.includes(token))) score += 6;
  }

  return score; // 0 means no match at all
}

// STEP 3: The main search function used by the UI.
// The optional categoryId limits the search to one category.
export function searchIdioms(query, { categoryId, extra = [] } = {}) {
  // Split the query into words
  const tokens = tokenize(query);
  // Empty search = empty result
  if (!tokens.length) return [];

  // The full phrase (trimmed and normalized) for exact/phrase matching
  const phrase = foldPersian(String(query).trim());

  // Approved user submissions are indexed alongside the static ones.
  const pool = [
    ...searchIndex,
    ...extra.map((item) => {
      const category = categories.find((c) => c.id === item.categoryId);
      return normalize({
        ...item,
        categoryTitle: category?.title || '',
        categoryPath: category?.path || '/',
        categoryEmoji: category?.emoji || '',
      });
    }),
  ];

  // If a category is given, search only inside it; otherwise search everything
  const filtered = categoryId
    ? pool.filter((item) => item.categoryId === categoryId)
    : pool;

  return (
    filtered
      // Calculate the score, and collect the example sentences that matched
      .map((item) => ({
        item,
        score: scoreItem(item, tokens, phrase),
        matchedExamples: item.examples.filter((example) =>
          tokens.some((token) => foldPersian(example).includes(token)),
        ),
      }))
      // Remove idioms that didn't match at all
      .filter((hit) => hit.score > 0)
      // Best score first; if scores are equal, sort alphabetically by English
      .sort((a, b) => b.score - a.score || a.item.en.localeCompare(b.item.en))
      // Return the idiom data plus its matched examples (so the UI can highlight them)
      .map((hit) => ({ ...hit.item, matchedExamples: hit.matchedExamples }))
  );
}
