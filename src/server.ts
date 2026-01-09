import { app } from './app.js';
import 'dotenv/config';

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`🚀 Backend running on http://localhost:${port}`);
});
