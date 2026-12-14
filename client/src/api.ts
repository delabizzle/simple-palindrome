export interface PalindromeResult {
  isPalindrome: boolean;
}

export class ApiError extends Error {}

/** Calls the API. Throws ApiError with a user-readable message on any failure. */
export async function checkWord(word: string): Promise<PalindromeResult> {
  let res: Response;
  try {
    res = await fetch('/api/isPalindrome', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ word }),
    });
  } catch {
    throw new ApiError('Unable to reach the server. Check your connection and try again.');
  }

  let body: { isPalindrome?: boolean; message?: string } = {};
  try {
    body = await res.json();
  } catch {
    /* non-JSON response: fall through to the generic error */
  }
  if (!res.ok) throw new ApiError(body.message ?? 'Something went wrong. Please try again.');
  return { isPalindrome: body.isPalindrome === true };
}
