import { tokenize, tokenPattern, foldPersian } from './text';

/**
 * Wraps every query token found inside `text` with a <mark> so the matching
 * part of a phrase, translation or example sentence stands out.
 */
export default function Highlight({ text = '', query = '' }) {
  const tokens = tokenize(query);
  if (!tokens.length) return text;

  const pattern = new RegExp(`(${tokens.map(tokenPattern).join('|')})`, 'gi');
  const parts = String(text).split(pattern);
  const folded = new Set(tokens);

  return parts.map((part, index) =>
    folded.has(foldPersian(part)) ? (
      <mark key={index} className="search-mark">
        {part}
      </mark>
    ) : (
      <span key={index}>{part}</span>
    ),
  );
}
