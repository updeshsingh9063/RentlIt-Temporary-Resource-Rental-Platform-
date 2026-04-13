const express = require('express');
const router = express.Router();
const Item = require('../models/Item');
const { auth, checkRole } = require('../middleware/auth');

// @route   GET api/items
// @desc    Get all items with search/filter
router.get('/', async (req, res) => {
  try {
    const { search, category, minPrice, maxPrice, city } = req.query;
    let query = { isAvailable: true };

    if (search) query.name = { $regex: search, $options: 'i' };
    if (category) query.category = category;
    if (minPrice || maxPrice) {
      query.pricePerDay = {};
      if (minPrice) query.pricePerDay.$gte = Number(minPrice);
      if (maxPrice) query.pricePerDay.$lte = Number(maxPrice);
    }
    if (city) query['location.city'] = city;

    const items = await Item.find(query).populate('owner', 'name avatar');
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @ route  GET api/items/owner
// @ desc   Get all items owned by current user
router.get('/owner', auth, async (req, res) => {
  try {
    const items = await Item.find({ owner: req.user.id });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   GET api/items/:id
// @desc    Get single item
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate('owner', 'name avatar ratings');
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST api/items
// @desc    Create an item (Owner only)
router.post('/', [auth, checkRole('owner')], async (req, res) => {
  try {
    const newItem = new Item({
      ...req.body,
      owner: req.user.id
    });
    const item = await newItem.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
