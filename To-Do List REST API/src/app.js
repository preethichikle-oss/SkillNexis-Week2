const express = require('express');
const tasksRouter = require('./routes/tasks');

const app = express();

app.use(express.json({ limit: '16kb' }));

app.get('/', (req, res) => {
  res.json({
    name: 'To-Do List REST API',
    status: 'running',
    health: '/api/health',
    tasks: '/api/tasks',
    endpoints: {
      create: 'POST /api/tasks',
      list: 'GET /api/tasks',
      get: 'GET /api/tasks/:id',
      update: 'PATCH /api/tasks/:id',
      delete: 'DELETE /api/tasks/:id',
    },
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/tasks', tasksRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ error: 'Request body must be valid JSON' });
  }
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ error: error.message });
  }
  console.error(error);
  return res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
