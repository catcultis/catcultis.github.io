import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use((req, res, next) => {
  if (req.path === '/sw.js') {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Service-Worker-Allowed', '/');
  } else if (req.path === '/manifest.json') {
    res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
  } else if (req.path.startsWith('/models/')) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (req.path.startsWith('/wallpapers/')) {
    res.setHeader('Cache-Control', 'public, max-age=2592000');
  }
  next();
});

app.use(
  express.static(__dirname, {
    extensions: ['html'],
  })
);

app.listen(PORT, HOST, () => {
  console.log(`Catcul static server listening on http://${HOST}:${PORT}`);
});
