/**
 * Returns true when the word reads the same forward and backward, ignoring letter case.
 * Expects input that already passed validateWord(); an empty string returns false.
 * Spreading into an array iterates by code point, so letters outside the BMP
 * are not split into surrogate halves.
 */
export function isPalindrome(word: string): boolean {
  const chars = [...word.toLowerCase()];
  return chars.length > 0 && chars.join('') === chars.reverse().join('');
}
