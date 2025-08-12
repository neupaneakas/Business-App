const express = require('express');
const router = express.Router();
const Sale = require('../models/Sale');
const auth = require('../middleware/auth');

// Create sale
router.post('/', auth, async (req, res) => {
  try {
    const sale = new Sale(req.body);
    await sale.save();
    res.json(sale);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get sales (with optional filters)
router.get('/', auth, async (req, res) => {
  try {
    const { category, from, to } = req.query;
    const q = {};
    if (category) q.category = category;
    if (from || to) q.date = {};
    if (from) q.date.$gte = new Date(from);
    if (to) q.date.$lte = new Date(to);
    const sales = await Sale.find(q).populate('category').sort('-date');
    res.json(sales);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single sale
router.get('/:id', auth, async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id).populate('category');
    res.json(sale);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update sale
router.put('/:id', auth, async (req, res) => {
  try {
    const sale = await Sale.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(sale);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete sale
router.delete('/:id', auth, async (req, res) => {
  try {
    await Sale.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
