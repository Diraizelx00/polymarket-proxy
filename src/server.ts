import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

// CORS
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-api-key'],
}));

// Health check
app.get('/api/healthz', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    message: 'Polymarket proxy server is healthy 🚀',
  });
});

// Proxy Gamma
app.use('/api/gamma', createProxyMiddleware({
  target: 'https://gamma-api.polymarket.com',
  changeOrigin: true,
  pathRewrite: { '^/api/gamma': '' },
  secure: true,
  xfwd: true,
}));

// Proxy Data
app.use('/api/data', createProxyMiddleware({
  target: 'https://data-api.polymarket.com',
  changeOrigin: true,
  pathRewrite: { '^/api/data': '' },
  secure: true,
  xfwd: true,
}));

// Proxy Clob
app.use('/api/clob', createProxyMiddleware({
  target: 'https://clob.polymarket.com',
  changeOrigin: true,
  pathRewrite: { '^/api/clob': '' },
  secure: true,
  xfwd: true,
}));

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Polymarket Proxy Server berjalan di port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/api/healthz`);
});
