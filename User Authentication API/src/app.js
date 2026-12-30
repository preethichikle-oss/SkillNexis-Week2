const express = require('express');
const authRouter = require('./routes/auth');

const app = express();
app.use(express.json({ limit: '16kb' }));

app.get('/', (req, res) => {
  res.json({
    name: 'User Authentication API',
    status: 'running',
    health: '/api/health',
    endpoints: {
      register: 'POST /api/auth/register',
      login: 'POST /api/auth/login',
      currentUser: 'GET /api/auth/me (Bearer token required)',
    },
  });
});

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRouter);

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ error: 'Request body must be valid JSON' });
  }
  if (error.code === 11000) {
    return res.status(409).json({ error: 'An account with this email already exists' });
  }
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ error: error.message });
  }
  console.error(error);
  return res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
