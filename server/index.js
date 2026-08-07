import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import orderRoutes from './routes/orders.js';
import aiRoutes from './routes/ai.js';
import { seedData } from './seed.js';

import { initPostgres, getIsPostgresConnected } from './db_postgres.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Init PostgreSQL & Seed Data
initPostgres();
seedData();

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/ai', aiRoutes);

// System Health Status API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    platform: 'B2B Tech Marketplace Engine',
    database: getIsPostgresConnected() ? 'PostgreSQL (Active)' : 'File-Backed JSON DB (Fallback Mode)',
    hfModel: process.env.HF_MODEL || 'Qwen/Qwen2.5-Coder-32B-Instruct (Hugging Face Open-Source)',
    timestamp: new Date().toISOString()
  });
});

// Serve frontend in production build if present
const distPath = path.join(__dirname, '..', 'dist');
app.use(express.static(distPath));

app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) {
      res.send('B2B Textile Marketplace Server is running. Launch Vite client on http://localhost:3000');
    }
  });
});

if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(` B2B Tech Marketplace Server running on port ${PORT}`);
    console.log(` Hugging Face Open-Source Model integration active.`);
    console.log(`====================================================`);
  });
}

export default app;
