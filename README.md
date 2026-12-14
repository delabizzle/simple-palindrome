# Palindrome Checker

A small full-stack app that tells you whether a word reads the same forward and backward.
React + Vite + TypeScript on the front end, Node + Express + TypeScript on the back end,
tested with Vitest, React Testing Library and Supertest.

## Project layout

```
.
├── .env.example        # copy to server/.env
├── package.json        # npm workspaces + root scripts
├── server/             # Express API
│   ├── src/            # palindrome.ts, validation.ts, app.ts, index.ts
│   └── tests/{unit,integration}
└── client/             # React app
    ├── src/            # App.tsx, api.ts, validation.ts
    └── tests/
```

## Setup

Requirements: Node.js 20+ and npm 9+.

```bash
npm install
cp .env.example server/.env    # optional: defaults work for local development
npm run dev
```

Open http://localhost:5173. The API runs on http://localhost:3000 and Vite proxies `/api` to it.
Try the seeded word `racecar`.

| Variable      | Default                 | Purpose                           |
| ------------- | ----------------------- | --------------------------------- |
| `PORT`        | `3000`                  | API port                          |
| `CORS_ORIGIN` | `http://localhost:5173` | Browser origin allowed to call it |

## Scripts

| Script                     | What it does                                                   |
| -------------------------- | -------------------------------------------------------------- |
| `npm run dev`              | API (watch mode) and Vite dev server together                  |
| `npm run build`            | Type-check and build server (`server/dist`) and client (`client/dist`) |
| `npm test`                 | All backend and frontend tests                                 |
| `npm run test:unit`        | Backend unit tests + frontend tests                            |
| `npm run test:integration` | Backend API integration tests (Supertest)                      |
| `npm run lint`             | ESLint + `tsc --noEmit` for both packages                      |

## Validation rules

Only letters are accepted. Digits, spaces and special characters are rejected, with no
trimming: `" racecar"` and `"race car"` are both invalid.

| Input                                  | Message                       |
| -------------------------------------- | ----------------------------- |
| Missing, empty, or whitespace-only     | `A word is required`          |
| Anything else that is not all letters  | `Input is not a valid word`   |

"Letters" means Unicode letters, so `été` is accepted while `race123`, `race car`,
`race-car` and emoji are not. Matching is case-insensitive (`Racecar` is a palindrome).
The same rules run in the browser (instant feedback on submit) and on the server (the
authority, since API clients can skip the UI).

## API

### `POST /api/isPalindrome`

Request: `{ "word": "racecar" }`

| Case                              | Status | Body                                                          |
| --------------------------------- | ------ | ------------------------------------------------------------- |
| Word is a palindrome              | 200    | `{ "isPalindrome": true }`                                    |
| Word is not a palindrome          | 200    | `{ "isPalindrome": false }`                                   |
| Word missing or blank             | 400    | `{ "isPalindrome": false, "message": "A word is required" }`  |
| Not all letters, or not a string  | 400    | `{ "isPalindrome": false, "message": "Input is not a valid word" }` |
| Malformed JSON                    | 400    | `{ "isPalindrome": false, "message": "Invalid JSON in request body" }` |
| Unexpected server error           | 500    | `{ "isPalindrome": false, "message": "Something went wrong. Please try again." }` |

A valid word that is not a palindrome is a normal answer (200), not a failure. Stack traces
are never returned to clients.

## Production build

```bash
npm run build
cd server && npm start     # API from server/dist
```

Serve `client/dist` from a static host or reverse proxy that forwards `/api` to the server.
