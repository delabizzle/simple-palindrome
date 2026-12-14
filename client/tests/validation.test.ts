import { describe, expect, it } from 'vitest';
import { validateWord } from '../src/validation';

describe('client validateWord', () => {
  it('accepts letters only', () => {
    expect(validateWord('racecar')).toBeNull();
  });

  it('requires a word', () => {
    expect(validateWord('')).toBe('A word is required');
    expect(validateWord('   ')).toBe('A word is required');
  });

  it.each(['race123', 'race car', 'race-car', 'racecar!', ' racecar'])(
    'rejects "%s" as not a valid word',
    (input) => {
      expect(validateWord(input)).toBe('Input is not a valid word');
    },
  );
});
