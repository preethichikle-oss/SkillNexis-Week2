const express = require('express');
const notesRouter = require('./routes/notes');

const app = express();
app.use(express.json({ limit: '32kb' }));

app.get('/', (req, res) => res.json({
  name: 'Notes App Backend',
  status: 'running',
  health: '/api/health',
  notes: '/api/notes (Bearer token required)',
}));
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/notes', notesRouter);
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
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
