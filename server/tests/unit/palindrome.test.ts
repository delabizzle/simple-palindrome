import { describe, expect, it } from 'vitest';
import { isPalindrome } from '../../src/palindrome.js';

describe('isPalindrome', () => {
  it('returns true for the seeded word "racecar"', () => {
    expect(isPalindrome('racecar')).toBe(true);
  });

  it('returns false for a non-palindrome', () => {
    expect(isPalindrome('notapal')).toBe(false);
  });

  it('returns true for a single letter', () => {
    expect(isPalindrome('a')).toBe(true);
  });

  it('handles even-length palindromes', () => {
    expect(isPalindrome('abba')).toBe(true);
  });

  it('handles odd-length palindromes', () => {
    expect(isPalindrome('level')).toBe(true);
  });

  it('is case-insensitive', () => {
    expect(isPalindrome('Racecar')).toBe(true);
    expect(isPalindrome('RaceCAR')).toBe(true);
  });

  it('returns false for an empty string', () => {
    expect(isPalindrome('')).toBe(false);
  });

  it('works with accented letters', () => {
    expect(isPalindrome('été')).toBe(true);
    expect(isPalindrome('éta')).toBe(false);
  });
});
