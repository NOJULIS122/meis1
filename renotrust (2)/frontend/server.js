import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the /dist folder if it exists, otherwise serve root
const distPath = path.join(__dirname, 'dist');
const servePath = fs.existsSync(distPath) ? distPath : __dirname;

app.use(express.static(servePath));

// Return index.html for all non-API routes (SPA support)
app.get('*', (req, res) => {
  res.sendFile(path.join(servePath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Serving static files from: ${servePath}`);
});
