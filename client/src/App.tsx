import { useState, type FormEvent } from 'react';
import { ApiError, checkWord } from './api';
import { validateWord } from './validation';

type Outcome = { word: string; isPalindrome: boolean } | null;

export function App() {
  const [word, setWord] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<Outcome>(null);
  const [checking, setChecking] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);
    setOutcome(null);

    const error = validateWord(word);
    setValidationError(error);
    if (error) return;

    setChecking(true);
    try {
      const result = await checkWord(word);
      setOutcome({ word, isPalindrome: result.isPalindrome });
    } catch (err) {
      setServerError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setChecking(false);
    }
  }

  return (
    <main className="page">
      <form className="panel" onSubmit={handleSubmit} noValidate aria-labelledby="title">
        <h1 id="title">Palindrome checker</h1>

        <div className="field">
          <label htmlFor="word">Word</label>
          <input
            id="word"
            name="word"
            type="text"
            placeholder="racecar"
            autoComplete="off"
            value={word}
            onChange={(e) => setWord(e.target.value)}
            aria-invalid={validationError ? true : undefined}
            aria-describedby={validationError ? 'word-error' : undefined}
          />
          {validationError && (
            <p id="word-error" className="error" role="alert">
              {validationError}
            </p>
          )}
        </div>

        <button type="submit" disabled={checking}>
          {checking ? 'Checking…' : 'Check'}
        </button>

        {serverError && (
          <p className="error" role="alert">
            {serverError}
          </p>
        )}

        {outcome && (
          <p className={outcome.isPalindrome ? 'result yes' : 'result no'} role="status">
            {outcome.isPalindrome
              ? `Yes, “${outcome.word}” is a palindrome.`
              : `No, “${outcome.word}” is not a palindrome.`}
          </p>
        )}
      </form>
    </main>
  );
}
