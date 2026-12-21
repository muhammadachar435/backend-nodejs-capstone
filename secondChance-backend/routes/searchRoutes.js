const express = require('express');
const router = express.Router();
const { connectToDatabase } = require('../models/db');

router.get('/api/secondchance/search', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const { category } = req.query;

    // Filter on category
    const query = {};
    if (category) {
      query.category = category;
    }

    const items = await db.collection('items').find(query).toArray();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
