import cors from 'cors';
import express, { type Express, type NextFunction, type Request, type Response } from 'express';
import { isPalindrome } from './palindrome.js';
import { validateWord } from './validation.js';

interface HttpError extends Error {
  type?: string;
}

function fail(res: Response, status: number, message: string): void {
  res.status(status).json({ isPalindrome: false, message });
}

export function createApp(corsOrigin = 'http://localhost:5173'): Express {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors({ origin: corsOrigin }));
  app.use(express.json({ limit: '10kb' }));

  app.post('/api/isPalindrome', (req: Request, res: Response) => {
    const word = (req.body as { word?: unknown } | undefined)?.word;
    const error = validateWord(word);
    if (error) {
      fail(res, 400, error);
      return;
    }
    res.status(200).json({ isPalindrome: isPalindrome(word as string) });
  });

  app.use('/api', (_req, res) => fail(res, 404, 'Not found'));

  // Final handler: never leaks stack traces or internal messages.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  app.use((err: HttpError, _req: Request, res: Response, _next: NextFunction) => {
    if (err.type === 'entity.parse.failed') {
      fail(res, 400, 'Invalid JSON in request body');
      return;
    }
    console.error('Unhandled error:', err.message);
    fail(res, 500, 'Something went wrong. Please try again.');
  });

  return app;
}
