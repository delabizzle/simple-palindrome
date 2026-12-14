import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../src/App';

function stubFetch(status: number, body: unknown) {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

async function submit(word: string) {
  if (word) await userEvent.type(screen.getByLabelText('Word'), word);
  await userEvent.click(screen.getByRole('button', { name: 'Check' }));
}

describe('word form rendering', () => {
  it('renders a word field and a Check button', () => {
    render(<App />);

    expect(screen.getByLabelText('Word')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Check' })).toBeInTheDocument();
  });
});

describe('validation messages', () => {
  it('shows "A word is required" when submitted empty, without calling the API', async () => {
    const fetchMock = stubFetch(200, { isPalindrome: true });
    render(<App />);

    await submit('');

    expect(await screen.findByText('A word is required')).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('shows "A word is required" for whitespace only', async () => {
    render(<App />);

    await submit('   ');

    expect(await screen.findByText('A word is required')).toBeInTheDocument();
  });

  it('clears the validation message after a valid submission', async () => {
    stubFetch(200, { isPalindrome: true });
    render(<App />);

    await submit('');
    expect(await screen.findByText('A word is required')).toBeInTheDocument();

    await submit('racecar');

    expect(await screen.findByRole('status')).toBeInTheDocument();
    expect(screen.queryByText('A word is required')).not.toBeInTheDocument();
  });
});

describe('invalid input entered', () => {
  it.each([
    ['numbers', 'race123'],
    ['a space', 'race car'],
    ['a special character', 'race-car'],
  ])('shows "Input is not a valid word" for %s and does not call the API', async (_label, input) => {
    const fetchMock = stubFetch(200, { isPalindrome: true });
    render(<App />);

    await submit(input);

    expect(await screen.findByText('Input is not a valid word')).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe('checking a word', () => {
  it('reports that a palindrome is a palindrome', async () => {
    const fetchMock = stubFetch(200, { isPalindrome: true });
    render(<App />);

    await submit('racecar');

    expect(await screen.findByRole('status')).toHaveTextContent('is a palindrome');
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/isPalindrome',
      expect.objectContaining({ method: 'POST', body: JSON.stringify({ word: 'racecar' }) }),
    );
  });

  it('reports that a non-palindrome is not a palindrome', async () => {
    stubFetch(200, { isPalindrome: false });
    render(<App />);

    await submit('notapal');

    expect(await screen.findByRole('status')).toHaveTextContent('is not a palindrome');
  });

  it('shows the server message when the API returns an error', async () => {
    stubFetch(400, { isPalindrome: false, message: 'Input is not a valid word' });
    render(<App />);

    await submit('abc');

    expect(await screen.findByRole('alert')).toHaveTextContent('Input is not a valid word');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('shows a friendly message when the server is unreachable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('network down')));
    render(<App />);

    await submit('abc');

    expect(await screen.findByRole('alert')).toHaveTextContent('Unable to reach the server');
  });
});
