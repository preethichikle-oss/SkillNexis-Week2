const express = require('express');
const mongoose = require('mongoose');
const Task = require('../models/Task');

const router = express.Router();
const editableFields = ['title', 'description', 'completed', 'dueDate'];

function isValidId(id) {
  return mongoose.isValidObjectId(id);
}

// List tasks. Optional filters: ?completed=true and ?limit=25
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.completed !== undefined) {
      if (!['true', 'false'].includes(req.query.completed)) {
        return res.status(400).json({ error: 'completed must be true or false' });
      }
      filter.completed = req.query.completed === 'true';
    }

    const limit = req.query.limit === undefined ? 100 : Number(req.query.limit);
    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      return res.status(400).json({ error: 'limit must be an integer from 1 to 100' });
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 }).limit(limit);
    return res.json({ data: tasks });
  } catch (error) {
    return next(error);
  }
});

// Get one task
router.get('/:id', async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ error: 'Invalid task id' });
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    return res.json({ data: task });
  } catch (error) {
    return next(error);
  }
});

// Add a task
router.post('/', async (req, res, next) => {
  try {
    const task = await Task.create(req.body);
    return res.status(201).json({ data: task });
  } catch (error) {
    return next(error);
  }
});

// Update supplied fields (partial update)
router.patch('/:id', async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ error: 'Invalid task id' });
    const updates = Object.fromEntries(
      Object.entries(req.body).filter(([field]) => editableFields.includes(field))
    );
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: `Provide at least one editable field: ${editableFields.join(', ')}` });
    }

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!task) return res.status(404).json({ error: 'Task not found' });
    return res.json({ data: task });
  } catch (error) {
    return next(error);
  }
});

// Delete a task
router.delete('/:id', async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ error: 'Invalid task id' });
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
