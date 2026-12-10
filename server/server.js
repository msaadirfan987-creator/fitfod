import 'dotenv/config';
import express from 'express';
import categoryRoutes from './routes/categoryRoutes.js';
import expertRoutes from './routes/expertRoutes.js';

const app = express();
const allowedOrigins = new Set([
  'https://www.fitnessxpod.com',
  'https://fitnessxpod.com',
  'http://localhost:3000',
]);

app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (origin && allowedOrigins.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }

  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  return next();
});

const PORT = process.env.PORT || 5000;
app.use(express.json());

function sendApiInfo(req, res) {
  res.json({
    status: 'ok',
    message: 'FitPod API is running',
    endpoints: [
      '/api/health',
      '/api/categories',
      '/api/experts',
      '/api/experts?category=<slug>',
      '/api/experts/:slug',
    ],
  });
}

app.get('/', sendApiInfo);
app.get('/api', sendApiInfo);

function sendApiInfo(req, res) {
  res.json({
    status: 'ok',
    message: 'FitPod API is running',
    endpoints: [
      '/api/health',
      '/api/categories',
      '/api/experts',
      '/api/experts?category=<slug>',
      '/api/experts/:slug',
    ],
  });
}

app.get('/', sendApiInfo);
app.get('/api', sendApiInfo);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/categories', categoryRoutes);
app.use('/api/experts', expertRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    error: err.message || 'Internal server error',
  });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

export default app;
