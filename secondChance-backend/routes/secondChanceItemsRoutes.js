const express = require('express');
const router = express.Router();
const multer = require('multer');
const { ObjectId } = require('mongodb');
const { connectToDatabase } = require('../models/db');   // ✅ صحیح path

const upload = multer({ dest: 'uploads/' });

// 1: connectToDatabase()
connectToDatabase();

// 2: POST + upload.single('file')
router.post('/api/secondchance/items', upload.single('file'), async (req, res) => {
  try {
    const db = await connectToDatabase();
    const newItem = {
      name: req.body.name,
      category: req.body.category,
      description: req.body.description,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : null,
      createdAt: new Date()
    };
    const result = await db.collection('items').insertOne(newItem);
    res.status(201).json({ message: 'Item created', id: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3: GET /api/secondchance/items
router.get('/api/secondchance/items', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const items = await db.collection('items').find().toArray();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3: GET /api/secondchance/items/:id
router.get('/api/secondchance/items/:id', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const item = await db.collection('items').findOne({ _id: new ObjectId(req.params.id) });
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4: DELETE /api/secondchance/items/:id
router.delete('/api/secondchance/items/:id', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const result = await db.collection('items').deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
