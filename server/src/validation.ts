export const REQUIRED_MESSAGE = 'A word is required';
export const INVALID_MESSAGE = 'Input is not a valid word';

// Letters only. \p{L} covers accented and non-Latin letters (e.g. "été", "ада");
// digits, spaces, punctuation, symbols and emoji are all rejected.
const LETTERS_ONLY = /^\p{L}+$/u;

/** Returns an error message, or null when the input is an acceptable word. */
export function validateWord(word: unknown): string | null {
  if (word === undefined || word === null) return REQUIRED_MESSAGE;
  if (typeof word !== 'string') return INVALID_MESSAGE;
  if (word.trim() === '') return REQUIRED_MESSAGE;
  return LETTERS_ONLY.test(word) ? null : INVALID_MESSAGE;
}
