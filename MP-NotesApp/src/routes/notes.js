const express = require('express');
const mongoose = require('mongoose');
const Note = require('../models/Note');
const requireAuth = require('../middleware/requireAuth');

const router = express.Router();
router.use(requireAuth);

function validateNoteBody(body, partial = false) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return 'Body must be a JSON object';
  const allowed = ['title', 'content'];
  if (Object.keys(body).some((key) => !allowed.includes(key))) return 'Only title and content are allowed';
  if (!partial && !Object.hasOwn(body, 'title')) return 'Title is required';
  if (Object.hasOwn(body, 'title') && (typeof body.title !== 'string' || !body.title.trim())) return 'Title must be a non-empty string';
  if (Object.hasOwn(body, 'title') && body.title.trim().length > 200) return 'Title cannot exceed 200 characters';
  if (Object.hasOwn(body, 'content') && typeof body.content !== 'string') return 'Content must be a string';
  if (Object.hasOwn(body, 'content') && body.content.length > 20000) return 'Content cannot exceed 20000 characters';
  if (partial && Object.keys(body).length === 0) return 'Provide a title or content to update';
  return null;
}

router.route('/')
  .get(async (req, res, next) => {
    try {
      const notes = await Note.find({ owner: req.userId }).sort({ updatedAt: -1 });
      return res.json({ notes });
    } catch (error) { return next(error); }
  })
  .post(async (req, res, next) => {
    const validationError = validateNoteBody(req.body);
    if (validationError) return res.status(400).json({ error: validationError });
    try {
      const note = await Note.create({ title: req.body.title.trim(), content: req.body.content ?? '', owner: req.userId });
      return res.status(201).json({ note });
    } catch (error) { return next(error); }
  });

router.route('/:id')
  .get(async (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Invalid note id' });
    try {
      const note = await Note.findOne({ _id: req.params.id, owner: req.userId });
      if (!note) return res.status(404).json({ error: 'Note not found' });
      return res.json({ note });
    } catch (error) { return next(error); }
  })
  .patch(async (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Invalid note id' });
    const validationError = validateNoteBody(req.body, true);
    if (validationError) return res.status(400).json({ error: validationError });
    const updates = {};
    if (Object.hasOwn(req.body, 'title')) updates.title = req.body.title.trim();
    if (Object.hasOwn(req.body, 'content')) updates.content = req.body.content;
    try {
      const note = await Note.findOneAndUpdate(
        { _id: req.params.id, owner: req.userId }, updates,
        { new: true, runValidators: true }
      );
      if (!note) return res.status(404).json({ error: 'Note not found' });
      return res.json({ note });
    } catch (error) { return next(error); }
  })
  .delete(async (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Invalid note id' });
    try {
      const note = await Note.findOneAndDelete({ _id: req.params.id, owner: req.userId });
      if (!note) return res.status(404).json({ error: 'Note not found' });
      return res.status(204).end();
    } catch (error) { return next(error); }
  });

module.exports = router;
