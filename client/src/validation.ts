export const REQUIRED_MESSAGE = 'A word is required';
export const INVALID_MESSAGE = 'Input is not a valid word';

// Mirrors the server rule: letters only (Unicode letters allowed), no digits,
// spaces, punctuation or symbols. The server re-validates every request.
const LETTERS_ONLY = /^\p{L}+$/u;

/** Returns an error message, or null when the input is an acceptable word. */
export function validateWord(word: string): string | null {
  if (word.trim() === '') return REQUIRED_MESSAGE;
  return LETTERS_ONLY.test(word) ? null : INVALID_MESSAGE;
}
