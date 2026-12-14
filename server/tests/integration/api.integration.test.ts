import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../src/app.js';

const app = createApp();

describe('POST /api/isPalindrome', () => {
  it('returns 200 and isPalindrome true for "racecar"', async () => {
    const res = await request(app).post('/api/isPalindrome').send({ word: 'racecar' });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ isPalindrome: true });
  });

  it('returns 200 and isPalindrome false for "notapal"', async () => {
    const res = await request(app).post('/api/isPalindrome').send({ word: 'notapal' });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ isPalindrome: false });
  });

  it('returns 400 "A word is required" when the word is missing', async () => {
    const res = await request(app).post('/api/isPalindrome').send({});

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ isPalindrome: false, message: 'A word is required' });
  });

  it('returns 400 "A word is required" when the word is blank', async () => {
    const res = await request(app).post('/api/isPalindrome').send({ word: '   ' });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('A word is required');
  });

  it.each([
    ['digits', 'race123'],
    ['only digits', '12321'],
    ['a space', 'race car'],
    ['a special character', 'race-car'],
    ['trailing punctuation', 'racecar!'],
  ])('returns 400 "Input is not a valid word" for %s', async (_label, word) => {
    const res = await request(app).post('/api/isPalindrome').send({ word });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ isPalindrome: false, message: 'Input is not a valid word' });
  });

  it('returns 400 "Input is not a valid word" when the word is not a string', async () => {
    const res = await request(app).post('/api/isPalindrome').send({ word: 12321 });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ isPalindrome: false, message: 'Input is not a valid word' });
  });

  it('returns a JSON 400 without a stack trace for malformed JSON', async () => {
    const res = await request(app)
      .post('/api/isPalindrome')
      .set('Content-Type', 'application/json')
      .send('{"word": ');

    expect(res.status).toBe(400);
    expect(res.body.isPalindrome).toBe(false);
    expect(typeof res.body.message).toBe('string');
    expect(JSON.stringify(res.body)).not.toMatch(/at .*\.(ts|js)/);
  });

  it('returns a JSON 404 for unknown API routes', async () => {
    const res = await request(app).get('/api/nope');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ isPalindrome: false, message: 'Not found' });
  });
});
