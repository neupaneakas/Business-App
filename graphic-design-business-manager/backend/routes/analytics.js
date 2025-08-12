const express = require('express');
const router = express.Router();
const Sale = require('../models/Sale');
const auth = require('../middleware/auth');

// GET /api/analytics/monthly
router.get('/monthly', auth, async (req, res) => {
  try {
    const results = await Sale.aggregate([
      { $group: { _id: { $dateToString: { format: '%Y-%m', date: '$date' } }, total: { $sum: '$price' }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/analytics/by-category
router.get('/by-category', auth, async (req, res) => {
  try {
    const results = await Sale.aggregate([
      { $group: { _id: '$category', total: { $sum: '$price' } } },
      { $lookup: { from: 'categories', localField: '_id', foreignField: '_id', as: 'category' } },
      { $unwind: { path: '$category', preserveNullAndEmptyArrays: true } },
      { $project: { _id: 1, total: 1, name: '$category.name' } }
    ]);
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
