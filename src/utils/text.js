// Small text helpers shared by the search UI.

// Persian/Arabic letters have several encodings in real-world text: Arabic yeh
// (ي) vs Persian yeh (ی), Arabic kaf (ك) vs Persian kaf (ک), plus ZWNJ and
// direction marks. Folding them makes search and highlighting consistent.
export function foldPersian(value) {
  return String(value || '')
    .replace(/[\u200c\u200e\u200f]/g, '')
    .replace(/\u064a/g, '\u06cc')
    .replace(/\u0643/g, '\u06a9')
    .toLowerCase();
}

// Splits a raw query into lowercase search tokens.
export function tokenize(query) {
  return String(query || '')
    .split(/[\s,،؛]+/)
    .map((token) => foldPersian(token).trim())
    .filter((token) => token.length > 0);
}

// Escapes a token so it can safely be used inside a RegExp.
export function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Regex source for one token where Persian letter variants are interchangeable,
// so a query typed with Arabic yeh still highlights text written with Persian yeh.
export function tokenPattern(token) {
  return foldPersian(token)
    .split('')
    .map((char) => {
      if (char === '\u06cc') return '[یيى]';
      if (char === '\u06a9') return '[کك]';
      return escapeRegExp(char);
    })
    .join('');
}
