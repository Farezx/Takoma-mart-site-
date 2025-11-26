const express = require('express');
const router = express.Router();

// Get all categories
router.get('/', async (req, res) => {
  try {
    res.json({
      success: true,
      categories: [
        { id: 1, name: 'Fresh Produce', icon: '🥬' },
        { id: 2, name: 'Dairy & Eggs', icon: '🥛' },
        { id: 3, name: 'Meat & Seafood', icon: '🥩' },
        { id: 4, name: 'Bakery', icon: '🍞' },
        { id: 5, name: 'Pantry Staples', icon: '🥫' },
        { id: 6, name: 'Beverages', icon: '🍹' },
        { id: 7, name: 'Snacks', icon: '🍿' },
        { id: 8, name: 'Frozen Foods', icon: '🧊' },
        { id: 9, name: 'Health & Wellness', icon: '💊' },
        { id: 10, name: 'Household Items', icon: '🧹' },
      ]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
