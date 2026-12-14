import 'dotenv/config';
import { createApp } from './app.js';

const port = Number(process.env.PORT ?? 3000);
const app = createApp(process.env.CORS_ORIGIN);

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
