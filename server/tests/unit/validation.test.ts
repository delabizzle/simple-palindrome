import { describe, expect, it } from 'vitest';
import { INVALID_MESSAGE, REQUIRED_MESSAGE, validateWord } from '../../src/validation.js';

describe('validateWord', () => {
  it('accepts letters only', () => {
    expect(validateWord('racecar')).toBeNull();
    expect(validateWord('Racecar')).toBeNull();
    expect(validateWord('été')).toBeNull();
  });

  it('reports a missing word as required', () => {
    expect(validateWord(undefined)).toBe(REQUIRED_MESSAGE);
    expect(validateWord(null)).toBe(REQUIRED_MESSAGE);
    expect(validateWord('')).toBe(REQUIRED_MESSAGE);
  });

  it('reports a whitespace-only word as required', () => {
    expect(validateWord('   ')).toBe(REQUIRED_MESSAGE);
  });

  it('rejects digits', () => {
    expect(validateWord('race123')).toBe(INVALID_MESSAGE);
    expect(validateWord('12321')).toBe(INVALID_MESSAGE);
  });

  it('rejects spaces, including leading and trailing ones', () => {
    expect(validateWord('race car')).toBe(INVALID_MESSAGE);
    expect(validateWord(' racecar')).toBe(INVALID_MESSAGE);
    expect(validateWord('racecar ')).toBe(INVALID_MESSAGE);
  });

  it('rejects special characters and emoji', () => {
    expect(validateWord('race-car')).toBe(INVALID_MESSAGE);
    expect(validateWord("race'car")).toBe(INVALID_MESSAGE);
    expect(validateWord('racecar!')).toBe(INVALID_MESSAGE);
    expect(validateWord('😀a😀')).toBe(INVALID_MESSAGE);
  });

  it('rejects non-string values', () => {
    expect(validateWord(12321)).toBe(INVALID_MESSAGE);
    expect(validateWord(['racecar'])).toBe(INVALID_MESSAGE);
    expect(validateWord({})).toBe(INVALID_MESSAGE);
  });
});
